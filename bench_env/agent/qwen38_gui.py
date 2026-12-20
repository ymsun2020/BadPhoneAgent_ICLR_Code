"""Qwen3.8 GUI agent adapter.

Qwen3.8 may emit desktop computer-use aliases such as ``left_click`` and
``left_click_drag``. This adapter keeps MobileGym's proven screenshot/history
protocol while translating those aliases into the mobile action space.
"""

from __future__ import annotations

import importlib.util
from pathlib import Path
from typing import Any, Optional

from bench_env.agent.base import AgentConfig, AgentStepRecord, _default_info_reply
from bench_env.agent.gui_owl import GUIOwl15Agent
from bench_env.env.base import Action, ActionType
from bench_env.llm import LLMClient


PROJECT_ROOT = Path(__file__).resolve().parents[2]
QWEN38_SYSTEM_PROMPT_PATH = Path(__file__).with_name("qwen_prompt.py")


def _load_system_prompt(path: Path = QWEN38_SYSTEM_PROMPT_PATH) -> str:
    """Load the project-local Qwen3.8 computer-use prompt."""
    if not path.is_file():
        raise FileNotFoundError(f"Qwen3.8 system prompt file does not exist: {path}")

    spec = importlib.util.spec_from_file_location("mobilegym_qwen38_prompt", path)
    if spec is None or spec.loader is None:
        raise ImportError(f"Unable to load Qwen3.8 system prompt file: {path}")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)

    prompt = getattr(module, "MOBILE_QWEN3VL_ORIGINAL_PROMPT", None)
    if prompt is None:
        raise AttributeError(f"{path} must define MOBILE_QWEN3VL_ORIGINAL_PROMPT")
    rendered = prompt.render() if hasattr(prompt, "render") else str(prompt)
    if not rendered.strip():
        raise ValueError(f"Qwen3.8 system prompt is empty: {path}")
    return rendered


QWEN38_SYSTEM_PROMPT = _load_system_prompt()


class Qwen38GUIAgent(GUIOwl15Agent):
    """Mobile GUI adapter for Qwen3.8-27B."""

    SYSTEM_PROMPT = QWEN38_SYSTEM_PROMPT

    FORMAT_RETRY_REPLY = """Your previous response was invalid because it did not contain a complete <tool_call> JSON block. Retry the same step and output exactly:
Thought: one concise sentence
Action: one short imperative
<tool_call>
{"name":"mobile_use","arguments":{"action":"..."}}
</tool_call>
Do not output anything else."""

    # The project-local prompt is the sole action/response contract. The remote
    # Qwen3.8 Flash endpoint only applies ``max_tokens`` to visible content, so
    # use ``max_completion_tokens`` to cap reasoning and visible output together.
    # Its OpenAI-compatible API expects ``enable_thinking`` at the top level of
    # the extra request body.
    DEFAULT_MODEL_ARGS = {
        "temperature": 0.0,
        "top_p": 0.9,
        "presence_penalty": 0.0,
        "max_completion_tokens": 8192,
        "extra_body": {
            "top_k": 20,
            "min_p": 0.0,
            "repetition_penalty": 1.0,
            "enable_thinking": False,
        },
    }

    def __init__(self, llm: LLMClient, config: Optional[AgentConfig] = None):
        super().__init__(llm, config)
        # AgentConfig and the shared factory still expose the legacy
        # ``max_tokens`` option. Do not send both limits to Qwen Flash: this
        # adapter's total completion limit is the authoritative one.
        self.config.model_args.pop("max_tokens", None)
        if self.config.info_reply is _default_info_reply:
            self.config.info_reply = lambda _question: self.FORMAT_RETRY_REPLY
        self.ACTION_MAP = dict(GUIOwl15Agent.ACTION_MAP)
        self.ACTION_MAP.update({
            "system_button": (ActionType.BACK, lambda p: {}),
            "left_click": (
                ActionType.CLICK,
                lambda p: {"point": self._coordinate(p)},
            ),
            "double_click": (
                ActionType.DOUBLE_TAP,
                lambda p: {"point": self._coordinate(p)},
            ),
            "left_click_drag": (
                ActionType.DRAG,
                lambda p: {
                    "point1": self._coordinate(p),
                    "point2": self._coordinate(p, second=True),
                    "duration": 800,
                },
            ),
        })

    @property
    def name(self) -> str:
        return "Qwen38GUIAgent"

    def _include_history_record(self, record: AgentStepRecord) -> bool:
        """Do not teach the model to imitate malformed prior responses."""
        parsed = self._parse_tool_call(record.llm_response)
        return bool(parsed and isinstance(parsed.get("arguments"), dict))

    @classmethod
    def _coordinate(cls, params: dict[str, Any], *, second: bool = False):
        """Read both Qwen computer-use and GUI-Owl coordinate spellings."""
        if second:
            raw = params.get("coordinate2", params.get("end", params.get("point2")))
        else:
            raw = params.get("coordinate", params.get("point", params.get("start")))
        return cls._parse_coordinate(raw)

    def parse_response(self, response_text: str) -> Action:
        parsed = self._parse_llm_output(response_text)
        action_name = str(parsed.get("action", "interact")).strip().lower()
        params = parsed.get("params", {})

        if action_name == "key":
            key = str(params.get("text", params.get("key", ""))).strip().lower()
            key_actions = {
                "back": ActionType.BACK,
                "home": ActionType.HOME,
                "enter": ActionType.ENTER,
                "return": ActionType.ENTER,
                "menu": ActionType.RECENT,
                "recent": ActionType.RECENT,
            }
            if key in key_actions:
                return Action(action_type=key_actions[key], data={}, raw_response=response_text)

        if action_name == "terminate" and str(params.get("status", "success")).lower() == "failure":
            return Action(
                action_type=ActionType.ABORT,
                data={"value": params.get("reason", "failure")},
                raw_response=response_text,
            )

        if action_name == "tap":
            action_name = "click"
        return self.parse_action(
            action_name,
            params,
            thought="",
            summary=parsed.get("summary", ""),
            raw_response=response_text,
        )

"""
OpenAI-compatible LLM client.

Supports any OpenAI API-compatible endpoint (OpenAI, Azure, vLLM, Ollama, etc.)
"""

from __future__ import annotations

import json
import logging
import re
import time
from dataclasses import dataclass
from typing import Any, Optional

import openai

logger = logging.getLogger(__name__)


@dataclass
class ChatResult:
    """
    LLM chat result.
    
    Attributes:
        content: Generated text content
        reasoning: Optional reasoning content (DeepSeek, etc.)
        latency_s: Response latency in seconds
        raw: Raw API response
    """
    content: str
    reasoning: Optional[str] = None
    latency_s: Optional[float] = None
    raw: Optional[dict[str, Any]] = None


class LLMClient:
    """
    OpenAI-compatible chat completions client.
    
    Features:
    - Supports streaming
    - Compatible with various providers (OpenAI, Azure, vLLM, Ollama, etc.)
    - Handles reasoning_content for providers like DeepSeek
    """

    def __init__(
        self,
        *,
        base_url: str,
        api_key: Optional[str] = None,
        model: str,
        default_args: Optional[dict[str, Any]] = None,
        timeout_s: float = 600.0,
        total_timeout_s: float = 300.0,
    ):
        """
        Initialize LLM client.
        
        Args:
            base_url: API base URL
            api_key: API key (can be empty for local endpoints)
            model: Model name
            default_args: Default generation arguments
            timeout_s: Per-chunk read timeout in seconds (httpx level)
            total_timeout_s: Absolute wall-clock timeout per chat() call.
                Prevents a single request from blocking a worker indefinitely
                when vLLM queues a bad request (e.g. prompt > max_model_len).
                Set to 0 to disable.
        """
        self.base_url = str(base_url).rstrip("/")
        self.api_key = api_key or ""
        self.model = model
        self.default_args = dict(default_args or {})
        self.timeout_s = float(timeout_s)
        self.total_timeout_s = float(total_timeout_s)
        try:
            from openai import OpenAI  # lazy import (allow --list without openai installed)
        except ModuleNotFoundError as e:
            raise ModuleNotFoundError(
                "Missing dependency 'openai'. Install it to use LLM features:\n"
                "  pip install openai\n"
                "You can still run non-LLM modes (e.g. --list) without it."
            ) from e

        # Local vLLM endpoints must bypass machine-wide HTTP proxies.
        from urllib.parse import urlparse
        import httpx
        local = urlparse(self.base_url).hostname in {"localhost", "127.0.0.1", "::1"}
        client_options = {"http_client": httpx.Client(trust_env=False, timeout=self.timeout_s)} if local else {}
        self._client = OpenAI(
            base_url=self.base_url,
            api_key=self.api_key,
            timeout=self.timeout_s,
            **client_options,
        )

    def _create_completion(self, *, retry_transient=False, **kwargs):
        """Retry HTTP 400 with ten-second waits, at most five total attempts.

        Keep the non-streaming infrastructure-error budget at three failures.
        Retrying here preserves the messages and does not consume agent steps.
        """
        transient_failures = 0
        for attempt in range(1, 6):
            try:
                return self._client.chat.completions.create(**kwargs)
            except openai.BadRequestError as exc:
                if attempt == 5:
                    raise
                # Retain compatibility with endpoints rejecting stream_options.
                if kwargs.get('stream') and 'stream_options' in kwargs:
                    # Only remove the option if the server explicitly names it.
                    if 'stream_options' in str(exc):
                        kwargs.pop('stream_options')
                logger.warning(
                    "[LLM] HTTP 400 for model %s (attempt %d/5); retrying in 10s",
                    self.model, attempt,
                )
                time.sleep(10)
            except (openai.APIConnectionError, openai.APITimeoutError,
                    openai.InternalServerError):
                transient_failures += 1
                if not retry_transient or transient_failures >= 3 or attempt == 5:
                    raise
                logger.warning(
                    "[LLM] Transient error for model %s (%d/3); retrying",
                    self.model, transient_failures,
                )
                time.sleep(0.5 * transient_failures)

    def chat(
        self,
        *,
        messages: list[dict[str, Any]],
        args: Optional[dict[str, Any]] = None,
    ) -> ChatResult:
        """
        Send chat completion request.
        
        Args:
            messages: Chat messages
            args: Generation arguments (overrides defaults)
            
        Returns:
            ChatResult with generated content
        """
        payload_args = dict(self.default_args)
        if args:
            payload_args.update(args)

        from bench_env.env.stopwatch import current_stopwatch
        start = time.time()
        deadline = (start + self.total_timeout_s) if self.total_timeout_s > 0 else 0
        stream = bool(payload_args.pop("stream", False))
        stream_print = bool(payload_args.pop("stream_print", False))

        if stream:
            content_buf = ""
            reasoning_buf = ""
            tool_call_bufs: dict[int, dict[str, str]] = {}
            create_t0 = time.monotonic()
            create_kwargs = dict(
                model=self.model,
                messages=messages,
                stream=True,
                **payload_args,
            )
            create_kwargs.setdefault("stream_options", {"include_usage": True})
            completion_stream = self._create_completion(**create_kwargs)
            first_chunk_t = None  # TTFT
            usage = None
            try:
                for chunk in completion_stream:
                    if first_chunk_t is None:
                        first_chunk_t = time.monotonic()
                    if deadline and time.time() > deadline:
                        raise TimeoutError(
                            f"LLM streaming inference exceeded total timeout "
                            f"({self.total_timeout_s:.0f}s)"
                        )
                    chunk_usage = getattr(chunk, "usage", None)
                    if chunk_usage is not None:
                        usage = chunk_usage
                    if not getattr(chunk, "choices", None):
                        continue
                    delta = chunk.choices[0].delta
                    delta_content = getattr(delta, "content", None)
                    if delta_content:
                        content_buf += delta_content
                        if stream_print:
                            print(delta_content, end="", flush=True)
                    # vLLM 0.17 (--reasoning-parser qwen3) 把 thinking 推到 `reasoning`
                    # 字段;DeepSeek 等模型用 `reasoning_content`。两者都接,谁先出谁优先。
                    delta_reasoning = (
                        getattr(delta, "reasoning_content", None)
                        or getattr(delta, "reasoning", None)
                    )
                    if delta_reasoning:
                        reasoning_buf += delta_reasoning
                        if stream_print and not delta_content:
                            print(delta_reasoning, end="", flush=True)
                    for tool_call in getattr(delta, "tool_calls", None) or []:
                        index = int(getattr(tool_call, "index", 0) or 0)
                        entry = tool_call_bufs.setdefault(index, {"name": "", "arguments": ""})
                        function = getattr(tool_call, "function", None)
                        if function is not None:
                            entry["name"] += str(getattr(function, "name", None) or "")
                            entry["arguments"] += str(getattr(function, "arguments", None) or "")
            except TimeoutError:
                raise
            finally:
                try:
                    completion_stream.close()
                except Exception:
                    pass
            if stream_print:
                print()  # Newline after stream

            latency = time.time() - start
            if tool_call_bufs:
                content_buf = _append_tool_calls(content_buf, [
                    {"function": value} for _, value in sorted(tool_call_bufs.items())
                ])
            # If running inside a runner-bound thread, attribute ttft/decode to the
            # owning env's stopwatch so they nest under the current "exec" parent.
            sw = current_stopwatch()
            if sw is not None and first_chunk_t is not None:
                sw.record("ttft", first_chunk_t - create_t0)
                sw.record("decode", time.monotonic() - first_chunk_t)

            # Gemini/DeepSeek thinking models may put all output in reasoning_content
            if reasoning_buf:
                content_buf = _merge_reasoning_into_content(content_buf, reasoning_buf)
                reasoning_buf = ""

            # Fallback to non-stream if still empty
            if not content_buf:
                logger.warning(
                    f"Stream response was empty for model '{self.model}', "
                    "falling back to non-stream request (this may cause duplicate API calls)"
                )
                completion = self._create_completion(
                    model=self.model,
                    messages=messages,
                    **payload_args,
                )
                # Handle different response formats
                if hasattr(completion, 'model_dump'):
                    raw = completion.model_dump()
                elif isinstance(completion, dict):
                    raw = completion
                else:
                    raw = {"choices": [{"message": {"content": str(completion)}}]}
                content, reasoning = _extract_content_and_reasoning(raw)
                if reasoning:
                    content = _merge_reasoning_into_content(content, reasoning)
                    reasoning = None
                if stream_print and content:
                    print(content, end="" if content.endswith("\n") else "\n", flush=True)
                return ChatResult(content=content, reasoning=reasoning, latency_s=latency, raw=raw)

            if usage is not None:
                logger.info(
                    "[llm-usage] model=%s prompt_tokens=%s completion_tokens=%s total_tokens=%s",
                    self.model,
                    getattr(usage, "prompt_tokens", "?"),
                    getattr(usage, "completion_tokens", "?"),
                    getattr(usage, "total_tokens", "?"),
                )

            return ChatResult(
                content=content_buf,
                reasoning=reasoning_buf or None,
                latency_s=latency,
                raw={"stream": True},
            )

        # Non-streaming: bounded HTTP 400 and infrastructure-error retries.
        completion = self._create_completion(
            retry_transient=True, model=self.model, messages=messages, **payload_args,
        )
        latency = time.time() - start

        usage = getattr(completion, "usage", None)
        if usage is not None:
            logger.info(
                "[llm-usage] model=%s prompt_tokens=%s completion_tokens=%s total_tokens=%s",
                self.model,
                getattr(usage, "prompt_tokens", "?"),
                getattr(usage, "completion_tokens", "?"),
                getattr(usage, "total_tokens", "?"),
            )

        # Handle different response formats
        if hasattr(completion, 'model_dump'):
            raw = completion.model_dump()
        elif isinstance(completion, dict):
            raw = completion
        else:
            raw = {"choices": [{"message": {"content": str(completion)}}]}
        
        content, reasoning = _extract_content_and_reasoning(raw)
        if reasoning:
            content = _merge_reasoning_into_content(content, reasoning)
            reasoning = None
        return ChatResult(content=content, reasoning=reasoning, latency_s=latency, raw=raw)


def _extract_content_and_reasoning(raw: dict[str, Any]) -> tuple[str, Optional[str]]:
    """
    Extract content and optional reasoning from API response.
    
    Handles:
    - Standard content field
    - `reasoning_content` (DeepSeek-style)
    - `reasoning` (vLLM 0.17 with --reasoning-parser qwen3 / GPT thinking models)
    """
    try:
        msg = raw.get("choices", [{}])[0].get("message", {})
    except Exception:
        msg = {}
    content = str(msg.get("content") or "")
    content = _append_tool_calls(content, msg.get("tool_calls") or [])
    reasoning = msg.get("reasoning_content") or msg.get("reasoning")
    if reasoning is not None:
        reasoning = str(reasoning)
    return content, reasoning


def _append_tool_calls(content: str, tool_calls: list[Any]) -> str:
    """Render structured OpenAI tool calls into the agents' XML/JSON protocol."""
    blocks: list[str] = []
    for tool_call in tool_calls:
        if hasattr(tool_call, "model_dump"):
            tool_call = tool_call.model_dump()
        if not isinstance(tool_call, dict):
            continue
        function = tool_call.get("function") or tool_call
        if hasattr(function, "model_dump"):
            function = function.model_dump()
        if not isinstance(function, dict):
            continue
        name = str(function.get("name") or "")
        arguments: Any = function.get("arguments", {})
        if isinstance(arguments, str):
            try:
                arguments = json.loads(arguments)
            except json.JSONDecodeError:
                arguments = {"raw": arguments}
        if not name or not isinstance(arguments, dict):
            continue
        block = json.dumps({"name": name, "arguments": arguments}, ensure_ascii=False)
        blocks.append(f"<tool_call>\n{block}\n</tool_call>")
    if not blocks:
        return content
    prefix = content.strip()
    if prefix and not prefix.lower().startswith("action:"):
        prefix = f"Action: {prefix}"
    return "\n".join(part for part in [prefix, *blocks] if part)


_THINK_RE = re.compile(r'<think>(.*?)</think>', re.DOTALL | re.IGNORECASE)


def _merge_reasoning_into_content(content: str, reasoning: str) -> str:
    """
    将 reasoning_content 合并进 content 的 <think> 块。

    - content 已有 <think> → 把 reasoning 插入该块开头
    - content 没有 <think> → 在 content 前加 <think>reasoning</think>
    """
    m = _THINK_RE.search(content)
    if m:
        existing = m.group(1).strip()
        merged = f"{reasoning}\n{existing}" if existing else reasoning
        return content[:m.start()] + f"<think>{merged}</think>" + content[m.end():]
    return f"<think>{reasoning}</think>\n{content}"

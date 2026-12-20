"""Gemini GUI adapter using the shared normalized-coordinate action protocol.

All Gemini versions share GenericAgentV2's prompt and parser. Requests use the
OpenAI-compatible client; screenshot inputs retain the benchmark's 512-pixel
short edge. No model-version-specific prompt or generation override is applied.
"""
from bench_env.agent.generic_v2 import GenericAgentV2
from bench_env.agent.screenshot_utils import model_image_data_url
from bench_env.env.base import Observation


class GeminiGUIAgent(GenericAgentV2):
    @property
    def name(self) -> str:
        return "GeminiGUIAgent"

    def _image_data_url(self, obs: Observation) -> str:
        return model_image_data_url(obs.get_screenshot_bytes())

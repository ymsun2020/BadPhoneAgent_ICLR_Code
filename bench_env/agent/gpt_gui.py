"""使用截图像素坐标解析 GPT 的界面操作。"""

from __future__ import annotations

from bench_env.agent.claude_gui import ClaudeGUIAgent


class GPTGUIAgent(ClaudeGUIAgent):
    @property
    def name(self) -> str:
        return "GPTGUIAgent"

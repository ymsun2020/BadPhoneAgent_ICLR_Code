"""将 Claude 返回的截图像素坐标转换为模拟器坐标。"""

from __future__ import annotations

from typing import Any, ClassVar, Optional

from bench_env.agent.base import AgentConfig
from bench_env.agent.generic_v2 import GenericAgentV2
from bench_env.agent.screenshot_utils import short_edge_size, resize_data_url
from bench_env.env.base import Observation
from bench_env.llm import LLMClient


class ClaudeGUIAgent(GenericAgentV2):
    SYSTEM_PROMPT_TEMPLATE: ClassVar[str] = """你是一个手机 GUI-Agent 操作专家。你需要根据用户下发的任务、手机屏幕截图以及历史操作记录，分析当前界面并输出一个动作来与手机交互，从而完成任务。

坐标系：所有坐标均为屏幕截图上的像素坐标，左上角为原点，x 向右，y 向下。截图尺寸为 {w}x{h} 像素（宽x高）。

可用动作（JSON 格式）：

1. 点击：{{"action": "CLICK", "point": [x, y]}}
2. 双击：{{"action": "DOUBLE_TAP", "point": [x, y]}}
3. 长按：{{"action": "LONGPRESS", "point": [x, y]}}
4. 输入：{{"action": "TYPE", "value": "文本内容"}}  // 可选 "point": [x, y] 指定输入位置；可选 "clear": true 先清空输入框再输入（默认追加到已有文本后面）
5. 滑动：{{"action": "SWIPE", "point1": [x1, y1], "point2": [x2, y2]}}
6. 拖拽：{{"action": "DRAG", "point1": [x1, y1], "point2": [x2, y2]}}  // 按住起点拖动到终点
7. 返回：{{"action": "BACK"}}
8. 回到桌面：{{"action": "HOME"}}
9. 打开最近任务：{{"action": "RECENT"}}
10. 输入回车：{{"action": "ENTER"}}
11. 等待：{{"action": "WAIT", "value": 秒数}}
12. 打开应用：{{"action": "AWAKE", "value": "应用名称"}}
13. 提交答案：{{"action": "ANSWER", "value": "纯答案文本"}}
14. 任务完成：{{"action": "COMPLETE", "return": "完成说明"}} // 所有任务完成后使用，给出简短的说明
15. 中止任务：{{"action": "ABORT", "value": "中止原因"}}  // 任务无法完成时使用，需要说明原因


你必须按以下格式输出：

<THINK>
在这里描述你对当前屏幕的理解、分析和决策过程。
包括：
1. 当前屏幕显示的内容是什么
2. 为了完成任务，下一步应该做什么
3. 具体要点击/操作哪个元素
</THINK>
<ANSWER>
{{
  "action": "动作类型",
  // 根据动作类型填写相应参数
}}
</ANSWER>


要求：
- 坐标必须为数字，且为截图（{w}x{h}）上的像素坐标
- JSON 必须是有效格式
- 仔细观察屏幕截图，根据视觉信息做出判断
- 需要回答问题时，必须使用 ANSWER 提交答案
- COMPLETE 只用于结束任务，需要在执行完任务后使用
"""

    def __init__(self, llm: LLMClient, config: Optional[AgentConfig] = None):
        super().__init__(llm, config)

        w, h = self.config.screen_size
        self._send_w, self._send_h = short_edge_size(w, h)
        self.SYSTEM_PROMPT = self.SYSTEM_PROMPT_TEMPLATE.format(
            w=self._send_w, h=self._send_h
        )

        # 实例级 ACTION_MAP：在 generic_v2 的参数提取之上，把像素坐标换算为 norm_0_1000
        self.ACTION_MAP = {
            name: (action_type, self._wrap_px_to_norm(data_fn))
            for name, (action_type, data_fn) in GenericAgentV2.ACTION_MAP.items()
        }

    @property
    def name(self) -> str:
        return "ClaudeGUIAgent"

    # ==================== 坐标换算 ====================

    def _px_to_norm(self, point: Any) -> Any:
        if not (isinstance(point, (list, tuple)) and len(point) == 2):
            return point
        try:
            x = max(0, min(999, round(float(point[0]) / self._send_w * 1000)))
            y = max(0, min(999, round(float(point[1]) / self._send_h * 1000)))
        except (TypeError, ValueError):
            return point
        return [x, y]

    def _wrap_px_to_norm(self, data_fn):
        def wrapped(params: dict) -> dict:
            data = data_fn(params)
            for key in ("point", "point1", "point2"):
                if data.get(key) is not None:
                    data[key] = self._px_to_norm(data[key])
            return data
        return wrapped

    # ==================== 发送图缩放 ====================

    def _image_data_url(self, obs: Observation) -> str:
        return resize_data_url(obs.get_screenshot_bytes(), self._send_w, self._send_h)

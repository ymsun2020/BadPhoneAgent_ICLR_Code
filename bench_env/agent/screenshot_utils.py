"""Model screenshot encoding and aspect-preserving sizing.

Model inputs use a 512-pixel short edge; original observation bytes remain intact
for recording. Pixel-coordinate agents use the same dimensions for action mapping.
"""

from __future__ import annotations

import base64
import io
from typing import Optional, Tuple


MODEL_SHORT_EDGE = 512


def short_edge_size(width: int, height: int, short_edge: int = MODEL_SHORT_EDGE) -> Tuple[int, int]:
    """Scale up or down to an exact short edge, rounding the other dimension."""
    if min(width, height, short_edge) <= 0:
        raise ValueError("Image dimensions and short edge must be positive")
    scale = short_edge / min(width, height)
    return max(1, round(width * scale)), max(1, round(height * scale))


def model_image_data_url(image_bytes: bytes) -> str:
    """Encode model input at a 512-pixel short edge, preserving aspect ratio."""
    from PIL import Image
    if not image_bytes:
        return ""
    with Image.open(io.BytesIO(image_bytes)) as img:
        width, height = short_edge_size(*img.size)
    return resize_data_url(image_bytes, width, height)


def fit_size(
    width: int,
    height: int,
    max_long_edge: int,
    max_short_edge: Optional[int] = None,
) -> Tuple[int, int]:
    """等比缩小到长边 ≤ max_long_edge（且短边 ≤ max_short_edge，若给定）。不放大。"""
    long_edge, short_edge = max(width, height), min(width, height)
    scale = min(1.0, max_long_edge / long_edge)
    if max_short_edge is not None:
        scale = min(scale, max_short_edge / short_edge)
    return max(1, round(width * scale)), max(1, round(height * scale))


def resize_data_url(
    image_bytes: bytes,
    target_w: int,
    target_h: int,
    quality: int = 90,
) -> str:
    """缩放截图到 (target_w, target_h) 并返回 JPEG data URL。"""
    from PIL import Image

    with Image.open(io.BytesIO(image_bytes)) as img:
        if img.size != (target_w, target_h):
            resampling = getattr(Image, "Resampling", Image).LANCZOS
            img = img.convert("RGB").resize((target_w, target_h), resampling)
        elif img.mode != "RGB":
            img = img.convert("RGB")
        buf = io.BytesIO()
        img.save(buf, format="JPEG", quality=quality)
    b64 = base64.b64encode(buf.getvalue()).decode("ascii")
    return f"data:image/jpeg;base64,{b64}"

/** Geometry shared by synthetic taps and the visible insertion caret. */
type TextField = HTMLInputElement | HTMLTextAreaElement;
let mirror: HTMLDivElement | undefined;

export function caretRect(field: TextField, index: number) {
  mirror ??= document.createElement('div');
  if (!mirror.isConnected) document.body.appendChild(mirror);
  const css = getComputedStyle(field);
  mirror.style.cssText = 'position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;';
  for (const key of ['boxSizing', 'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing',
    'lineHeight', 'textAlign', 'textIndent', 'textTransform', 'direction', 'paddingTop', 'paddingRight',
    'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderRightWidth', 'borderBottomWidth',
    'borderLeftWidth', 'tabSize'] as const) mirror.style[key] = css[key];
  mirror.style.borderStyle = 'solid';
  mirror.style.width = `${field.offsetWidth}px`;
  mirror.style.whiteSpace = field instanceof HTMLTextAreaElement ? 'pre-wrap' : 'pre';
  mirror.style.overflowWrap = 'break-word';
  mirror.textContent = field.value.slice(0, index);
  const marker = document.createElement('span');
  marker.textContent = '\u200b';
  mirror.append(marker, document.createTextNode(field.value.slice(index)));
  const m = marker.getBoundingClientRect(), box = mirror.getBoundingClientRect();
  const rect = field.getBoundingClientRect();
  const sx = rect.width / field.offsetWidth || 1, sy = rect.height / field.offsetHeight || 1;
  const lineHeight = parseFloat(css.lineHeight) || parseFloat(css.fontSize) * 1.2;
  const y = field instanceof HTMLInputElement
    ? (field.clientHeight - lineHeight) / 2 + field.clientTop
    : m.top - box.top - field.scrollTop;
  return { x: rect.left + (m.left - box.left - field.scrollLeft) * sx,
    y: rect.top + y * sy, height: lineHeight * sy };
}

export function setCaretFromPoint(field: TextField, x: number, y: number) {
  if (field.selectionStart === null) return;
  const value = field.value;
  // Locate the tapped line before measuring its characters. This also handles
  // wrapped text, scrolling, centered/right-aligned text, and simulator scale.
  let lo = 0, hi = value.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    const p = caretRect(field, mid);
    if (p.y + p.height < y) lo = mid + 1; else hi = mid;
  }
  const lineY = caretRect(field, lo).y;
  let lineStart = 0, lineEnd = value.length;
  hi = lo;
  while (lineStart < hi) {
    const mid = (lineStart + hi) >>> 1;
    if (caretRect(field, mid).y < lineY - 1) lineStart = mid + 1; else hi = mid;
  }
  let endLo = lo;
  while (endLo < lineEnd) {
    const mid = Math.ceil((endLo + lineEnd) / 2);
    if (caretRect(field, mid).y > lineY + 1) lineEnd = mid - 1; else endLo = mid;
  }
  let best = lo, score = Infinity;
  for (let i = lineStart; i <= lineEnd; i++) {
    if (i > 0 && /[\uDC00-\uDFFF]/.test(value[i] || '') && /[\uD800-\uDBFF]/.test(value[i - 1])) continue;
    const p = caretRect(field, i);
    const dy = Math.max(p.y - y, y - p.y - p.height, 0);
    const distance = dy * 10000 + Math.abs(p.x - x);
    if (distance < score) { score = distance; best = i; }
  }
  field.setSelectionRange(best, best);
}

export function focusCaretAtEnd(field: TextField) {
  if (field.selectionStart === null) return;
  field.setSelectionRange(field.value.length, field.value.length);
  field.scrollLeft = field.scrollWidth;
  field.scrollTop = field.scrollHeight;
}

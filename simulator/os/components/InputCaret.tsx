import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { caretRect } from '../keyboard/inputCaret';

/** A steady insertion marker remains visible in screenshots and unfocused tabs. */
export function InputCaret() {
  const [rect, setRect] = useState<{ x: number; y: number; height: number } | null>(null);
  useEffect(() => {
    const update = () => {
      const field = document.activeElement;
      if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)
        || field.disabled || field.readOnly || field.selectionStart === null
        || field.selectionStart !== field.selectionEnd || !field.getClientRects().length) {
        setRect(null); return;
      }
      const p = caretRect(field, field.selectionStart);
      const box = field.getBoundingClientRect();
      const x = Math.min(p.x, box.right - 2), y = Math.max(p.y, box.top);
      const hit = document.elementFromPoint(x, y + Math.min(p.height / 2, 5));
      if (x < box.left || p.y + p.height < box.top || y >= box.bottom || hit !== field) {
        setRect(null); return;
      }
      const next = { x, y, height: Math.min(p.height, box.bottom - y) };
      setRect(old => old && old.x === next.x && old.y === next.y && old.height === next.height ? old : next);
    };
    const events = ['focusin', 'focusout', 'selectionchange', 'input', 'scroll'];
    events.forEach(event => document.addEventListener(event, update, true));
    // Covers keyboard resizing and app layout changes without polling at frame rate.
    const timer = window.setInterval(update, 150);
    return () => {
      events.forEach(event => document.removeEventListener(event, update, true));
      clearInterval(timer);
    };
  }, []);
  return rect && createPortal(<span aria-hidden="true" data-input-caret style={{
    position: 'fixed', pointerEvents: 'none', zIndex: 10000,
    left: rect.x, top: rect.y, width: 2, height: rect.height,
    background: '#1685f8', boxShadow: '0 0 0 1px #ffffffaa',
  }}/>, document.body);
}

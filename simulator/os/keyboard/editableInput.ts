/** Native-like defaults for the simulator's synthetic keyboard events. */
export function replaceTextSelection(el: HTMLInputElement | HTMLTextAreaElement, text: string): void {
  if (el.disabled || el.readOnly) return;
  const value = el.value;
  const start = el.selectionStart ?? value.length;
  const end = el.selectionEnd ?? start;
  const room = el.maxLength < 0 ? text.length : Math.max(0, el.maxLength - (value.length - (end - start)));
  // maxlength counts UTF-16 code units, but a user cannot type half an emoji.
  let inserted = '';
  for (const character of text) {
    if (inserted.length + character.length > room) break;
    inserted += character;
  }
  const next = value.slice(0, start) + inserted + value.slice(end);
  const prototype = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(prototype, 'value')!.set!.call(el, next);
  try { el.setSelectionRange(start + inserted.length, start + inserted.length); } catch { /* number inputs */ }
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

export function pressEnter(el: Element): void {
  const init = { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true };
  const form = el instanceof HTMLInputElement ? el.form : null;
  let submitted = false;
  const markSubmitted = () => { submitted = true; };
  form?.addEventListener('submit', markSubmitted, true);
  try {
    const allowed = el.dispatchEvent(new KeyboardEvent('keydown', init));
    const keypressAllowed = allowed && el.dispatchEvent(new KeyboardEvent('keypress', init));
    if (keypressAllowed && el.isConnected) {
      if (el instanceof HTMLTextAreaElement) {
        replaceTextSelection(el, '\n');
      } else if (el instanceof HTMLElement && el.isContentEditable) {
        document.execCommand('insertLineBreak', false);
      } else if (form && el instanceof HTMLInputElement && !el.disabled && !el.readOnly && !submitted) {
        // dispatchEvent does not execute the browser's implicit form submission.
        // requestSubmit preserves validation and React's onSubmit handler.
        const controls = Array.from(form.elements);
        const submitter = controls.find(control =>
          (control instanceof HTMLButtonElement && control.type === 'submit') ||
          (control instanceof HTMLInputElement && ['submit', 'image'].includes(control.type)),
        ) as HTMLButtonElement | HTMLInputElement | undefined;
        if (submitter) {
          if (!submitter.matches(':disabled')) form.requestSubmit(submitter);
        } else {
          const blockingTypes = ['text', 'search', 'tel', 'url', 'email', 'password', 'date', 'month', 'week', 'time', 'datetime-local', 'number'];
          if (controls.filter(control => control instanceof HTMLInputElement && blockingTypes.includes(control.type)).length <= 1) {
            form.requestSubmit();
          }
        }
      }
    }
    el.dispatchEvent(new KeyboardEvent('keyup', init));
  } finally {
    form?.removeEventListener('submit', markSubmitted, true);
  }
}

export function announce(message, region = document.querySelector('[data-status]')) {
  if (!region) return;
  region.textContent = '';
  window.requestAnimationFrame(() => {
    region.textContent = message;
  });
}

export function focusElement(element) {
  if (!(element instanceof HTMLElement)) return;
  if (!element.hasAttribute('tabindex')) element.setAttribute('tabindex', '-1');
  element.focus();
}

export function setBusy(element, busy) {
  if (element instanceof HTMLElement) {
    element.setAttribute('aria-busy', String(Boolean(busy)));
  }
}

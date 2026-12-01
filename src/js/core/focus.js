const FOCUSABLE = [
  'a[href]', 'area[href]', 'button:not([disabled])', 'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])', 'textarea:not([disabled])', '[tabindex]:not([tabindex="-1"])',
  'audio[controls]', 'video[controls]', '[contenteditable="true"]'
].join(',');

export function getFocusable(container) {
  if (!container?.querySelectorAll) return [];
  return [...container.querySelectorAll(FOCUSABLE)].filter((element) =>
    !element.hidden &&
    !element.closest('[hidden], [inert], [aria-hidden="true"]') &&
    element.getAttribute('aria-disabled') !== 'true' &&
    element.getClientRects().length > 0
  );
}

export function focusFirst(container, options) {
  const target = getFocusable(container)[0];
  if (!target) return false;
  target.focus(options);
  return true;
}

export function restoreFocus(element, options) {
  if (!element?.isConnected || typeof element.focus !== 'function') return false;
  element.focus(options);
  return true;
}

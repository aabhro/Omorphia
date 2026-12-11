// Shared helpers. No DOM side effects on import.
import { safeHref } from './url.js';

let _n = 0;
export const uid = (p = 'ui') => `${p}-${++_n}`;
export const define = (name, ctor) => { if (!customElements.get(name)) customElements.define(name, ctor); };
export const emit = (el, name, detail = {}, cancelable = false, options = {}) => {
  const ev = new CustomEvent(name, { detail, bubbles: options.bubbles ?? true, composed: options.composed ?? true, cancelable });
  el.dispatchEvent(ev);
  return ev;
};
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const bool = (el, name) => el.hasAttribute(name) && el.getAttribute(name) !== 'false';

/** Emit recoverable diagnostics only when the host application enables debug mode. */
export function debugWarn(message, error) {
  if (!globalThis.Omorphia?.config?.debug) return;
  globalThis.console?.warn?.('[omorphia] ' + message, error ?? 'No additional error details.');
}
export const isMac = () => /Mac|iPhone|iPad/.test(globalThis.navigator?.userAgentData?.platform || globalThis.navigator?.userAgent || '');

/**
 * Bind a component-owned reset handler to its nearest form.
 * Runs after native controls reset and ignores prevented reset events.
 * The returned disposer must be called when the component disconnects.
 */
export function bindFormReset(element, callback) {
  const form = element?.closest?.('form');
  if (!form || typeof callback !== 'function') return () => {};
  let active = true;
  const listener = (event) => {
    Promise.resolve().then(() => {
      if (!active || event.defaultPrevented || !element.isConnected || element.closest('form') !== form) return;
      callback(event);
    });
  };
  form.addEventListener('reset', listener);
  return () => {
    if (!active) return;
    active = false;
    form.removeEventListener('reset', listener);
  };
}

export function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k.toLowerCase().startsWith('on')) {
      if (typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    } else if (k.toLowerCase() === 'href') {
      const href = safeHref(v);
      if (href) el.setAttribute(k, href);
    } else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(kid));
  return el;
}

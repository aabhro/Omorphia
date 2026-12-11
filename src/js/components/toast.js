import { h, showFloat, hideFloat } from '../core/index.js';
import { icon } from '../icons.js';
import { config } from '../config.js';

let region;
const MAX_TOASTS = 5;
const ICON = {
  success: 'circle-check',
  danger: 'circle-x',
  error: 'circle-x',
  warning: 'triangle-alert',
  info: 'info',
  neutral: 'bell'
};

function getRegion() {
  if (!region || !region.isConnected) {
    region = h('div', {
      class: 'ui-toast-region',
      role: 'region',
      'aria-label': 'Notifications',
      'aria-live': 'polite',
      'aria-relevant': 'additions'
    });
    region.setAttribute('popover', 'manual');
    document.body.append(region);
  }

  region.dataset.position = config.toastPosition;
  // Keep the live region mounted in the top layer; hiding/reopening it can drop announcements.
  if (!region.hasAttribute('data-open')) showFloat(region);
  return region;
}

/**
 * toast({ title, description, variant, duration, action, onDismiss })
 * → { dismiss, element }
 *
 * The default lifetime is five seconds. A toast's lifetime pauses while it is
 * hovered, contains keyboard focus, or the document/window is inactive.
 */
export function toast(opts = {}) {
  const o = typeof opts === 'string' ? { title: opts } : opts;
  const variant = ['success', 'danger', 'error', 'warning', 'info', 'neutral'].includes(o.variant) ? o.variant : 'neutral';
  const durationValue = Number(o.duration ?? 5000);
  const duration = Number.isFinite(durationValue) ? Math.max(0, durationValue) : 0;

  const close = h('button', {
    class: 'ui-btn ui-btn--subtle ui-btn--icon ui-btn--sm ui-toast-close',
    type: 'button',
    'aria-label': 'Dismiss notification'
  }, icon('x'));

  const body = h('div', { class: 'ui-toast-body' },
    o.title && h('p', { class: 'ui-toast-title', text: o.title }),
    o.description && h('p', { class: 'ui-toast-desc', text: o.description })
  );

  const el = h('div', {
    class: `ui-toast ui-toast--${variant}`,
    role: variant === 'danger' || variant === 'error' ? 'alert' : 'status'
  }, icon(ICON[variant] || 'bell'), body, close);

  let timer = null;
  let startedAt = 0;
  let remaining = duration;
  let dismissed = false;
  const paused = new Set();

  const startTimer = () => {
    if (duration <= 0 || timer || paused.size || dismissed) return;
    startedAt = Date.now();
    timer = setTimeout(dismiss, remaining);
  };

  const pauseTimer = (reason) => {
    paused.add(reason);
    if (!timer) return;
    clearTimeout(timer);
    timer = null;
    remaining = Math.max(0, remaining - (Date.now() - startedAt));
  };

  const resumeTimer = (reason) => {
    paused.delete(reason);
    startTimer();
  };

  const onPointerEnter = () => pauseTimer('pointer');
  const onPointerLeave = () => resumeTimer('pointer');
  const onFocusIn = () => pauseTimer('focus');
  const onFocusOut = (event) => {
    if (!el.contains(event.relatedTarget)) resumeTimer('focus');
  };
  const onVisibilityChange = () => {
    if (document.hidden) pauseTimer('visibility');
    else resumeTimer('visibility');
  };
  const onWindowBlur = () => pauseTimer('window');
  const onWindowFocus = () => resumeTimer('window');

  const removeTimerListeners = () => {
    el.removeEventListener('pointerenter', onPointerEnter);
    el.removeEventListener('pointerleave', onPointerLeave);
    el.removeEventListener('focusin', onFocusIn);
    el.removeEventListener('focusout', onFocusOut);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('blur', onWindowBlur);
    window.removeEventListener('focus', onWindowFocus);
  };

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    if (timer) clearTimeout(timer);
    timer = null;
    removeTimerListeners();

    try { o.onDismiss?.(); }
    catch (error) { if (config.debug) console.warn('[omorphia] Toast onDismiss failed:', error); }
    if (!el.isConnected) return;
    el.classList.add('is-leaving');
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => {
      el.remove();
      if (!region?.children.length) hideFloat(region);
    }, reducedMotion ? 0 : 160);
  };

  if (o.action) {
    const action = h('button', {
      class: 'ui-btn ui-btn--subtle ui-btn--sm ui-toast-action',
      type: 'button',
      text: o.action.label,
      onclick: () => {
        try {
          o.action.onClick?.();
        } finally {
          dismiss();
        }
      }
    });
    body.append(h('div', { class: 'ui-toast-actions' }, action));
  }

  close.addEventListener('click', dismiss);
  const r = getRegion();
  while (r.children.length >= MAX_TOASTS) {
    const oldest = r.firstElementChild;
    oldest?._uiToastDismiss?.();
    oldest?.remove();
  }
  el._uiToastDismiss = dismiss;
  r.append(el);

  if (duration > 0) {
    el.addEventListener('pointerenter', onPointerEnter);
    el.addEventListener('pointerleave', onPointerLeave);
    el.addEventListener('focusin', onFocusIn);
    el.addEventListener('focusout', onFocusOut);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onWindowBlur);
    window.addEventListener('focus', onWindowFocus);

    if (document.hidden) paused.add('visibility');
    startTimer();
  }

  return { dismiss, element: el };
}

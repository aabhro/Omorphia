import { h } from './dom.js';

/** An unnamed native input for browser constraint validation. */
export function createValidityProxy(owner, label = 'Form value') {
  const proxy = h('input', {
    type: 'text', class: 'ui-sr-only', tabindex: '-1', autocomplete: 'off',
    'aria-hidden': 'true', 'aria-label': label, 'data-ui-validity-proxy': ''
  });
  proxy.addEventListener('invalid', (event) => {
    event.preventDefault();
    owner.reportValidity?.();
  });
  return proxy;
}

export function syncValidityProxy(proxy, { disabled = false, required = false, value = '', valid = true, message = 'Complete this field.' } = {}) {
  if (!proxy) return;
  proxy.disabled = !!disabled;
  proxy.required = !!required && !disabled;
  proxy.value = value ? '1' : '';
  proxy.setCustomValidity(valid ? '' : message);
}

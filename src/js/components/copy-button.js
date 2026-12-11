import { define, emit, h } from '../core/index.js';
import { icon } from '../icons.js';

/**
 * Copy a literal value or the value/text content of a target element.
 * <ui-copy-button value="text to copy" label="Copy"></ui-copy-button>
 * <ui-copy-button target="#install-command"></ui-copy-button>
 */
export class UICopyButton extends HTMLElement {
  static observedAttributes = ['value', 'target', 'label', 'copied-label', 'disabled', 'variant', 'size', 'timeout'];

  constructor() {
    super();
    this._copied = false;
    this._timer = null;
    this._onClick = () => this.copy();
  }

  connectedCallback() {
    if (!this.button) {
      this.button = h('button', { class: 'ui-btn ui-btn--subtle ui-copy-button__control', type: 'button' });
      this.status = h('span', { class: 'ui-sr-only', 'aria-live': 'polite', 'aria-atomic': 'true' });
      this.append(this.button, this.status);
    }
    this.button.addEventListener('click', this._onClick);
    this.render();
  }

  disconnectedCallback() {
    this.button?.removeEventListener('click', this._onClick);
    if (this._timer !== null) clearTimeout(this._timer);
    this._timer = null;
    this._copied = false;
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }

  render() {
    if (!this.button) return;
    const variant = ['primary', 'secondary', 'subtle', 'destructive'].includes(this.getAttribute('variant'))
      ? this.getAttribute('variant')
      : 'subtle';
    const size = ['sm', 'md', 'lg'].includes(this.getAttribute('size')) ? this.getAttribute('size') : 'md';
    const label = this._copied
      ? (this.getAttribute('copied-label') || 'Copied')
      : (this.getAttribute('label') || 'Copy');

    this.button.className = [
      'ui-btn',
      `ui-btn--${variant}`,
      size !== 'md' && `ui-btn--${size}`,
      'ui-copy-button__control'
    ].filter(Boolean).join(' ');
    this.button.disabled = this.hasAttribute('disabled');
    this.button.setAttribute('aria-label', label);
    this.button.replaceChildren(icon(this._copied ? 'check' : 'copy'), document.createTextNode(label));
  }

  get value() { return this.getAttribute('value') ?? ''; }
  set value(value) { this.setAttribute('value', String(value ?? '')); }
  get target() { return this.getAttribute('target') || ''; }
  set target(value) { value ? this.setAttribute('target', value) : this.removeAttribute('target'); }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(value) { this.toggleAttribute('disabled', Boolean(value)); }

  _resolveValue() {
    const selector = this.getAttribute('target');
    if (selector) {
      let target;
      try {
        const root = this.getRootNode();
        target = root?.querySelector?.(selector) || this.ownerDocument.querySelector(selector);
      } catch {
        throw new Error('The copy target selector is invalid.');
      }
      if (!target) throw new Error('The copy target could not be found.');
      const isPasswordTarget = (target.localName === 'input' && target.type === 'password') ||
        target.input?.type === 'password' ||
        !!target.querySelector?.('input[type="password"]');
      if (isPasswordTarget) {
        throw new Error('Copying password input values is not supported.');
      }
      const value = 'value' in target ? target.value : target.textContent;
      return String(value ?? '');
    }
    if (this.hasAttribute('value')) return this.getAttribute('value') ?? '';
    throw new Error('Set a value or target before copying.');
  }

  async copy() {
    if (this.disabled) return false;
    try {
      const value = this._resolveValue();
      if (!navigator.clipboard?.writeText) throw new Error('The Clipboard API is unavailable in this context.');
      await navigator.clipboard.writeText(value);
      if (!this.isConnected) return true;

      if (this._timer !== null) clearTimeout(this._timer);
      this._copied = true;
      this.render();
      if (this.status) this.status.textContent = this.getAttribute('copied-label') || 'Copied';
      emit(this, 'ui-copy', {}, false, { bubbles: false, composed: false });

      const timeoutValue = this.getAttribute('timeout');
      const requestedTimeout = timeoutValue === null ? 1600 : Number(timeoutValue);
      const timeout = Number.isFinite(requestedTimeout) && requestedTimeout >= 0 ? requestedTimeout : 1600;
      this._timer = setTimeout(() => {
        this._timer = null;
        this._copied = false;
        this.render();
        if (this.status) this.status.textContent = '';
      }, timeout);
      return true;
    } catch (error) {
      if (this.isConnected) {
        this._copied = false;
        this.render();
        if (this.status) this.status.textContent = 'Copy failed';
        emit(this, 'ui-copy-error', { message: error instanceof Error ? error.message : String(error) });
      }
      return false;
    }
  }
}

define('ui-copy-button', UICopyButton);

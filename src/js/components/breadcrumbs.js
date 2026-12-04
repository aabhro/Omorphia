import { define, h } from '../core/index.js';

const safeHref = (value) => {
  const href = String(value || '').trim();
  if (!href || /^(?:javascript|data|vbscript):/i.test(href)) return '';
  try {
    const url = new URL(href, document.baseURI);
    return ['http:', 'https:'].includes(url.protocol) ? href : '';
  } catch {
    return '';
  }
};

export class UIBreadcrumbs extends HTMLElement {
  static observedAttributes = ['label', 'separator'];
  connectedCallback() {
    if (this.nav) return;
    this.nav = h('nav', { class: 'ui-breadcrumbs__nav', 'aria-label': this.getAttribute('label') || 'Breadcrumb' });
    this.list = h('ol', { class: 'ui-breadcrumbs__list' });
    this.nav.append(this.list);
    this.replaceChildren(this.nav);
    this.sync();
  }
  attributeChangedCallback(name) {
    if (!this.nav) return;
    if (name === 'label') this.nav.setAttribute('aria-label', this.getAttribute('label') || 'Breadcrumb');
    this.sync();
  }
  get items() {
    if (Array.isArray(this._items)) return this._items.map((item) => ({ ...item }));
    try {
      const value = JSON.parse(this.getAttribute('items') || '[]');
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }
  set items(value) {
    this._items = Array.isArray(value) ? value.map((item) => ({ ...item })) : [];
    this.sync();
  }
  sync() {
    if (!this.list) return;
    const items = this.items.filter((item) => item && typeof item === 'object' && String(item.label || '').trim());
    const explicitCurrent = items.reduce((last, item, index) => item.current === true ? index : last, -1);
    const currentIndex = explicitCurrent >= 0 ? explicitCurrent : items.length - 1;
    this.list.replaceChildren(...items.flatMap((item, index) => {
      const current = index === currentIndex;
      const label = String(item.label).trim();
      const content = current || !safeHref(item.href)
        ? h('span', { class: 'ui-breadcrumbs__current', text: label, ...(current ? { 'aria-current': 'page' } : {}) })
        : h('a', { class: 'ui-breadcrumbs__link', href: safeHref(item.href) }, label);
      const row = h('li', { class: 'ui-breadcrumbs__item' }, content);
      if (index === items.length - 1) return [row];
      const separator = h('li', { class: 'ui-breadcrumbs__separator', 'aria-hidden': 'true', text: this.getAttribute('separator') || '/' });
      return [row, separator];
    }));
    this.hidden = !items.length;
  }
}
define('ui-breadcrumbs', UIBreadcrumbs);

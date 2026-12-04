import { define, h, uid, emit, createLifecycleScope, inheritTheme, floatEl, showFloat, hideFloat, whileOpen, formatShortcutParts } from '../core/index.js';

const SAFE_PROTOCOLS = new Set(['http:', 'https:']);
const safeHref = (value) => {
  const href = String(value ?? '').trim();
  if (!href || /^(?:javascript|data|vbscript):/i.test(href)) return '';
  try { return SAFE_PROTOCOLS.has(new URL(href, document.baseURI).protocol) ? href : ''; }
  catch { return ''; }
};
const unavailable = (element) => element.disabled || element.getAttribute('aria-disabled') === 'true' || element.closest('[hidden],[inert],[aria-hidden="true"]');
const MENU_ITEMS = 'ui-menu-item,[role="menuitem"],a[href],button:not([disabled])';

export class UIToolbar extends HTMLElement {
  static observedAttributes = ['orientation', 'label'];
  connectedCallback() {
    this.setAttribute('role', 'toolbar');
    this.setAttribute('aria-orientation', this.getAttribute('orientation') === 'vertical' ? 'vertical' : 'horizontal');
    this.setAttribute('aria-label', this.getAttribute('label') || 'Toolbar');
    if (!this._scope) {
      this._scope = createLifecycleScope();
      this._scope.listen(this, 'keydown', (event) => this.onKey(event));
      const observer = new MutationObserver(() => this.syncItems());
      observer.observe(this, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled','hidden','aria-disabled'] });
      this._scope.observe(observer);
    }
    this.syncItems();
  }
  disconnectedCallback() {
    this._scope?.clear();
    this._scope = null;
    this.restoreItems();
  }
  attributeChangedCallback() {
    if (!this.isConnected) return;
    this.setAttribute('aria-orientation', this.getAttribute('orientation') === 'vertical' ? 'vertical' : 'horizontal');
    this.setAttribute('aria-label', this.getAttribute('label') || 'Toolbar');
  }
  restoreItems() {
    for (const [item, value] of this._savedTabs || []) {
      if (value == null) item.removeAttribute('tabindex'); else item.setAttribute('tabindex', value);
    }
    this._savedTabs = new Map();
    this._items = [];
  }
  syncItems() {
    const selector = 'button:not([disabled]),a[href],input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[contenteditable]:not([contenteditable="false"]),[role="button"]:not([aria-disabled="true"]),[tabindex]:not([tabindex="-1"])';
    const next = [...this.querySelectorAll(selector)].filter((item) => !item.closest('ui-toolbar ui-toolbar') && !unavailable(item));
    const focused = next.includes(this.ownerDocument.activeElement) ? this.ownerDocument.activeElement : null;
    const active = focused || (this._activeItem && next.includes(this._activeItem) && this.ownerDocument.activeElement === this._activeItem
      ? this._activeItem
      : next[0]);
    this.restoreItems();
    this._items = next;
    this._savedTabs = new Map();
    for (const item of next) {
      this._savedTabs.set(item, item.getAttribute('tabindex'));
      item.tabIndex = item === active ? 0 : -1;
    }
    this._activeItem = active || null;
  }
  onKey(event) {
    const editable = event.target.closest?.('input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]),textarea,select,[contenteditable]:not([contenteditable="false"]),[role="slider"],[role="spinbutton"]');
    if (editable) return;
    const vertical = this.getAttribute('orientation') === 'vertical';
    const forward = vertical ? 'ArrowDown' : 'ArrowRight';
    const backward = vertical ? 'ArrowUp' : 'ArrowLeft';
    const active = event.target.closest?.('button,a[href],input,select,textarea,[role="button"],[tabindex]') || this.ownerDocument.activeElement;
    const index = this._items.indexOf(active);
    let next = -1;
    if (event.key === forward) next = (index + 1) % this._items.length;
    else if (event.key === backward) next = (index - 1 + this._items.length) % this._items.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = this._items.length - 1;
    else return;
    if (!this._items.length) return;
    event.preventDefault();
    this._items.forEach((item, i) => { item.tabIndex = i === next ? 0 : -1; });
    this._activeItem = this._items[next];
    this._activeItem.focus({ preventScroll: true });
  }
}

export class UIContextMenu extends HTMLElement {
  static observedAttributes = ['for', 'label'];
  connectedCallback() {
    if (!this.panel) {
      const content = [...this.childNodes];
      this.panel = floatEl(h('div', { class: 'ui-context-menu-panel', role: 'menu', 'aria-label': this.getAttribute('label') || 'Context menu', id: uid('ui-context-menu'), tabindex: '-1', hidden: true }));
      this.panel.append(...content);
      this.append(this.panel);
      this.panel.addEventListener('click', (event) => this.onSelect(event));
    }
    this.panel.setAttribute('aria-label', this.getAttribute('label') || 'Context menu');
    if (!this._scope) {
      this._scope = createLifecycleScope();
      this._scope.listen(this.panel, 'keydown', (event) => this.key(event));
      this.bindTarget();
      const targetObserver = new MutationObserver(() => {
        if (this.resolveTarget() !== this._triggerTarget) this.bindTarget();
      });
      targetObserver.observe(this.ownerDocument.documentElement, { childList: true, subtree: true });
      this._scope.observe(targetObserver);
    }
  }
  resolveTarget() {
    const selector = this.getAttribute('for');
    if (!selector) return this;
    try { return this.ownerDocument.querySelector(selector) || this; } catch { return this; }
  }
  restoreTargetAttributes() {
    if (!this._triggerTarget || !this._triggerAttributes) return;
    for (const [name, value] of this._triggerAttributes) {
      if (value == null) this._triggerTarget.removeAttribute(name);
      else this._triggerTarget.setAttribute(name, value);
    }
    this._triggerAttributes = null;
  }
  bindTarget() {
    if (!this._scope) return;
    this._targetOff?.(); this._keyOff?.();
    this.restoreTargetAttributes();
    this._triggerTarget = this.resolveTarget();
    this._triggerAttributes = new Map(['aria-haspopup','aria-controls','aria-expanded','tabindex'].map((name) => [name, this._triggerTarget.getAttribute(name)]));
    this._triggerTarget.setAttribute('aria-haspopup', 'menu');
    this._triggerTarget.setAttribute('aria-controls', this.panel.id);
    this._triggerTarget.setAttribute('aria-expanded', String(this.open));
    const hasFocusableDescendant = this._triggerTarget.querySelector?.('a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]:not([contenteditable="false"])');
    if (this._triggerTarget !== this && !hasFocusableDescendant && !this._triggerTarget.matches('a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]:not([contenteditable="false"])')) {
      this._triggerTarget.setAttribute('tabindex', '0');
    }
    this._targetOff = this._scope.listen(this._triggerTarget, 'contextmenu', (event) => {
      event.preventDefault();
      this.openAt(event.clientX, event.clientY, event.target);
    });
    this._keyOff = this._scope.listen(this._triggerTarget, 'keydown', (event) => {
      if ((event.key === 'F10' && event.shiftKey) || event.key === 'ContextMenu') {
        event.preventDefault();
        const rect = event.target.getBoundingClientRect?.() || this.getBoundingClientRect();
        this.openAt(rect.left, rect.bottom, event.target);
      }
    });
  }
  disconnectedCallback() {
    this._off?.(); this._off = null;
    this._scope?.clear(); this._scope = null;
    if (this.open) this.hide();
    else if (this.panel?._uiFloatMode) hideFloat(this.panel);
    if (this.panel) this.panel.hidden = true;
    this.restoreTargetAttributes();
    this._triggerTarget = null;
  }
  attributeChangedCallback(name) {
    if (!this.isConnected) return;
    if (name === 'label' && this.panel) this.panel.setAttribute('aria-label', this.getAttribute('label') || 'Context menu');
    if (name === 'for') { this.disconnectedCallback(); this.connectedCallback(); }
  }
  get open() { return !!this.panel?.hasAttribute('data-open'); }
  get items() { return [...(this.panel?.querySelectorAll(MENU_ITEMS) || [])].filter((item) => !unavailable(item)); }
  reposition() {
    if (!this.panel || !this._point) return;
    const width = this.panel.offsetWidth || 200, height = this.panel.offsetHeight || 120;
    const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
    const viewportHeight = document.documentElement.clientHeight || window.innerHeight;
    this.panel.style.left = Math.round(Math.max(8, Math.min(this._point.x, viewportWidth - width - 8))) + 'px';
    this.panel.style.top = Math.round(Math.max(8, Math.min(this._point.y, viewportHeight - height - 8))) + 'px';
  }
  openAt(x, y, origin = this.ownerDocument.activeElement) {
    if (this.open) this.hide();
    if (!this.panel) return false;
    this._origin = origin;
    this._point = { x: Number(x) || 0, y: Number(y) || 0 };
    this.panel.hidden = false;
    inheritTheme(this, this.panel);
    showFloat(this.panel);
    this.reposition();
    this._triggerTarget?.setAttribute('aria-expanded', 'true');
    this._off = whileOpen({
      anchor: this._triggerTarget || this, floating: this.panel, escape: true,
      reposition: () => this.reposition(),
      onClose: (reason) => {
        this.hide();
        if (reason === 'escape') this._origin?.focus?.({ preventScroll: true });
      }
    });
    (this.items[0] || this.panel).focus?.({ preventScroll: true });
    emit(this, 'ui-open', { x: this._point.x, y: this._point.y });
    return true;
  }
  hide() {
    if (!this.open) return;
    this._off?.(); this._off = null;
    this._triggerTarget?.setAttribute('aria-expanded', 'false');
    hideFloat(this.panel);
    this.panel.hidden = true;
    emit(this, 'ui-close');
  }
  onSelect(event) {
    const item = event.target.closest?.(MENU_ITEMS);
    if (!item || !this.panel.contains(item) || unavailable(item)) return;
    const value = item.getAttribute('value') ?? item.dataset.value ?? item.textContent.trim();
    const selection = emit(this, 'ui-select', { item, value }, true);
    if (!selection.defaultPrevented) { this.hide(); this._origin?.focus?.({ preventScroll: true }); }
  }
  key(event) {
    const items = this.items;
    const current = items.indexOf(event.target.closest?.(MENU_ITEMS) || this.ownerDocument.activeElement);
    const focus = (index) => { if (!items.length) return; event.preventDefault(); items[(index + items.length) % items.length]?.focus(); };
    if (event.key === 'ArrowDown') focus(current + 1);
    else if (event.key === 'ArrowUp') focus(current - 1);
    else if (event.key === 'Home') focus(0);
    else if (event.key === 'End') focus(items.length - 1);
    else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      this._typeahead = (this._typeahead || '') + event.key.toLowerCase();
      clearTimeout(this._typeaheadTimer);
      this._typeaheadTimer = setTimeout(() => { this._typeahead = ''; }, 650);
      items.find((item) => item.textContent.trim().toLowerCase().startsWith(this._typeahead))?.focus();
    }
  }
}

export class UIMenubar extends HTMLElement {
  static observedAttributes = ['label'];
  connectedCallback() {
    this.setAttribute('role', 'menubar');
    this.setAttribute('aria-label', this.getAttribute('label') || 'Menu bar');
    if (!this._scope) {
      this._scope = createLifecycleScope();
      this._scope.listen(this, 'keydown', (event) => this.onKey(event));
      this._scope.listen(this, 'ui-open', (event) => this._focusTarget(event.target)?.setAttribute('aria-expanded', 'true'));
      this._scope.listen(this, 'ui-close', (event) => this._focusTarget(event.target)?.setAttribute('aria-expanded', 'false'));
      const observer = new MutationObserver(() => this.sync());
      observer.observe(this, { childList: true, subtree: true });
      this._scope.observe(observer);
    }
    this.sync();
  }
  disconnectedCallback() { this._scope?.clear(); this._scope = null; this.restore(); }
  attributeChangedCallback() { if (this.isConnected) this.setAttribute('aria-label', this.getAttribute('label') || 'Menu bar'); }
  _menus() { return [...this.children].filter((item) => item.localName === 'ui-dropdown' || item.matches('[role="menuitem"],ui-button,button,a[href]')); }
  _focusTarget(menu) {
    if (!menu) return null;
    const trigger = menu.trigger || menu;
    return trigger.querySelector?.('button,[tabindex]') || trigger;
  }
  restore() {
    for (const [item, values] of this._saved || []) {
      for (const [name, value] of Object.entries(values)) {
        if (value == null) item.removeAttribute(name);
        else item.setAttribute(name, value);
      }
    }
    this._saved = new Map();
  }
  sync() {
    const menus = this._menus();
    this.restore();
    this._targets = menus.map((menu) => {
      const target = this._focusTarget(menu);
      if (!target || target.disabled || target.getAttribute('aria-disabled') === 'true') return null;
      this._saved.set(target, Object.fromEntries(['tabindex','role','aria-haspopup','aria-expanded'].map((name) => [name, target.getAttribute(name)])));
      target.tabIndex = -1;
      target.setAttribute('role', 'menuitem');
      if (menu.localName === 'ui-dropdown' || menu.localName === 'ui-context-menu') {
        target.setAttribute('aria-haspopup', 'menu');
        target.setAttribute('aria-expanded', String(!!menu.open));
      }
      return target;
    }).filter(Boolean);
    const active = this._targets.includes(this._active) ? this._active : this._targets.includes(this.ownerDocument.activeElement) ? this.ownerDocument.activeElement : this._targets[0];
    if (active) { active.tabIndex = 0; this._active = active; }
  }
  onKey(event) {
    const menus = this._menus();
    const entries = menus.map((menu) => ({ menu, target: this._focusTarget(menu) }))
      .filter(({ target }) => target && !target.disabled && target.getAttribute('aria-disabled') !== 'true');
    const targets = entries.map((entry) => entry.target);
    const active = event.target.closest?.('button,[role="menuitem"],a[href]') || this.ownerDocument.activeElement;
    let index = targets.indexOf(active);
    if (index < 0) index = targets.indexOf(this._active);
    const move = (next) => {
      if (!targets.length) return;
      event.preventDefault();
      index = (next + targets.length) % targets.length;
      targets.forEach((target, i) => { target.tabIndex = i === index ? 0 : -1; });
      this._active = targets[index];
      this._active.focus({ preventScroll: true });
    };
    if (event.key === 'ArrowRight') move(index + 1);
    else if (event.key === 'ArrowLeft') move(index - 1);
    else if (event.key === 'Home') move(0);
    else if (event.key === 'End') move(targets.length - 1);
    else if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      const menu = entries[index]?.menu;
      if (menu?.localName === 'ui-dropdown') {
        event.preventDefault();
        menu.show();
      } else if (menu?.localName === 'ui-context-menu') {
        event.preventDefault();
        const rect = this._active.getBoundingClientRect();
        menu.openAt(rect.left, rect.bottom, this._active);
      } else if (event.key !== 'ArrowDown') this._active?.click();
    } else if (event.key === 'Escape') {
      const menu = entries.find((entry) => entry.menu.open)?.menu;
      if (menu) { event.preventDefault(); menu.hide?.(); this._active?.focus(); }
    }
  }
}

export class UINavigationMenu extends HTMLElement {
  static observedAttributes = ['label', 'orientation', 'items'];
  connectedCallback() {
    if (!this.nav) {
      this.nav = h('nav', { class: 'ui-navigation-menu', 'aria-label': this.getAttribute('label') || 'Primary navigation' });
      this.list = h('ul', { class: 'ui-navigation-menu__list', role: 'list' });
      this.nav.append(this.list);
      this.replaceChildren(this.nav);
    }
    this._scope ||= createLifecycleScope();
    this._scope.listen(this.nav, 'keydown', (event) => this.onKey(event));
    this.render();
  }
  disconnectedCallback() { this._scope?.clear(); this._scope = null; }
  attributeChangedCallback(name) {
    if (!this.nav) return;
    this.nav.setAttribute('aria-label', this.getAttribute('label') || 'Primary navigation');
    this.nav.dataset.orientation = this.getAttribute('orientation') === 'vertical' ? 'vertical' : 'horizontal';
    if (name === 'items') { this._items = null; this.render(); }
  }
  get items() {
    if (Array.isArray(this._items)) return [...this._items];
    try {
      const parsed = JSON.parse(this.getAttribute('items') || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  }
  set items(value) { this._items = Array.isArray(value) ? [...value] : []; this.render(); }
  renderItems(items, parent = this.list, visited = new WeakSet()) {
    const fragment = document.createDocumentFragment();
    for (const item of items) {
      if (!item || typeof item !== 'object' || visited.has(item) || !String(item.label || '').trim()) continue;
      visited.add(item);
      const label = String(item.label).trim();
      const children = Array.isArray(item.children) ? item.children : [];
      const li = h('li', { class: 'ui-navigation-menu__item' });
      let control;
      if (children.length) {
        const id = uid('ui-nav-group');
        control = h('button', { type: 'button', class: 'ui-navigation-menu__trigger', 'aria-expanded': 'false', 'aria-controls': id }, h('span', { class: 'ui-navigation-menu__copy', text: label }), h('ui-icon', { name: 'chevron-down', size: '14' }));
        const sub = h('ul', { class: 'ui-navigation-menu__sublist', id, role: 'list', hidden: true });
        this.renderItems(children, sub, visited);
        control.addEventListener('click', () => {
          const open = control.getAttribute('aria-expanded') !== 'true';
          control.setAttribute('aria-expanded', String(open));
          sub.hidden = !open;
        });
        li.append(control, sub);
      } else {
        const href = safeHref(item.href);
        control = href
          ? h('a', { class: 'ui-navigation-menu__link', href, ...(item.current ? { 'aria-current': 'page' } : {}) }, label)
          : h('span', { class: 'ui-navigation-menu__label' }, label);
        li.append(control);
      }
      if (item.disabled) {
        control.setAttribute('aria-disabled', 'true');
        if (control.localName === 'a') control.removeAttribute('href');
        if (control.localName === 'button') control.disabled = true;
      }
      if (item.icon) control.prepend(h('ui-icon', { name: String(item.icon), size: '15' }));
      fragment.append(li);
    }
    parent.replaceChildren(fragment);
  }
  render() {
    if (!this.list) return;
    this.nav.setAttribute('aria-label', this.getAttribute('label') || 'Primary navigation');
    this.nav.dataset.orientation = this.getAttribute('orientation') === 'vertical' ? 'vertical' : 'horizontal';
    this.renderItems(this.items);
  }
  onKey(event) {
    const target = event.target.closest?.('a,button');
    if (!target) return;
    const inSubmenu = !!target.closest('.ui-navigation-menu__sublist');
    const vertical = this.getAttribute('orientation') === 'vertical';
    const forward = (vertical || inSubmenu) ? 'ArrowDown' : 'ArrowRight';
    const backward = (vertical || inSubmenu) ? 'ArrowUp' : 'ArrowLeft';
    const openKey = (vertical || inSubmenu) ? 'ArrowRight' : 'ArrowDown';
    const items = [...this.nav.querySelectorAll('a[href],button:not([disabled])')]
      .filter((item) => !item.closest('[hidden]') && item.getAttribute('aria-disabled') !== 'true');
    const current = items.indexOf(target);
    if (current < 0) return;
    const focus = (index) => {
      if (!items.length) return;
      event.preventDefault();
      items[(index + items.length) % items.length]?.focus({ preventScroll: true });
    };
    if (event.key === 'Escape' || (event.key === 'ArrowLeft' && inSubmenu)) {
      const sublist = target.closest('.ui-navigation-menu__sublist');
      const trigger = sublist?.previousElementSibling;
      if (trigger) {
        event.preventDefault();
        trigger.setAttribute('aria-expanded', 'false');
        sublist.hidden = true;
        trigger.focus({ preventScroll: true });
      }
    } else if (event.key === forward) focus(current + 1);
    else if (event.key === backward) focus(current - 1);
    else if (event.key === 'Home') focus(0);
    else if (event.key === 'End') focus(items.length - 1);
    else if (event.key === openKey) {
      const button = target.closest('button[aria-controls]');
      if (!button || button.disabled) return;
      event.preventDefault();
      const sublist = button.nextElementSibling;
      if (button.getAttribute('aria-expanded') !== 'true') button.click();
      sublist?.querySelector('a[href],button:not([disabled])')?.focus({ preventScroll: true });
    }
  }
}

export class UIShortcut extends HTMLElement {
  static observedAttributes = ['shortcut', 'label'];
  connectedCallback() { this.render(); }
  attributeChangedCallback() { this.render(); }
  get shortcut() { return this.getAttribute('shortcut') || ''; }
  set shortcut(value) { this.setAttribute('shortcut', String(value ?? '')); }
  render() {
    const parts = formatShortcutParts(this.shortcut);
    this.setAttribute('aria-label', this.getAttribute('label') || parts.join(' ') || 'Keyboard shortcut');
    this.setAttribute('role', 'img');
    this.replaceChildren(...parts.map((part) => h('kbd', { class: 'ui-shortcut__key' }, part)));
    this.hidden = !parts.length;
  }
}
define('ui-toolbar', UIToolbar);
define('ui-context-menu', UIContextMenu);
define('ui-menubar', UIMenubar);
define('ui-navigation-menu', UINavigationMenu);
define('ui-shortcut', UIShortcut);

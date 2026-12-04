import { bindFormReset, createValidityProxy, syncValidityProxy, define, h, emit, uid } from '../core/index.js';

const text = (value) => String(value ?? '');
const clamp = (value, min, max) => Math.min(max, Math.max(min, Number.isFinite(Number(value)) ? Number(value) : min));
const isoDate = (value) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text(value));
  if (!match) return '';
  const date = new Date(0);
  date.setHours(0, 0, 0, 0);
  date.setFullYear(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return date.getFullYear() === Number(match[1]) && date.getMonth() === Number(match[2]) - 1 && date.getDate() === Number(match[3]) ? text(value) : '';
};

/** <ui-date-range-picker name="period" start="2026-01-01" end="2026-01-31"></ui-date-range-picker>
 *  Properties: value {start,end}, start, end. Methods: setRange(start,end), checkValidity(), reportValidity(), focus().
 *  Events: ui-input and ui-change {value:{start,end}}. Uses the existing ui-date-picker for both ends. */
export class UIDateRangePicker extends HTMLElement {
  static observedAttributes = ['start', 'end', 'min', 'max', 'name', 'label', 'locale', 'week-start', 'disabled', 'required', 'placement'];
  connectedCallback() {
    if (this.startPicker) { this.attachFormReset(); this.sync(); return; }
    this._start = isoDate(this.getAttribute('start') || this._start);
    this._end = isoDate(this.getAttribute('end') || this._end);
    this._defaultRange = { start: this._start, end: this._end };
    this.startPicker = h('ui-date-picker', { label: 'Start date', placeholder: 'Start date' });
    this.endPicker = h('ui-date-picker', { label: 'End date', placeholder: 'End date' });
    this.fields = h('div', { class: 'ui-date-range__fields' }, this.startPicker, h('span', { class: 'ui-date-range__separator', 'aria-hidden': 'true' }, 'to'), this.endPicker);
    this.hiddenStart = h('input', { type: 'hidden', name: this.fieldName('start') });
    this.hiddenEnd = h('input', { type: 'hidden', name: this.fieldName('end') });
    this.validityProxy = createValidityProxy(this, this.getAttribute('label') || 'Date range');
    this.replaceChildren(this.fields, this.hiddenStart, this.hiddenEnd, this.validityProxy);
    this.startPicker.addEventListener('ui-change', () => this.onEndpoint('start'));
    this.endPicker.addEventListener('ui-change', () => this.onEndpoint('end'));
    this.sync();
    this.attachFormReset();
  }
  attachFormReset() {
    this._formResetCleanup?.();
    this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
  }
  formResetCallback() {
    this._start = this._defaultRange.start;
    this._end = this._defaultRange.end;
    if (this._start) this.setAttribute('start', this._start); else this.removeAttribute('start');
    if (this._end) this.setAttribute('end', this._end); else this.removeAttribute('end');
    this.sync();
    emit(this, 'ui-reset', { value: this.value });
  }
  disconnectedCallback() { this._formResetCleanup?.(); this._formResetCleanup = null; }
  attributeChangedCallback(name) {
    if (!this.startPicker) return;
    if (name === 'start') this._start = isoDate(this.getAttribute('start'));
    if (name === 'end') this._end = isoDate(this.getAttribute('end'));
    this.sync();
  }
  fieldName(part) {
    const name = this.getAttribute('name') || '';
    return name ? name + '[' + part + ']' : '';
  }
  get start() { return this._start || ''; }
  set start(value) { this.setRange(value, this.end); }
  get end() { return this._end || ''; }
  set end(value) { this.setRange(this.start, value); }
  get value() { return { start: this.start, end: this.end }; }
  set value(value) { this.setRange(value?.start, value?.end); }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(value) { this.toggleAttribute('disabled', !!value); }
  get required() { return this.hasAttribute('required'); }
  set required(value) { this.toggleAttribute('required', !!value); }
  setRange(start, end, { notify = false } = {}) {
    const nextStart = isoDate(start), nextEnd = isoDate(end);
    const minRaw = this.getAttribute('min') || '', maxRaw = this.getAttribute('max') || '';
    const min = minRaw ? isoDate(minRaw) : '', max = maxRaw ? isoDate(maxRaw) : '';
    const boundsValid = (!minRaw || !!min) && (!maxRaw || !!max) && (!min || !max || min <= max);
    if (!boundsValid || (start && !nextStart) || (end && !nextEnd) || (nextStart && nextEnd && nextEnd < nextStart) ||
        (nextStart && min && nextStart < min) || (nextEnd && max && nextEnd > max)) {
      emit(this, 'ui-invalid', { start: text(start), end: text(end), reason: 'invalid-range' });
      return false;
    }
    this._start = nextStart;
    this._end = nextEnd;
    if (nextStart) this.setAttribute('start', nextStart); else this.removeAttribute('start');
    if (nextEnd) this.setAttribute('end', nextEnd); else this.removeAttribute('end');
    if (this.startPicker) this.sync();
    if (notify) {
      emit(this, 'ui-input', { value: this.value });
      emit(this, 'ui-change', { value: this.value });
    }
    return true;
  }
  onEndpoint(which) {
    const nextStart = which === 'start' ? this.startPicker.value : this.start;
    const nextEnd = which === 'end' ? this.endPicker.value : this.end;
    if (nextStart && nextEnd && nextEnd < nextStart) {
      emit(this, 'ui-invalid', { value: { start: nextStart, end: nextEnd }, reason: 'end-before-start' });
      if (which === 'start') this.setRange(nextStart, '', { notify: true });
      else this.endPicker.value = this._end;
      this.sync();
      return;
    }
    this.setRange(nextStart, nextEnd, { notify: true });
  }
  sync() {
    const common = ['locale', 'week-start', 'placement'];
    for (const name of common) {
      const value = this.getAttribute(name);
      for (const picker of [this.startPicker, this.endPicker]) {
        if (value == null) picker.removeAttribute(name); else picker.setAttribute(name, value);
      }
    }
    for (const picker of [this.startPicker, this.endPicker]) {
      picker.toggleAttribute('disabled', this.disabled);
      picker.toggleAttribute('required', this.required);
    }
    const min = isoDate(this.getAttribute('min')), max = isoDate(this.getAttribute('max'));
    const setBound = (picker, name, value) => { if (value) picker.setAttribute(name, value); else picker.removeAttribute(name); };
    setBound(this.startPicker, 'min', min);
    setBound(this.startPicker, 'max', this.end || max);
    setBound(this.endPicker, 'min', this.start || min);
    setBound(this.endPicker, 'max', max);
    this.startPicker.value = this.start;
    this.endPicker.value = this.end;
    this.startPicker.setAttribute('label', this.getAttribute('label') || 'Start date');
    this.endPicker.setAttribute('label', 'End date');
    const valid = this.checkValidity();
    this.hiddenStart.name = this.disabled || !valid ? '' : this.fieldName('start');
    this.hiddenEnd.name = this.disabled || !valid ? '' : this.fieldName('end');
    this.hiddenStart.value = this.start;
    this.hiddenEnd.value = this.end;
    this.setAttribute('aria-label', this.getAttribute('label') || 'Date range');
    this.setAttribute('aria-invalid', String(!valid));
    syncValidityProxy(this.validityProxy, { disabled: this.disabled, required: this.required, value: !!(this.start && this.end), valid, message: 'Choose a valid date range.' });
  }
  checkValidity() {
    if (this.disabled || this.validityProxy?.matches(':disabled')) return true;
    const minRaw = this.getAttribute('min') || '', maxRaw = this.getAttribute('max') || '';
    const min = minRaw ? isoDate(minRaw) : '', max = maxRaw ? isoDate(maxRaw) : '';
    if ((minRaw && !min) || (maxRaw && !max) || (min && max && min > max)) return false;
    const ordered = !this.start || !this.end || this.end >= this.start;
    const complete = this.required ? (!!this.start && !!this.end) : (!!this.start === !!this.end);
    const inBounds = (!this.start || !min || this.start >= min) && (!this.end || !max || this.end <= max);
    return ordered && complete && inBounds;
  }
  reportValidity() {
    const valid = this.checkValidity();
    if (!valid) {
      emit(this, 'ui-invalid', { value: this.value, reason: 'constraint-validation' });
      if (!this.start) this.startPicker.focus();
      else if (!this.end) this.endPicker.focus();
    }
    return valid;
  }
  focus(options) { (this.start ? this.endPicker : this.startPicker)?.focus(options); }
}
define('ui-date-range-picker', UIDateRangePicker);

/** <ui-virtual-list item-height="40" height="320"></ui-virtual-list>
 *  Properties: items, renderItem(item,index), itemHeight, overscan, activeIndex, selectedIndex.
 *  Methods: scrollToIndex(index), select(index). Events: ui-active {index,item}, ui-select {index,item}. */
export class UIVirtualList extends HTMLElement {
  static observedAttributes = ['height', 'item-height', 'overscan', 'label', 'disabled'];
  connectedCallback() {
    if (this.viewport) return;
    this._items = this._items || [];
    this._listId = uid('ui-virtual-item');
    this._activeIndex = -1;
    this._selectedIndex = -1;
    this.viewport = h('div', { class: 'ui-virtual-list__viewport', role: 'listbox', tabindex: '0', 'aria-label': this.getAttribute('label') || 'List' });
    this.spacer = h('div', { class: 'ui-virtual-list__spacer' });
    this.layer = h('div', { class: 'ui-virtual-list__items' });
    this.viewport.append(this.spacer, this.layer);
    this.viewport.addEventListener('scroll', () => this.renderWindow(), { passive: true });
    this.viewport.addEventListener('keydown', (event) => this.onKey(event));
    this.viewport.addEventListener('click', (event) => {
      const row = event.target.closest('[data-index]');
      if (row && this.layer.contains(row)) this.select(Number(row.dataset.index));
    });
    this.replaceChildren(this.viewport);
    this.syncSize();
    this.renderWindow();
  }
  attributeChangedCallback() { if (this.viewport) { this.syncSize(); this.renderWindow(); } }
  get items() { return [...(this._items || [])]; }
  set items(value) {
    this._items = Array.isArray(value) ? value.slice() : [];
    this._activeIndex = this._items.length ? clamp(this._activeIndex, 0, this._items.length - 1) : -1;
    this._selectedIndex = this._items.length ? clamp(this._selectedIndex, -1, this._items.length - 1) : -1;
    if (this.viewport) { this.viewport.scrollTop = 0; this.renderWindow(); }
  }
  get itemHeight() { return clamp(Number(this.getAttribute('item-height') || 40), 20, 240); }
  set itemHeight(value) { this.setAttribute('item-height', String(value)); }
  get overscan() { return clamp(Number(this.getAttribute('overscan') || 4), 0, 40); }
  set overscan(value) { this.setAttribute('overscan', String(value)); }
  get activeIndex() { return this._activeIndex; }
  get selectedIndex() { return this._selectedIndex; }
  syncSize() {
    this.viewport.style.height = Math.max(80, Math.min(1200, Number(this.getAttribute('height')) || 320)) + 'px';
    this.viewport.setAttribute('aria-label', this.getAttribute('label') || 'List');
    this.viewport.setAttribute('aria-disabled', String(this.hasAttribute('disabled')));
    this.viewport.tabIndex = this.hasAttribute('disabled') ? -1 : 0;
  }
  renderRow(item, index) {
    if (typeof this.renderItem === 'function') {
      const result = this.renderItem(item, index);
      if (result?.nodeType) return result;
      return this.ownerDocument.createTextNode(text(result));
    }
    if (item && typeof item === 'object') return this.ownerDocument.createTextNode(text(item.label ?? item.name ?? item.title ?? ''));
    return this.ownerDocument.createTextNode(text(item));
  }
  renderWindow() {
    if (!this.viewport || !this.layer) return;
    const total = this._items.length, height = this.itemHeight;
    const viewportHeight = this.viewport.clientHeight || Number(this.getAttribute('height')) || 320;
    const first = Math.max(0, Math.floor(this.viewport.scrollTop / height) - this.overscan);
    const last = Math.min(total, Math.ceil((this.viewport.scrollTop + viewportHeight) / height) + this.overscan);
    this.spacer.style.height = (total * height) + 'px';
    this.layer.replaceChildren();
    this.layer.style.transform = 'translateY(' + (first * height) + 'px)';
    for (let index = first; index < last; index++) {
      const row = h('div', {
        class: 'ui-virtual-list__item' + (index === this._selectedIndex ? ' is-selected' : ''),
        id: this._listId + '-' + index,
        role: 'option', tabindex: '-1',
        'data-index': String(index),
        'aria-posinset': String(index + 1),
        'aria-setsize': String(total),
        'aria-selected': String(index === this._selectedIndex)
      });
      row.style.height = height + 'px';
      row.append(this.renderRow(this._items[index], index));
      this.layer.append(row);
    }
    const activeRow = [...this.layer.children].find((row) => Number(row.dataset.index) === this._activeIndex);
    if (activeRow) this.viewport.setAttribute('aria-activedescendant', activeRow.id);
    else this.viewport.removeAttribute('aria-activedescendant');
  }
  scrollToIndex(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this._items.length || !this.viewport) return false;
    this._activeIndex = index;
    const top = index * this.itemHeight;
    if (top < this.viewport.scrollTop) this.viewport.scrollTop = top;
    else if (top + this.itemHeight > this.viewport.scrollTop + (this.viewport.clientHeight || Number(this.getAttribute('height')) || 320)) {
      this.viewport.scrollTop = top + this.itemHeight - (this.viewport.clientHeight || Number(this.getAttribute('height')) || 320);
    }
    this.renderWindow();
    emit(this, 'ui-active', { index, item: this._items[index] });
    return true;
  }
  select(index) {
    if (this.hasAttribute('disabled') || !this.scrollToIndex(index)) return false;
    this._selectedIndex = index;
    this.renderWindow();
    emit(this, 'ui-select', { index, item: this._items[index] });
    return true;
  }
  onKey(event) {
    if (this.hasAttribute('disabled') || !this._items.length) return;
    let index = this._activeIndex < 0 ? 0 : this._activeIndex;
    if (event.key === 'ArrowDown') index = Math.min(this.items.length - 1, index + 1);
    else if (event.key === 'ArrowUp') index = Math.max(0, index - 1);
    else if (event.key === 'Home') index = 0;
    else if (event.key === 'End') index = this.items.length - 1;
    else if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); this.select(index); return; }
    else return;
    event.preventDefault();
    this.scrollToIndex(index);
  }
}
define('ui-virtual-list', UIVirtualList);

/** <ui-tag-input name="tags" placeholder="Add a tag"></ui-tag-input>
 *  Properties: value:string[], maxTags:number, disabled:boolean. Methods: add(value), removeTag(value), clear().
 *  Events: ui-input and ui-change {value:string[]}. */
export class UITagInput extends HTMLElement {
  static observedAttributes = ['name', 'placeholder', 'label', 'disabled', 'max-tags', 'allow-duplicates', 'required'];
  connectedCallback() {
    if (this.input) { this.attachFormReset(); this.sync(); return; }
    this._value = Array.isArray(this._value) ? this._value : [];
    this._defaultValue = [...this._value];
    this.labelNode = h('span', { class: 'ui-tag-input__label', text: this.getAttribute('label') || '' });
    this.chips = h('div', { class: 'ui-tag-input__chips', role: 'list', 'aria-label': 'Selected tags' });
    this.input = h('input', { class: 'ui-tag-input__control', type: 'text', autocomplete: 'off', placeholder: this.getAttribute('placeholder') || 'Add a tag', 'aria-label': this.getAttribute('label') || 'Add a tag' });
    this.field = h('div', { class: 'ui-tag-input__field' }, this.chips, this.input);
    this.values = h('div', { class: 'ui-tag-input__values' });
    this.validityProxy = createValidityProxy(this, this.getAttribute('label') || 'Tags');
    this.input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ',') { event.preventDefault(); this.add(this.input.value); }
      else if (event.key === 'Backspace' && !this.input.value && this._value.length) this.removeTag(this._value.at(-1));
    });
    this.input.addEventListener('paste', (event) => {
      const pasted = event.clipboardData?.getData('text');
      if (!pasted || !/[\n,;]/.test(pasted)) return;
      event.preventDefault();
      pasted.split(/[\n,;]/).forEach((part) => this.add(part));
    });
    this.field.addEventListener('click', (event) => { if (event.target === this.field || event.target === this.chips) this.input.focus(); });
    this.replaceChildren(this.labelNode, this.field, this.values, this.validityProxy);
    this.sync();
    this.attachFormReset();
  }
  attachFormReset() {
    this._formResetCleanup?.();
    this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
  }
  formResetCallback() {
    this._value = [...this._defaultValue];
    this.sync();
    emit(this, 'ui-reset', { value: this.value });
  }
  disconnectedCallback() { this._formResetCleanup?.(); this._formResetCleanup = null; }
  attributeChangedCallback() { if (this.input) this.sync(); }
  get value() { return [...this._value]; }
  set value(value) {
    this._value = [];
    for (const item of Array.isArray(value) ? value : []) this.add(item, { notify: false });
    this.sync();
  }
  get maxTags() { const value = Number(this.getAttribute('max-tags')); return Number.isInteger(value) && value > 0 ? value : Infinity; }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(value) { this.toggleAttribute('disabled', !!value); }
  add(value, { notify = true } = {}) {
    if (this.disabled) return false;
    const tag = text(value).trim().replace(/\s+/g, ' ');
    if (!tag || (this._value.length >= this.maxTags) || (!this.hasAttribute('allow-duplicates') && this._value.some((item) => item.toLocaleLowerCase() === tag.toLocaleLowerCase()))) return false;
    this._value.push(tag);
    this.sync();
    if (this.input) this.input.value = '';
    if (notify) this.changed();
    return true;
  }
  removeTag(value) {
    const index = typeof value === 'number' ? value : this._value.findIndex((item) => item === value);
    if (this.disabled || index < 0 || index >= this._value.length) return false;
    this._value.splice(index, 1);
    this.sync();
    this.changed();
    this.input?.focus();
    return true;
  }
  clear() {
    if (this.disabled || !this._value.length) return false;
    this._value = [];
    this.sync();
    this.changed();
    return true;
  }
  checkValidity() { return this.disabled || this.validityProxy?.matches(':disabled') || !this.hasAttribute('required') || this._value.length > 0; }
  reportValidity() {
    if (this.checkValidity()) return true;
    this.input?.focus();
    this.input?.setAttribute('aria-invalid', 'true');
    emit(this, 'ui-invalid', { value: this.value, reason: 'value-missing' });
    return false;
  }
  focus(options) { this.input?.focus(options); }
  changed() {
    emit(this, 'ui-input', { value: this.value });
    emit(this, 'ui-change', { value: this.value });
  }
  sync() {
    if (!this.input) return;
    this.labelNode.textContent = this.getAttribute('label') || '';
    this.labelNode.hidden = !this.labelNode.textContent;
    this.input.disabled = this.disabled || this._value.length >= this.maxTags;
    this.input.placeholder = this.getAttribute('placeholder') || 'Add a tag';
    this.input.setAttribute('aria-label', this.getAttribute('label') || 'Add a tag');
    this.chips.replaceChildren(...this._value.map((tag, index) => {
      const chip = h('span', { class: 'ui-tag-input__chip', role: 'listitem' }, h('span', { text: tag }));
      const remove = h('button', { type: 'button', class: 'ui-tag-input__remove', 'aria-label': 'Remove ' + tag, disabled: this.disabled }, '×');
      remove.addEventListener('click', () => this.removeTag(index));
      chip.append(remove);
      return chip;
    }));
    this.values.replaceChildren(...this._value.map((tag) => h('input', { type: 'hidden', name: this.disabled ? '' : (this.getAttribute('name') || ''), value: tag })));
    const valid = this.checkValidity();
    this.setAttribute('aria-invalid', String(!valid));
    syncValidityProxy(this.validityProxy, { disabled: this.disabled, required: this.hasAttribute('required'), value: this._value.length > 0, valid, message: 'Add at least one tag.' });
  }
}
define('ui-tag-input', UITagInput);

/** <ui-filter-builder></ui-filter-builder>
 *  Properties: fields [{key,label,type,operators,options}], rules [{field,operator,value}], matchMode ('all'|'any').
 *  Methods: addRule(), removeRule(index), updateRule(index,patch). Events: ui-change {rules,matchMode}. */
export class UIFilterBuilder extends HTMLElement {
  static observedAttributes = ['match-mode', 'disabled', 'max-rules', 'label'];
  connectedCallback() {
    if (this.root) return;
    this._fields = this._fields || [];
    this._rules = this._rules || [];
    this.root = h('div', { class: 'ui-filter-builder' });
    this.mode = h('div', { class: 'ui-filter-builder__mode' }, h('span', { class: 'ui-filter-builder__label', text: 'Match' }));
    this.modeSelect = h('select', { class: 'ui-filter-builder__select', 'aria-label': 'Match rules' },
      h('option', { value: 'all', text: 'All conditions' }), h('option', { value: 'any', text: 'Any condition' }));
    this.addButton = h('ui-button', { size: 'sm', variant: 'secondary', icon: 'plus' }, 'Add filter');
    this.mode.append(this.modeSelect, this.addButton);
    this.rows = h('div', { class: 'ui-filter-builder__rows' });
    this.root.append(this.mode, this.rows);
    this.replaceChildren(this.root);
    this.modeSelect.addEventListener('change', () => {
      this.setAttribute('match-mode', this.modeSelect.value);
      this.changed();
    });
    this.addButton.addEventListener('click', () => this.addRule());
    this.sync();
  }
  attributeChangedCallback() { if (this.root) this.sync(); }
  get fields() { return (this._fields || []).map((field) => ({ ...field, operators: [...field.operators] })); }
  set fields(value) {
    const nextFields = Array.isArray(value) ? value.filter((field) => field && field.key != null).map((field) => ({
      ...field, key: text(field.key), label: text(field.label ?? field.key),
      operators: Array.isArray(field.operators) && field.operators.length ? [...new Set(field.operators.map(String))] : ['contains', 'equals', 'not-equals', 'starts-with', 'is-empty']
    })) : [];
    const keys = new Set();
    if (nextFields.some((field) => keys.has(field.key) || (keys.add(field.key), false))) throw new TypeError('Filter field keys must be unique.');
    this._fields = nextFields;
    const validRules = (this._rules || []).filter((rule) => this._fields.some((field) => field.key === rule.field));
    this._rules = validRules.map((rule) => {
      const field = this.fieldFor(rule.field);
      return { ...rule, operator: field.operators.includes(rule.operator) ? rule.operator : field.operators[0] };
    });
    this.sync();
  }
  get rules() { return (this._rules || []).map((rule) => ({ ...rule })); }
  set rules(value) {
    const source = Array.isArray(value) ? value.filter((rule) => rule && typeof rule === 'object') : [];
    this._rules = source.filter((rule) => !Array.isArray(this._fields) ||
      this._fields.some((field) => field.key === String(rule.field))).map((rule) => {
      const field = this.fieldFor(rule.field);
      const requestedOperator = String(rule.operator || '');
      return {
        field: String(rule.field),
        operator: field ? (field.operators.includes(requestedOperator) ? requestedOperator : field.operators[0]) : requestedOperator,
        value: text(rule.value)
      };
    });
    this.sync();
  }
  get matchMode() { return this.getAttribute('match-mode') === 'any' ? 'any' : 'all'; }
  set matchMode(value) { this.setAttribute('match-mode', value === 'any' ? 'any' : 'all'); }
  fieldFor(key) { return (this._fields || []).find((field) => field.key === String(key)); }
  addRule() {
    if (this.hasAttribute('disabled') || !this._fields.length || this._rules.length >= this.maxRules) return false;
    const field = this._fields[0];
    this._rules.push({ field: field.key, operator: field.operators[0], value: '' });
    this.sync();
    this.changed();
    return true;
  }
  removeRule(index) {
    if (this.hasAttribute('disabled') || !Number.isInteger(index) || index < 0 || index >= this._rules.length) return false;
    this._rules.splice(index, 1);
    this.sync();
    this.changed();
    return true;
  }
  updateRule(index, patch) {
    if (this.hasAttribute('disabled') || !this._rules[index] || !patch || typeof patch !== 'object') return false;
    const next = { ...this._rules[index], ...patch };
    const field = this.fieldFor(next.field);
    if (!field) return false;
    if (!field.operators.includes(next.operator)) next.operator = field.operators[0];
    next.value = text(next.value);
    this._rules[index] = next;
    this.sync();
    this.changed();
    return true;
  }
  get maxRules() { const n = Number(this.getAttribute('max-rules')); return Number.isInteger(n) && n > 0 ? n : 20; }
  changed() { emit(this, 'ui-change', { rules: this.rules, matchMode: this.matchMode }); }
  sync() {
    if (!this.root) return;
    this.modeSelect.value = this.matchMode;
    this.modeSelect.disabled = this.hasAttribute('disabled');
    this.addButton.disabled = this.hasAttribute('disabled') || !this._fields.length || this._rules.length >= this.maxRules;
    this.rows.replaceChildren(...this._rules.map((rule, index) => {
      const row = h('div', { class: 'ui-filter-builder__row' });
      const field = h('select', { class: 'ui-filter-builder__select', 'aria-label': 'Field for filter ' + (index + 1) },
        ...this._fields.map((item) => h('option', { value: item.key, text: item.label })));
      field.value = rule.field;
      const operators = this.fieldFor(rule.field)?.operators || ['equals'];
      const operator = h('select', { class: 'ui-filter-builder__select', 'aria-label': 'Operator for filter ' + (index + 1) },
        ...operators.map((item) => h('option', { value: item, text: item.replaceAll('-', ' ') })));
      operator.value = rule.operator;
      const input = h('input', { class: 'ui-filter-builder__value', type: 'text', value: rule.value, 'aria-label': 'Value for filter ' + (index + 1) });
      const remove = h('ui-button', { size: 'sm', variant: 'subtle', icon: 'x', label: 'Remove filter ' + (index + 1), disabled: this.hasAttribute('disabled') });
      field.disabled = operator.disabled = input.disabled = this.hasAttribute('disabled');
      field.addEventListener('change', () => {
        const selected = this.fieldFor(field.value);
        this.updateRule(index, { field: field.value, operator: selected.operators[0], value: '' });
      });
      operator.addEventListener('change', () => this.updateRule(index, { operator: operator.value }));
      input.addEventListener('change', () => this.updateRule(index, { value: input.value }));
      input.addEventListener('keydown', (event) => { if (event.key === 'Enter') { event.preventDefault(); this.updateRule(index, { value: input.value }); } });
      remove.addEventListener('click', () => this.removeRule(index));
      row.append(field, operator, input, remove);
      return row;
    }));
  }
}
define('ui-filter-builder', UIFilterBuilder);

/** <ui-json-viewer label="Payload"></ui-json-viewer>
 *  Properties: value, collapsedDepth, maxDepth. Methods: expandAll(), collapseAll(), refresh(). */
export class UIJsonViewer extends HTMLElement {
  static observedAttributes = ['label', 'collapsed-depth', 'max-depth', 'max-children', 'max-nodes'];
  connectedCallback() {
    if (this.root) return;
    this._value = this._value ?? null;
    this.root = h('div', { class: 'ui-json-viewer', role: 'tree', 'aria-label': this.getAttribute('label') || 'JSON value' });
    this.replaceChildren(this.root);
    this.refresh();
  }
  attributeChangedCallback() { if (this.root) this.refresh(); }
  get value() { return this._value; }
  set value(value) { this._value = value; this.refresh(); }
  get collapsedDepth() { return clamp(Number(this.getAttribute('collapsed-depth') ?? 2), 0, 20); }
  get maxDepth() { return clamp(Number(this.getAttribute('max-depth') ?? 12), 1, 30); }
  get maxNodes() { return clamp(Number(this.getAttribute('max-nodes') ?? 2500), 100, 20000); }
  preview(value) {
    if (value === null) return 'null';
    if (Array.isArray(value) && value.length === 0) return '[]';
    if (value && typeof value === 'object' && Object.keys(value).length === 0) return '{}';
    if (typeof value === 'string') return JSON.stringify(value);
    if (typeof value === 'undefined') return 'undefined';
    if (typeof value === 'function') return '[Function]';
    if (typeof value === 'bigint') return value.toString() + 'n';
    if (typeof value === 'number' && !Number.isFinite(value)) return String(value);
    return String(value);
  }
  node(value, key, depth, ancestors, budget) {
    if (budget.count >= budget.max) {
      budget.truncated = true;
      return h('div', { class: 'ui-json-viewer__truncated', role: 'treeitem', text: 'Node limit reached' });
    }
    budget.count++;
    const isObject = value !== null && typeof value === 'object';
    const isArray = Array.isArray(value);
    const maxChildren = clamp(Number(this.getAttribute('max-children') || 500), 1, 2000);
    const totalKeys = isArray ? value.length : 0;
    const keys = isArray ? Array.from({ length: Math.min(totalKeys, maxChildren) }, (_, index) => String(index)) : [];
    let hasMoreChildren = isArray && totalKeys > keys.length;
    if (isObject && !isArray) {
      for (const childKey in value) {
        if (!Object.prototype.hasOwnProperty.call(value, childKey)) continue;
        if (keys.length >= maxChildren) { hasMoreChildren = true; break; }
        keys.push(childKey);
      }
    }
    const cycle = isObject && ancestors.has(value);
    const branch = isObject && keys.length > 0 && !cycle;
    const row = h('div', { class: 'ui-json-viewer__node', role: 'treeitem', 'aria-level': String(depth + 1) });
    if (!branch) {
      row.append(h('span', { class: 'ui-json-viewer__key', text: key == null ? '' : text(key) }), h('span', { class: 'ui-json-viewer__value', text: cycle ? '[Circular]' : this.preview(value) }));
      return row;
    }
    const expanded = this._expandAll === true || (this._expandAll !== false && depth < this.collapsedDepth);
    const toggle = h('button', { type: 'button', class: 'ui-json-viewer__toggle', 'aria-expanded': String(expanded) }, expanded ? '▾' : '▸');
    const label = h('span', { class: 'ui-json-viewer__key', text: (key == null ? '' : text(key) + ': ') + (isArray ? 'Array' : 'Object') + ' (' + keys.length + ')' });
    const group = h('div', { class: 'ui-json-viewer__children', role: 'group', hidden: !expanded });
    if (depth + 1 >= this.maxDepth) {
      group.append(h('div', { class: 'ui-json-viewer__truncated', role: 'treeitem', text: 'Maximum depth reached' }));
    } else {
      ancestors.add(value);
      for (const childKey of keys) {
        if (budget.count >= budget.max) { budget.truncated = true; break; }
        group.append(this.node(value[childKey], childKey, depth + 1, ancestors, budget));
      }
      if (hasMoreChildren || (isObject && keys.length < (isArray ? value.length : keys.length)) || budget.truncated) {
        group.append(h('div', { class: 'ui-json-viewer__truncated', role: 'treeitem', text: budget.truncated ? 'Node limit reached' : 'Additional items not rendered' }));
      }
      ancestors.delete(value);
    }
    toggle.addEventListener('click', () => {
      const open = group.hidden;
      group.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '▾' : '▸';
    });
    row.append(toggle, label, group);
    return row;
  }
  refresh() {
    if (!this.root) return;
    this.root.setAttribute('aria-label', this.getAttribute('label') || 'JSON value');
    const budget = { count: 0, max: this.maxNodes, truncated: false };
    this.root.replaceChildren(this.node(this.value, null, 0, new WeakSet(), budget));
  }
  expandAll() { this._expandAll = true; this.refresh(); }
  collapseAll() { this._expandAll = false; this.refresh(); }
}
define('ui-json-viewer', UIJsonViewer);

/** <ui-code-block language="js" line-numbers></ui-code-block>
 *  Properties: value, language, lineNumbers, wrap. Method: copy(). Uses ui-copy-button for clipboard behavior. */
export class UICodeBlock extends HTMLElement {
  static observedAttributes = ['language', 'title', 'line-numbers', 'wrap', 'label'];
  connectedCallback() {
    if (this.pre) return;
    this._value = this._value ?? this.textContent;
    this.header = h('div', { class: 'ui-code-block__header' });
    this.titleNode = h('span', { class: 'ui-code-block__title', text: this.getAttribute('title') || this.getAttribute('language') || 'Code' });
    this.copyButton = h('ui-copy-button', { size: 'sm', variant: 'subtle' });
    this.header.append(this.titleNode, this.copyButton);
    this.pre = h('pre', { class: 'ui-code-block__pre', tabindex: '0', 'aria-label': this.getAttribute('label') || 'Code sample' });
    this.code = h('code');
    this.pre.append(this.code);
    this.replaceChildren(this.header, this.pre);
    this.sync();
  }
  attributeChangedCallback() { if (this.pre) this.sync(); }
  get value() { return this._value || ''; }
  set value(value) { this._value = text(value); this.sync(); }
  get language() { return this.getAttribute('language') || ''; }
  set language(value) { if (value) this.setAttribute('language', text(value)); else this.removeAttribute('language'); }
  get lineNumbers() { return this.hasAttribute('line-numbers'); }
  set lineNumbers(value) { this.toggleAttribute('line-numbers', !!value); }
  get wrap() { return this.hasAttribute('wrap'); }
  set wrap(value) { this.toggleAttribute('wrap', !!value); }
  sync() {
    if (!this.pre) return;
    this.titleNode.textContent = this.getAttribute('title') || this.language || 'Code';
    this.header.hidden = false;
    this.copyButton.value = this.value;
    this.pre.setAttribute('aria-label', this.getAttribute('label') || 'Code sample');
    this.pre.classList.toggle('has-lines', this.lineNumbers);
    this.pre.classList.toggle('is-wrapped', this.wrap);
    this.code.textContent = this.value;
    this.dataset.language = this.language;
    if (this.lineNumbers) this.code.innerHTML = this.value.split('\n').map((line, index) =>
      '<span class="ui-code-block__line"><span class="ui-code-block__number" aria-hidden="true">' + (index + 1) + '</span><span class="ui-code-block__text">' +
      this.ownerDocument.createTextNode(line).textContent.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;') +
      '</span></span>').join('\n');
  }
  async copy() { return this.copyButton?.copy() || false; }
}
define('ui-code-block', UICodeBlock);

/** <ui-diff-viewer></ui-diff-viewer>
 *  Properties: beforeText, afterText, mode ('unified'|'split'). Methods: refresh().
 *  Diff is line-based and bounded to 500 lines per side to keep work predictable. */
export class UIDiffViewer extends HTMLElement {
  static observedAttributes = ['mode', 'label', 'max-lines'];
  connectedCallback() {
    if (this.root) return;
    this._before = this._before || '';
    this._after = this._after || '';
    this.header = h('div', { class: 'ui-diff-viewer__header' });
    this.summary = h('span', { class: 'ui-diff-viewer__summary', 'aria-live': 'polite' });
    this.root = h('div', { class: 'ui-diff-viewer', role: 'region', 'aria-label': this.getAttribute('label') || 'Text differences' });
    this.header.append(this.summary);
    this.replaceChildren(this.header, this.root);
    this.refresh();
  }
  attributeChangedCallback() { if (this.root) this.refresh(); }
  get beforeText() { return this._before; }
  set beforeText(value) { this._before = text(value); this.refresh(); }
  get afterText() { return this._after; }
  set afterText(value) { this._after = text(value); this.refresh(); }
  get mode() { return this.getAttribute('mode') === 'split' ? 'split' : 'unified'; }
  set mode(value) { this.setAttribute('mode', value === 'split' ? 'split' : 'unified'); }
  diff(before, after) {
    const a = before.split('\n'), b = after.split('\n');
    const limit = clamp(Number(this.getAttribute('max-lines') || 500), 1, 1000);
    if (a.length > limit || b.length > limit || a.join('').length + b.join('').length > 300000) return null;
    const width = b.length + 1, cells = (a.length + 1) * width;
    if (cells > 500000) return null;
    const lcs = new Uint16Array(cells);
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) {
      lcs[i * width + j] = a[i] === b[j] ? lcs[(i + 1) * width + j + 1] + 1 :
        Math.max(lcs[(i + 1) * width + j], lcs[i * width + j + 1]);
    }
    const result = [];
    let i = 0, j = 0;
    while (i < a.length || j < b.length) {
      if (i < a.length && j < b.length && a[i] === b[j]) result.push({ type: 'context', text: a[i++], old: i, next: ++j });
      else if (i < a.length && (j >= b.length || lcs[(i + 1) * width + j] >= lcs[i * width + j + 1])) {
        result.push({ type: 'remove', text: a[i], old: i + 1, next: '' }); i++;
      } else {
        result.push({ type: 'add', text: b[j], old: '', next: j + 1 }); j++;
      }
    }
    return result;
  }
  refresh() {
    if (!this.root) return;
    this.root.setAttribute('aria-label', this.getAttribute('label') || 'Text differences');
    const rows = this.diff(this.beforeText, this.afterText);
    if (!rows) {
      this.summary.textContent = 'Diff limit exceeded';
      this.root.replaceChildren(h('p', { class: 'ui-diff-viewer__message', text: 'This comparison exceeds the configured line or size limit.' }));
      emit(this, 'ui-error', { reason: 'limit-exceeded' });
      return;
    }
    const additions = rows.filter((row) => row.type === 'add').length;
    const removals = rows.filter((row) => row.type === 'remove').length;
    this.summary.textContent = additions + ' additions · ' + removals + ' removals';
    this.root.classList.toggle('is-split', this.mode === 'split');
    this.root.replaceChildren(...rows.map((row) => {
      const line = h('div', { class: 'ui-diff-viewer__line is-' + row.type });
      line.append(
        h('span', { class: 'ui-diff-viewer__number', text: row.old }),
        h('span', { class: 'ui-diff-viewer__number', text: row.next }),
        h('span', { class: 'ui-diff-viewer__sign', text: row.type === 'add' ? '+' : row.type === 'remove' ? '−' : ' ' }),
        h('code', { class: 'ui-diff-viewer__text', text: row.text || ' ' })
      );
      return line;
    }));
  }
}
define('ui-diff-viewer', UIDiffViewer);

/** <ui-duration-input name="timeout" value="90"></ui-duration-input>
 *  Value is integer seconds. Accepts mm:ss or hh:mm:ss. Methods: checkValidity(), reportValidity().
 *  Emits ui-input, ui-change and ui-invalid. */
export class UIDurationInput extends HTMLElement {
  static observedAttributes = ['value', 'name', 'label', 'placeholder', 'min', 'max', 'step', 'disabled', 'required'];
  connectedCallback() {
    if (this.input) { this.attachFormReset(); this.sync(); return; }
    this._value = this.parseSeconds(this.getAttribute('value') || '0');
    this._defaultValue = this._value;
    this._draft = null;
    this.input = h('input', { class: 'ui-duration-input__control', type: 'text', inputmode: 'numeric', autocomplete: 'off', spellcheck: 'false',
      placeholder: this.getAttribute('placeholder') || 'mm:ss', 'aria-label': this.getAttribute('label') || 'Duration' });
    this.hiddenValue = h('input', { type: 'hidden', name: this.getAttribute('name') || '' });
    this.input.addEventListener('input', () => this.onInput());
    this.input.addEventListener('change', () => this.commit());
    this.input.addEventListener('keydown', (event) => { if (event.key === 'Enter') { event.preventDefault(); this.commit(); } });
    this.replaceChildren(this.input, this.hiddenValue);
    this.sync();
    this.attachFormReset();
  }
  attachFormReset() {
    this._formResetCleanup?.();
    this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
  }
  formResetCallback() {
    this._value = this._defaultValue;
    this._draft = null;
    this.setAttribute('value', String(this._defaultValue));
    this.sync();
    emit(this, 'ui-reset', { value: this.value });
  }
  disconnectedCallback() { this._formResetCleanup?.(); this._formResetCleanup = null; }
  attributeChangedCallback(name, oldValue, value) {
    if (!this.input || oldValue === value) return;
    if (name === 'value') { this._draft = null; const parsed = this.parseSeconds(value); if (parsed != null) this._value = parsed; }
    this.sync();
  }
  parseSeconds(value) {
    const raw = text(value).trim();
    if (/^[0-9]{1,9}$/.test(raw)) {
      const seconds = Number(raw);
      return Number.isSafeInteger(seconds) ? seconds : null;
    }
    const parts = raw.split(':');
    if (parts.length < 2 || parts.length > 3 || parts.some((part) => !/^[0-9]{1,6}$/.test(part))) return null;
    const numbers = parts.map(Number);
    if (numbers.slice(1).some((part) => part > 59)) return null;
    const seconds = parts.length === 3 ? numbers[0] * 3600 + numbers[1] * 60 + numbers[2] : numbers[0] * 60 + numbers[1];
    return Number.isSafeInteger(seconds) ? seconds : null;
  }
  formatSeconds(value) {
    const seconds = Math.max(0, Math.floor(value));
    const hours = Math.floor(seconds / 3600), minutes = Math.floor(seconds % 3600 / 60), rest = seconds % 60;
    return hours ? [hours, String(minutes).padStart(2, '0'), String(rest).padStart(2, '0')].join(':') :
      [minutes, String(rest).padStart(2, '0')].join(':');
  }
  get value() { return this._value ?? null; }
  set value(value) {
    const number = Number(value);
    if (!Number.isSafeInteger(number) || number < 0) throw new RangeError('Duration value must be a non-negative safe integer in seconds.');
    this._value = this.clampValue(number);
    this._draft = null;
    this.setAttribute('value', String(this._value));
    this.sync();
  }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(value) { this.toggleAttribute('disabled', !!value); }
  get required() { return this.hasAttribute('required'); }
  set required(value) { this.toggleAttribute('required', !!value); }
  get bounds() {
    const minRaw = this.getAttribute('min'), maxRaw = this.getAttribute('max');
    const min = minRaw == null || minRaw.trim() === '' ? 0 : Number(minRaw);
    const max = maxRaw == null || maxRaw.trim() === '' ? Number.MAX_SAFE_INTEGER : Number(maxRaw);
    return Number.isSafeInteger(min) && min >= 0 && Number.isSafeInteger(max) && max >= min ? { min, max } : null;
  }
  clampValue(value) {
    const bounds = this.bounds;
    if (!bounds) throw new RangeError('Duration min and max must be non-negative safe integers, with max greater than or equal to min.');
    return clamp(value, bounds.min, bounds.max);
  }
  onInput() {
    this._draft = this.input.value;
    const parsed = this.parseSeconds(this._draft);
    if (parsed != null) this._value = parsed;
    this.sync();
    if (parsed == null || !this.checkValidity()) emit(this, 'ui-invalid', { value: this._draft, reason: 'invalid-duration' });
    else emit(this, 'ui-input', { value: parsed });
  }
  commit() {
    if (this.disabled) return false;
    const raw = this.input.value;
    const parsed = this.parseSeconds(raw);
    if (parsed == null || !this.bounds || (this.required && parsed <= 0)) {
      this._draft = raw;
      this.sync();
      emit(this, 'ui-invalid', { value: this._draft, reason: 'invalid-duration' });
      return false;
    }
    this._value = this.clampValue(parsed);
    this._draft = null;
    this.setAttribute('value', String(this._value));
    this.sync();
    emit(this, 'ui-change', { value: this.value });
    return true;
  }
  checkValidity() {
    if (this.disabled || this.input?.matches(':disabled')) return true;
    const parsed = this._draft == null ? this._value : this.parseSeconds(this._draft);
    const bounds = this.bounds;
    return !!bounds && parsed != null && (!this.required || parsed > 0) && parsed >= bounds.min && parsed <= bounds.max;
  }
  reportValidity() {
    const valid = this.checkValidity();
    if (!valid) { this.input?.setAttribute('aria-invalid', 'true'); emit(this, 'ui-invalid', { value: this._draft ?? this.value, reason: 'constraint-validation' }); this.input?.focus(); }
    return valid;
  }
  focus(options) { this.input?.focus(options); }
  sync() {
    if (!this.input) return;
    this.input.disabled = this.disabled;
    this.input.value = this._draft ?? this.formatSeconds(this._value || 0);
    this.input.setAttribute('aria-label', this.getAttribute('label') || 'Duration');
    const valid = this.checkValidity();
    this.input.required = this.hasAttribute('required');
    this.input.setCustomValidity(valid ? '' : 'Enter a valid duration within the allowed range.');
    this.hiddenValue.name = this.disabled || !valid ? '' : (this.getAttribute('name') || '');
    this.hiddenValue.value = this.checkValidity() ? String(this._value || 0) : '';
    this.input.setAttribute('aria-invalid', String(!valid));
  }
}
define('ui-duration-input', UIDurationInput);

/** <ui-activity-feed></ui-activity-feed>
 *  Properties: items [{id,title,description,actor,time,status,icon}], maxItems.
 *  Methods: add(item), removeItem(id), clear(). Events: ui-add {item}. */
export class UIActivityFeed extends HTMLElement {
  static observedAttributes = ['label', 'max-items'];
  connectedCallback() {
    if (this.list) return;
    this._items = this._items || [];
    this.list = h('ol', { class: 'ui-activity-feed__list', role: 'log', 'aria-live': 'polite', 'aria-relevant': 'additions text',
      'aria-label': this.getAttribute('label') || 'Activity' });
    this.replaceChildren(this.list);
    this.render();
  }
  attributeChangedCallback() { if (this.list) this.render(); }
  get items() { return this._items.map((item) => ({ ...item })); }
  set items(value) {
    this._items = Array.isArray(value) ? value.filter((item) => item && typeof item === 'object').map((item) => ({ ...item })) : [];
    this._items = this._items.slice(-this.maxItems);
    this.render();
  }
  get maxItems() { return clamp(Number(this.getAttribute('max-items') || 100), 1, 1000); }
  add(item) {
    if (!item || typeof item !== 'object' || !text(item.title).trim()) return false;
    const normalized = { ...item, id: text(item.id || uid('activity')), title: text(item.title) };
    if (this._items.some((entry) => entry.id === normalized.id)) return false;
    this._items.push(normalized);
    this._items = this._items.slice(-this.maxItems);
    this.render();
    emit(this, 'ui-add', { item: { ...normalized } });
    return true;
  }
  removeItem(id) {
    const index = this._items.findIndex((item) => item.id === String(id));
    if (index < 0) return false;
    this._items.splice(index, 1);
    this.render();
    return true;
  }
  clear() { if (!this._items.length) return false; this._items = []; this.render(); return true; }
  render() {
    if (!this.list) return;
    this.list.setAttribute('aria-label', this.getAttribute('label') || 'Activity');
    this.list.replaceChildren(...this._items.map((item) => {
      const entry = h('li', { class: 'ui-activity-feed__item' });
      const marker = h('span', { class: 'ui-activity-feed__marker', 'aria-hidden': 'true' }, h('ui-icon', { name: item.icon || 'bell', size: '15' }));
      const heading = h('div', { class: 'ui-activity-feed__heading' }, h('strong', { text: item.title }));
      if (item.actor) heading.append(h('span', { class: 'ui-activity-feed__actor', text: item.actor }));
      const time = h('time', { class: 'ui-activity-feed__time', text: item.time || '' });
      if (item.datetime) time.setAttribute('datetime', text(item.datetime));
      const body = h('div', { class: 'ui-activity-feed__body' }, heading, time);
      if (item.description) body.append(h('p', { class: 'ui-activity-feed__description', text: item.description }));
      if (item.status) entry.dataset.status = text(item.status);
      entry.append(marker, body);
      return entry;
    }));
  }
}
define('ui-activity-feed', UIActivityFeed);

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
    this.modeSelect = this.createSelect('Match rules', [
      { value: 'all', label: 'All conditions' }, { value: 'any', label: 'Any condition' }
    ], this.matchMode);
    this.addButton = h('ui-button', { size: 'sm', variant: 'secondary', icon: 'plus' }, 'Add filter');
    this.mode.append(this.modeSelect, this.addButton);
    this.rows = h('div', { class: 'ui-filter-builder__rows' });
    this.root.append(this.mode, this.rows);
    this.replaceChildren(this.root);
    this.modeSelect.addEventListener('ui-change', (event) => {
      this.setAttribute('match-mode', event.detail.value);
      this.changed();
    });
    this.addButton.addEventListener('click', () => this.addRule());
    this.sync();
  }
  attributeChangedCallback() { if (this.root) this.sync(); }
  createSelect(label, options, value) {
    const select = h('ui-select', { class: 'ui-filter-builder__select', label, placeholder: label });
    select.append(...options.map((option) => h('ui-option', { value: option.value, label: option.label }, option.label)));
    select.value = value;
    return select;
  }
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
      const field = this.createSelect('Field for filter ' + (index + 1),
        this._fields.map((item) => ({ value: item.key, label: item.label })), rule.field);
      const operators = this.fieldFor(rule.field)?.operators || ['equals'];
      const operator = this.createSelect('Operator for filter ' + (index + 1),
        operators.map((item) => ({ value: item, label: item.replaceAll('-', ' ') })), rule.operator);
      const input = h('ui-input', { class: 'ui-filter-builder__value', value: rule.value, label: 'Value for filter ' + (index + 1) });
      const remove = h('ui-button', { size: 'sm', variant: 'subtle', icon: 'x', label: 'Remove filter ' + (index + 1), disabled: this.hasAttribute('disabled') });
      field.disabled = operator.disabled = input.disabled = this.hasAttribute('disabled');
      field.addEventListener('ui-change', (event) => {
        const selected = this.fieldFor(event.detail.value);
        if (this.updateRule(index, { field: event.detail.value, operator: selected.operators[0], value: '' })) {
          this.rows.children[index]?.querySelectorAll('ui-select')[0]?.focus();
        }
      });
      operator.addEventListener('ui-change', (event) => {
        if (this.updateRule(index, { operator: event.detail.value })) this.rows.children[index]?.querySelectorAll('ui-select')[1]?.focus();
      });
      const commitInput = () => {
        if (this.updateRule(index, { value: input.value })) this.rows.children[index]?.querySelector('ui-input')?.focus();
      };
      input.addEventListener('ui-change', commitInput);
      input.addEventListener('keydown', (event) => { if (event.key === 'Enter') { event.preventDefault(); commitInput(); } });
      remove.addEventListener('click', () => this.removeRule(index));
      row.append(field, operator, input, remove);
      return row;
    }));
  }
}
define('ui-filter-builder', UIFilterBuilder);

const escapeCodeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

const syntaxKeywords = {
  js: new Set('async await break case catch class const continue debugger default delete do else export extends finally for from function get if import in instanceof let new of return set static super switch this throw try typeof var void while with yield'.split(' ')),
  ts: new Set('abstract any as asserts async await boolean break case catch class const constructor continue debugger declare default delete do else enum export extends finally for from global if implements import in infer instanceof interface is keyof let module namespace never new number object of package private protected public readonly require return set static string super switch this throw try type typeof undefined unique unknown var void while with yield'.split(' ')),
  py: new Set('and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' ')),
  sh: new Set('case coproc do done elif else esac eval exec exit export fi for function if in local readonly return select set shift source then time typeset unset until while'.split(' ')),
  css: new Set('important inherit initial unset revert var calc rgb rgba hsl hsla url linear-gradient radial-gradient conic-gradient'.split(' ')),
  rust: new Set('as async await break const continue crate dyn else enum extern false fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait true type unsafe use where while'.split(' ')),
  go: new Set('break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var'.split(' ')),
  java: new Set('abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while'.split(' ')),
  sql: new Set('add all alter and any as asc begin between by case cast check column commit constraint create cross current_date current_time database default delete desc distinct drop else end except exists false fetch from full grant group having in index inner insert intersect into is join key left like limit not null offset on or order outer primary procedure references right rollback row rows schema select set table then top true union unique update use values view when where with'.split(' ')),
  ruby: new Set('alias and begin break case class def defined do else elsif end ensure false for if in module next nil not or redo rescue retry return self super then true undef unless until when while yield'.split(' ')),
  yaml: new Set(), json: new Set(), html: new Set(),
  c: new Set('auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while'.split(' ')),
  cpp: new Set('alignas alignof and asm auto bool break case catch char class const constexpr continue decltype default delete do double else enum explicit export extern false float for friend goto if inline int long namespace new noexcept not nullptr operator private protected public register return short signed sizeof static static_assert struct switch template this thread_local throw true try typedef typeid typename union unsigned using virtual void volatile wchar_t while'.split(' ')),
  csharp: new Set('abstract as async await base bool break byte case catch char checked class const continue decimal default delegate do double else enum event explicit extern false finally fixed float for foreach goto if implicit in int interface internal is lock long namespace new object operator out override params private protected public readonly ref return sbyte sealed short sizeof stackalloc static string struct switch this throw true try typeof uint ulong unchecked unsafe ushort using virtual void volatile while'.split(' ')),
  php: new Set('abstract and array as break callable case catch class clone const continue declare default do echo else elseif empty endfor endforeach endif endswitch endwhile eval exit extends final finally fn for foreach function global goto if implements include instanceof insteadof interface isset list namespace new or print private protected public readonly require return static switch throw trait try unset use var while xor yield'.split(' '))
};
const languageAliases = {
  javascript:'js', jsx:'js', mjs:'js', cjs:'js', typescript:'ts', tsx:'ts',
  jsonc:'json', html5:'html', xml:'html', svg:'html', python:'py',
  bash:'sh', shell:'sh', yml:'yaml', cxx:'cpp', cc:'cpp', hpp:'cpp',
  'c#':'csharp', cs:'csharp', golang:'go', postgres:'sql', mysql:'sql'
};
const noKeywords = new Set();
const literalWords = new Set(['true','false','null','undefined','NaN','Infinity','None','True','False','nil','nullptr','NULL']);
const operatorPattern = /(?:>>>=|===|!==|=>|==|!=|<=|>=|&&|\|\||\?\?=|\?\?|\?\.|\+\+|--|\+=|-=|\*=|\/=|%=|<<=|>>=|<<|>>>|>>|::|->|\*\*|[+\-*\/%=<>!&|^~?:])/y;
const tagNamePattern = /<\/?([A-Za-z][\w:-]*)/y;
const attributePattern = /[^\s=/>]+/y;
const numberPattern = /(?:0[xX][\da-fA-F]+n?|0[bB][01]+n?|0[oO][0-7]+n?|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?n?)/y;
const wordPattern = /[A-Za-z_$][\w$]*/y;
const MAX_HIGHLIGHT_CHARS = 200000;
const MAX_HIGHLIGHT_LINES = 5000;
const MAX_HIGHLIGHT_LINE_LENGTH = 10000;
function skipWhitespace(line, index) { while (index < line.length && /\s/.test(line[index])) index++; return index; }
function highlightHtmlTag(line, start, add) {
  tagNamePattern.lastIndex = start;
  const name = tagNamePattern.exec(line);
  if (!name) return start;
  let i = start + name[0].length;
  add('tag', name[0]);
  while (i < line.length) {
    const char = line[i];
    if (/\s/.test(char)) { add('', char); i++; continue; }
    if (char === '>') { add('punctuation', char); return i + 1; }
    if (char === '/' || char === '=') { add(char === '=' ? 'operator' : 'punctuation', char); i++; continue; }
    if (char === '"' || char === "'") {
      let end = i + 1;
      while (end < line.length) {
        if (line[end] === '\\') { end += 2; continue; }
        if (line[end] === char) { end++; break; }
        end++;
      }
      add('string', line.slice(i, Math.min(end, line.length)));
      i = Math.min(end, line.length);
      continue;
    }
    attributePattern.lastIndex = i;
    const attribute = attributePattern.exec(line);
    if (attribute) { add('property', attribute[0]); i += attribute[0].length; continue; }
    add('', char); i++;
  }
  return i;
}
function highlightCodeLine(line, language, state) {
  const lang = languageAliases[language] || language;
  const keywords = syntaxKeywords[lang] || noKeywords;
  const commentHash = ['py','sh','yaml','ruby','php'].includes(lang);
  const output = [];
  let i = 0;
  const add = (kind, value) => output.push(kind
    ? '<span class="ui-code-block__token ui-code-block__token--' + kind + '">' + escapeCodeHTML(value) + '</span>'
    : escapeCodeHTML(value));
  while (i < line.length) {
    if (state.htmlComment) {
      const end = line.indexOf('-->', i);
      if (end < 0) { add('comment', line.slice(i)); break; }
      add('comment', line.slice(i, end + 3)); i = end + 3; state.htmlComment = false; continue;
    }
    if (state.blockComment) {
      const end = line.indexOf('*/', i);
      if (end < 0) { add('comment', line.slice(i)); break; }
      add('comment', line.slice(i, end + 2)); i = end + 2; state.blockComment = false; continue;
    }
    if (state.multilineString) {
      const delimiter = state.multilineString;
      const end = line.indexOf(delimiter, i);
      if (end < 0) { add('string', line.slice(i)); break; }
      add('string', line.slice(i, end + delimiter.length));
      i = end + delimiter.length; state.multilineString = ''; continue;
    }
    if (line.startsWith('/*', i)) {
      const end = line.indexOf('*/', i + 2);
      if (end < 0) { add('comment', line.slice(i)); state.blockComment = true; break; }
      add('comment', line.slice(i, end + 2)); i = end + 2; continue;
    }
    if ((line.startsWith('//', i) && !['css','html','json'].includes(lang)) || (commentHash && line[i] === '#')) {
      add('comment', line.slice(i)); break;
    }
    if (lang === 'html' && line.startsWith('<!--', i)) {
      const end = line.indexOf('-->', i + 4);
      if (end < 0) { add('comment', line.slice(i)); state.htmlComment = true; break; }
      add('comment', line.slice(i, end + 3)); i = end + 3; continue;
    }
    if (lang === 'html' && line[i] === '<') {
      const next = highlightHtmlTag(line, i, add);
      if (next > i) { i = next; continue; }
    }
    const char = line[i];
    if (lang === 'py' && (line.startsWith('"""', i) || line.startsWith("'''", i))) {
      const delimiter = line.slice(i, i + 3);
      const end = line.indexOf(delimiter, i + 3);
      if (end < 0) { add('string', line.slice(i)); state.multilineString = delimiter; break; }
      add('string', line.slice(i, end + 3)); i = end + 3; continue;
    }
    if (char === '"' || char === "'" || (char === String.fromCharCode(96) && ['js','ts'].includes(lang))) {
      let end = i + 1;
      while (end < line.length) {
        if (line[end] === '\\') { end += 2; continue; }
        if (line[end] === char) { end++; break; }
        end++;
      }
      const value = line.slice(i, Math.min(end, line.length));
      const restIndex = skipWhitespace(line, Math.min(end, line.length));
      add(lang === 'json' && line[restIndex] === ':' ? 'property' : 'string', value);
      i = Math.min(end, line.length); continue;
    }
    numberPattern.lastIndex = i;
    const number = numberPattern.exec(line);
    if (number && (i === 0 || !/[\w$]/.test(line[i - 1]))) { add('number', number[0]); i += number[0].length; continue; }
    wordPattern.lastIndex = i;
    const word = wordPattern.exec(line);
    if (word) {
      const value = word[0], restIndex = skipWhitespace(line, i + value.length);
      let kind = '';
      if (keywords.has(value)) kind = 'keyword';
      else if (literalWords.has(value)) kind = 'literal';
      else if (lang === 'css' && line[restIndex] === ':') kind = 'property';
      else if (line[restIndex] === '(') kind = 'function';
      add(kind, value); i += value.length; continue;
    }
    operatorPattern.lastIndex = i;
    const operator = operatorPattern.exec(line);
    if (operator) { add('operator', operator[0]); i += operator[0].length; continue; }
    if ('{}[]().,:;'.includes(char)) add('punctuation', char);
    else add('', char);
    i++;
  }
  return output.join('');
}
function highlightCode(value, language, lineNumbers) {
  const source = String(value);
  const lines = source.split('\n');
  if (source.length > MAX_HIGHLIGHT_CHARS || lines.length > MAX_HIGHLIGHT_LINES || lines.some((line) => line.length > MAX_HIGHLIGHT_LINE_LENGTH)) {
    return escapeCodeHTML(source);
  }
  const state = { blockComment: false, htmlComment: false, multilineString: '' };
  return lines.map((line, index) => {
    const highlighted = highlightCodeLine(line, language, state);
    return lineNumbers
      ? '<span class="ui-code-block__line"><span class="ui-code-block__number" aria-hidden="true">' + (index + 1) + '</span><span class="ui-code-block__text">' + highlighted + '</span></span>'
      : highlighted;
  }).join('\n');
}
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
    this.dataset.language = (this.language || 'text').toLowerCase();
    this.code.innerHTML = highlightCode(this.value, this.dataset.language, this.lineNumbers);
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

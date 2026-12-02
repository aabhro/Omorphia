import { bindFormReset, createValidityProxy, syncValidityProxy, define, h, emit, uid } from '../core/index.js';
import { pad, isoDate, parseDate, dateLabel, yearMonth, weekStartOf, shiftMonth, isDateWithinBounds, clampDateToBounds } from '../core/date.js';
import { parseTime, defaultTime, parseTypedTime as parseTimeText, normalizeTimeStep } from '../core/time.js';

const safeDateFormatter = (locale, options) => {
  try { return new Intl.DateTimeFormat(locale || undefined, options); }
  catch { return new Intl.DateTimeFormat(undefined, options); }
};
const safeDateLabel = (date, locale) => {
  try { return dateLabel(date, locale); }
  catch { return date.toDateString(); }
};

export class UIDatePicker extends HTMLElement {
  static observedAttributes = ['value', 'min', 'max', 'disabled', 'required', 'placeholder', 'locale', 'week-start', 'placement', 'name', 'label'];
  connectedCallback() {
    if (this.popoverElement) { this.attachFormReset(); this.sync(); return; }
    const initialValue = parseDate(this.getAttribute('value'));
    this._value = isDateWithinBounds(initialValue, this.getAttribute('min'), this.getAttribute('max')) ? isoDate(initialValue) : '';
    const initial = parseDate(this._value) || new Date();
    this._activeDate = this._value || (isDateWithinBounds(initial, this.getAttribute('min'), this.getAttribute('max')) ? isoDate(initial) : '');
    this.view = new Date(initial.getFullYear(), initial.getMonth(), 1);
    this.trigger = h('button', { class: 'ui-date-trigger', type: 'button', slot: 'trigger', 'aria-haspopup': 'dialog', 'aria-label': this.getAttribute('label') || 'Choose date' });
    this.valueLabel = h('span', { class: 'ui-date-value' });
    this.trigger.append(h('ui-icon', { name: 'calendar' }), this.valueLabel, h('ui-icon', { name: 'chevron-down', class: 'ui-date-chevron' }));
    this.popoverElement = h('ui-popover', { placement: this.getAttribute('placement') || 'bottom-start' }, this.trigger);
    this.calendar = h('div', { class: 'ui-calendar', role: 'dialog', 'aria-label': 'Choose a date' });
    this.header = h('div', { class: 'ui-calendar-head' });
    this.prev = h('button', { class: 'ui-calendar-nav', type: 'button', 'aria-label': 'Previous month' }, h('ui-icon', { name: 'chevron-left' }));
    this.monthLabel = h('strong', { class: 'ui-calendar-month' });
    this.next = h('button', { class: 'ui-calendar-nav', type: 'button', 'aria-label': 'Next month' }, h('ui-icon', { name: 'chevron-right' }));
    this.header.append(this.prev, this.monthLabel, this.next);
    this.weekdays = h('div', { class: 'ui-calendar-weekdays', role: 'row' });
    this.days = h('div', { class: 'ui-calendar-days', role: 'grid', 'aria-label': 'Calendar days', 'aria-roledescription': 'calendar' });
    this.footer = h('div', { class: 'ui-calendar-footer' });
    this.clearButton = h('button', { class: 'ui-calendar-text-action', type: 'button', text: 'Clear' });
    this.todayButton = h('button', { class: 'ui-calendar-text-action', type: 'button', text: 'Today' });
    this.footer.append(this.clearButton, this.todayButton);
    this.calendar.append(this.header, this.weekdays, this.days, this.footer);
    this.prev.addEventListener('click', () => this.changeMonth(-1));
    this.next.addEventListener('click', () => this.changeMonth(1));
    this.days.addEventListener('click', (event) => {
      const button = event.target.closest('[data-date]');
      if (button && !button.disabled) this.select(button.dataset.date);
    });
    this.days.addEventListener('keydown', (event) => this.onDayKey(event));
    this.clearButton.addEventListener('click', () => this.select(''));
    this.todayButton.addEventListener('click', () => this.select(isoDate(new Date())));
    this.popoverElement.addEventListener('ui-open', () => this.focusCurrentDay());
    this.popoverElement.append(this.calendar);
    this.hiddenValue = h('input', { type: 'hidden', id: uid('ui-date-value'), name: this.getAttribute('name') || '', value: this._value });
    this.hiddenValue.hidden = true;
    this._defaultValue = this._value;
    this.validityProxy = createValidityProxy(this, this.getAttribute('label') || 'Choose date');
    this.replaceChildren(this.popoverElement, this.hiddenValue, this.validityProxy);
    this.sync();
    this.attachFormReset();
  }
  attachFormReset() {
    this._formResetCleanup?.();
    this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
  }
  formResetCallback() {
    this._value = this._defaultValue;
    this._activeDate = this._defaultValue;
    const initial = parseDate(this._defaultValue) || new Date();
    this.view = new Date(initial.getFullYear(), initial.getMonth(), 1);
    this.setAttribute('value', this._defaultValue);
    this.sync();
    emit(this, 'ui-reset', { value: this.value });
  }
  disconnectedCallback() { this._formResetCleanup?.(); this._formResetCleanup = null; }
  attributeChangedCallback(name, _oldValue, newValue) {
    if (!this.popoverElement) return;
    if (name === 'value') {
      const date = parseDate(newValue);
      this._value = isDateWithinBounds(date, this.getAttribute('min'), this.getAttribute('max')) ? isoDate(date) : '';
      this._activeDate = this._value;
      if (date && this._value) this.view = new Date(date.getFullYear(), date.getMonth(), 1);
    } else if (name === 'min' || name === 'max') {
      const min = parseDate(this.getAttribute('min')), max = parseDate(this.getAttribute('max'));
      if (this._boundsValid && min && max && min > max) this.view = new Date(min.getFullYear(), min.getMonth(), 1);
      else if (this._boundsValid) {
        if (min && yearMonth(this.view) < yearMonth(min)) this.view = new Date(min.getFullYear(), min.getMonth(), 1);
        if (max && yearMonth(this.view) > yearMonth(max)) this.view = new Date(max.getFullYear(), max.getMonth(), 1);
      }
      const current = parseDate(this._value);
      if (!this._boundsValid || (current && !isDateWithinBounds(current, this.getAttribute('min'), this.getAttribute('max')))) {
        this._value = '';
        this._activeDate = '';
        if (this.getAttribute('value')) this.setAttribute('value', '');
      }
    }
    this.sync();
  }
  get value() { return this._value || ''; }
  set value(value) {
    const parsed = parseDate(String(value || ''));
    const valid = this._boundsValid && isDateWithinBounds(parsed, this.getAttribute('min'), this.getAttribute('max')) ? parsed : null;
    this._value = valid ? isoDate(valid) : '';
    this._activeDate = this._value;
    if (valid) this.view = new Date(valid.getFullYear(), valid.getMonth(), 1);
    this.setAttribute('value', this._value);
    if (this.calendar) this.sync();
  }
  get date() { return parseDate(this.value); }
  focus(options) { this.trigger?.focus(options); }
  get open() { return !!this.popoverElement?.open; }
  show() { this.popoverElement?.show(); }
  hide() { this.popoverElement?.hide(); }
  toggle() { this.popoverElement?.toggle(); }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(value) { this.toggleAttribute('disabled', !!value); }
  get required() { return this.hasAttribute('required'); }
  set required(value) { this.toggleAttribute('required', !!value); }
  get _boundsValid() {
    const minRaw = this.getAttribute('min'), maxRaw = this.getAttribute('max');
    const min = parseDate(minRaw), max = parseDate(maxRaw);
    return (!minRaw || !!min) && (!maxRaw || !!max) && (!min || !max || min <= max);
  }
  checkValidity() {
    if (this.disabled || this.validityProxy?.matches(':disabled')) return true;
    return this._boundsValid && (!this.required || !!this.value) &&
      (!this.value || isDateWithinBounds(this.date, this.getAttribute('min'), this.getAttribute('max')));
  }
  reportValidity() {
    if (this.checkValidity()) return true;
    this.trigger?.setAttribute('aria-invalid', 'true');
    this.trigger?.focus();
    emit(this, 'ui-invalid', { value: this.value, reason: 'value-missing' });
    return false;
  }
  isDisabled(date) {
    const iso = isoDate(date);
    const minRaw = this.getAttribute('min'), maxRaw = this.getAttribute('max');
    const min = parseDate(minRaw), max = parseDate(maxRaw);
    if (!this._boundsValid) return true;
    return this.disabled || !isDateWithinBounds(date, min ? isoDate(min) : '', max ? isoDate(max) : '');
  }
  sync() {
    this.trigger.disabled = this.disabled;
    this.trigger.setAttribute('aria-disabled', String(this.disabled));
    this.trigger.setAttribute('aria-required', String(this.required));
    this.trigger.setAttribute('aria-invalid', String(!this.checkValidity()));
    this.valueLabel.textContent = this.date ? safeDateLabel(this.date, this.getAttribute('locale')) : (this.getAttribute('placeholder') || 'Choose date');
    this.trigger.classList.toggle('is-placeholder', !this.value);
    this.trigger.setAttribute('aria-expanded', String(this.popoverElement.open));
    const min = parseDate(this.getAttribute('min')), max = parseDate(this.getAttribute('max'));
    const monthValue = yearMonth(this.view);
    this.prev.disabled = this.disabled || !this._boundsValid || !!(min && monthValue <= yearMonth(min));
    this.next.disabled = this.disabled || !this._boundsValid || !!(max && monthValue >= yearMonth(max));
    this.clearButton.disabled = this.disabled || !this.value;
    this.todayButton.disabled = this.disabled || this.isDisabled(new Date());
    this.hiddenValue.name = this.disabled || !this.checkValidity() ? '' : (this.getAttribute('name') || '');
    this.hiddenValue.value = this.value;
    syncValidityProxy(this.validityProxy, { disabled: this.disabled, required: this.required, value: !!this.value, valid: this.checkValidity(), message: 'Choose a valid date.' });
    this.renderCalendar();
  }
  renderCalendar() {
    const year = this.view.getFullYear(), month = this.view.getMonth();
    this.monthLabel.textContent = safeDateFormatter(this.getAttribute('locale'), { month: 'long', year: 'numeric' }).format(this.view);
    const weekStart = weekStartOf(this.getAttribute('week-start'));
    const base = new Date(year, month, 1);
    const offset = (base.getDay() - weekStart + 7) % 7;
    const start = new Date(year, month, 1 - offset);
    const formatter = safeDateFormatter(this.getAttribute('locale'), { weekday: 'short' });
    this.weekdays.replaceChildren(...Array.from({ length: 7 }, (_, i) => {
      const day = new Date(2024, 0, 7 + ((weekStart + i) % 7));
      return h('span', { role: 'columnheader', text: formatter.format(day) });
    }));
    const dates = Array.from({ length: 42 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
    const enabledDates = dates.filter((date) => !this.isDisabled(date));
    const active = enabledDates.find((date) => isoDate(date) === this._activeDate) || enabledDates.find((date) => isoDate(date) === this.value) || enabledDates.find((date) => isoDate(date) === isoDate(new Date())) || enabledDates[0];
    this._activeDate = active ? isoDate(active) : '';
    const items = dates.map((date) => {
      const iso = isoDate(date), outside = date.getMonth() !== month, selected = iso === this.value;
      const button = h('button', {
        class: 'ui-calendar-day' + (outside ? ' is-outside' : '') + (selected ? ' is-selected' : ''),
        type: 'button', 'data-date': iso,
        'aria-label': safeDateLabel(date, this.getAttribute('locale')),
        'aria-current': iso === isoDate(new Date()) ? 'date' : null,
        disabled: this.isDisabled(date),
        tabindex: iso === this._activeDate ? '0' : '-1'
      }, String(date.getDate()));
      return h('div', { role: 'gridcell', 'aria-selected': String(selected) }, button);
    });
    const weeks = Array.from({ length: 6 }, (_, index) =>
      h('div', { class: 'ui-calendar-week', role: 'row' }, ...items.slice(index * 7, index * 7 + 7))
    );
    this.days.replaceChildren(...weeks);
  }
  changeMonth(amount) {
    if (this.disabled) return;
    const target = new Date(this.view.getFullYear(), this.view.getMonth() + amount, 1);
    const min = parseDate(this.getAttribute('min')), max = parseDate(this.getAttribute('max'));
    if (!this._boundsValid) return;
    if (min && max && min > max) return;
    if (min && yearMonth(target) < yearMonth(min)) return;
    if (max && yearMonth(target) > yearMonth(max)) return;
    this.view = target;
    this.renderCalendar();
    this.syncNavigation();
  }
  syncNavigation() {
    if (!this.prev || !this.next) return;
    const min = parseDate(this.getAttribute('min')), max = parseDate(this.getAttribute('max'));
    const month = yearMonth(this.view), invalidRange = !this._boundsValid || !!(min && max && min > max);
    this.prev.disabled = this.disabled || invalidRange || !!(min && month <= yearMonth(min));
    this.next.disabled = this.disabled || invalidRange || !!(max && month >= yearMonth(max));
  }
  focusCurrentDay() {
    const target = this.days.querySelector('[data-date="' + this._activeDate + '"]:not(:disabled)') || this.days.querySelector('button:not(:disabled)');
    target?.focus({ preventScroll: true });
  }
  onDayKey(event) {
    const current = parseDate(event.target.dataset.date);
    if (!current || this.disabled) return;
    let next = null;
    if (event.key === 'ArrowLeft') next = new Date(current.getFullYear(), current.getMonth(), current.getDate() - 1);
    else if (event.key === 'ArrowRight') next = new Date(current.getFullYear(), current.getMonth(), current.getDate() + 1);
    else if (event.key === 'ArrowUp') next = new Date(current.getFullYear(), current.getMonth(), current.getDate() - 7);
    else if (event.key === 'ArrowDown') next = new Date(current.getFullYear(), current.getMonth(), current.getDate() + 7);
    else if (event.key === 'Home') next = new Date(current.getFullYear(), current.getMonth(), current.getDate() - ((current.getDay() - weekStartOf(this.getAttribute('week-start')) + 7) % 7));
    else if (event.key === 'End') next = new Date(current.getFullYear(), current.getMonth(), current.getDate() + (6 - ((current.getDay() - weekStartOf(this.getAttribute('week-start')) + 7) % 7)));
    else if (event.key === 'PageUp') next = shiftMonth(current, event.shiftKey ? -12 : -1);
    else if (event.key === 'PageDown') next = shiftMonth(current, event.shiftKey ? 12 : 1);
    else if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); this.select(event.target.dataset.date); return; }
    else return;
    event.preventDefault();
    next = clampDateToBounds(next, this.getAttribute('min'), this.getAttribute('max'));
    if (!next || this.isDisabled(next)) return;
    this._activeDate = isoDate(next);
    if (next.getMonth() !== this.view.getMonth() || next.getFullYear() !== this.view.getFullYear()) this.view = new Date(next.getFullYear(), next.getMonth(), 1);
    this.renderCalendar();
    this.syncNavigation();
    this.days.querySelector('[data-date="' + isoDate(next) + '"]:not(:disabled)')?.focus({ preventScroll: true });
  }
  select(value) {
    if (this.disabled) return;
    const date = parseDate(value);
    if (date && this.isDisabled(date)) return;
    this._value = date ? isoDate(date) : '';
    this._activeDate = this._value;
    this.setAttribute('value', this._value);
    if (date) this.view = new Date(date.getFullYear(), date.getMonth(), 1);
    this.sync();
    emit(this, 'ui-input', { value: this.value, date: this.date });
    emit(this, 'ui-change', { value: this.value, date: this.date });
    if (date || !value) { this.popoverElement.hide(); this.trigger.focus(); }
  }
}
define('ui-date-picker', UIDatePicker);

export class UITimePicker extends HTMLElement {
  static observedAttributes = ['value', 'disabled', 'required', 'placeholder', 'format', 'step', 'placement', 'label', 'name'];
  connectedCallback() {
    if (this.popoverElement) { this.attachFormReset(); this.sync(); return; }
    this._time = parseTime(this.getAttribute('value')) || defaultTime();
    this._hasValue = !!parseTime(this.getAttribute('value'));
    this._invalidValue = !!this.getAttribute('value') && !parseTime(this.getAttribute('value'));
    this._typedDraft = null;
    this._dialPart = 'hour';
    this._dialDragCleanup = null;
    this._dialPointerId = null;
    this._skipDialClick = false;

    this.input = h('input', {
      class: 'ui-time-input',
      id: uid('ui-time-input'),
      type: 'text',
      inputmode: 'text',
      autocomplete: 'off',
      spellcheck: 'false',
      'aria-label': this.getAttribute('label') || 'Time',
      placeholder: this.getAttribute('placeholder') || (this.is12Hour ? 'h:mm AM' : 'HH:mm')
    });
    this.trigger = h('button', {
      class: 'ui-time-trigger',
      type: 'button',
      'aria-haspopup': 'dialog',
      'aria-label': 'Open time options'
    }, h('ui-icon', { name: 'clock' }));
    this.field = h('div', { class: 'ui-time-field', slot: 'trigger' }, this.input, this.trigger);
    this.popoverElement = h('ui-popover', { placement: this.getAttribute('placement') || 'bottom-start' }, this.field);

    this.panel = h('div', { class: 'ui-time-panel', role: 'dialog', 'aria-label': 'Choose time' });
    this.display = h('div', { class: 'ui-time-display', role: 'group', 'aria-label': 'Selected time' });
    this.hourButton = h('button', {
      class: 'ui-time-part',
      type: 'button',
      'aria-label': 'Select hours',
      'aria-pressed': 'true'
    });
    this.separator = h('span', { class: 'ui-time-separator', text: ':' });
    this.minuteButton = h('button', {
      class: 'ui-time-part',
      type: 'button',
      'aria-label': 'Select minutes',
      'aria-pressed': 'false'
    });
    this.period = h('button', {
      class: 'ui-time-period',
      type: 'button',
      'aria-label': 'Toggle AM or PM',
      hidden: true
    });
    this.display.append(this.hourButton, this.separator, this.minuteButton, this.period);
    this.dial = h('div', {
      class: 'ui-time-dial',
      role: 'slider',
      tabindex: '0',
      'aria-label': 'Hours',
      'aria-roledescription': 'analog clock face',
      'aria-valuemin': '0',
      'aria-valuemax': '23',
      'aria-valuenow': String(this._time.hour)
    });
    this.hand = h('span', { class: 'ui-time-dial-hand', 'aria-hidden': 'true' });
    this.center = h('span', { class: 'ui-time-dial-center', 'aria-hidden': 'true' });
    this.numbers = h('div', { class: 'ui-time-dial-numbers', 'aria-hidden': 'true' });
    this.dial.append(this.hand, this.center, this.numbers);
    this.panel.append(this.display, this.dial);
    this.popoverElement.append(this.panel);

    this.hourButton.addEventListener('click', () => this.setDialPart('hour'));
    this.minuteButton.addEventListener('click', () => this.setDialPart('minute'));
    this.period.addEventListener('click', () => {
      if (this.disabled) return;
      this._time.hour = (this._time.hour + 12) % 24;
      this.commit('hour');
    });
    this.dial.addEventListener('pointerdown', (event) => this.beginDialPointer(event));
    this.dial.addEventListener('click', (event) => this.onDialClick(event));
    this.dial.addEventListener('keydown', (event) => this.onDialKey(event));

    this.input.addEventListener('click', (event) => {
      event.stopPropagation();
      this.popoverElement.show();
    });
    this.input.addEventListener('input', () => this.handleTypedInput());
    this.input.addEventListener('change', () => this.commitTypedInput());
    this.input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        this.commitTypedInput();
        this.popoverElement.hide();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        this.popoverElement.show();
        this.focusDial();
      }
    });
    this.popoverElement.addEventListener('ui-open', () => {
      if (this.ownerDocument.activeElement !== this.input) this.focusDial();
    });

    this.hiddenValue = h('input', {
      type: 'hidden',
      id: uid('ui-time-value'),
      name: this.getAttribute('name') || '',
      value: this.value
    });
    this.hiddenValue.hidden = true;
    this._defaultValue = this.getAttribute('value') || '';
    this.validityProxy = createValidityProxy(this, this.getAttribute('label') || 'Choose time');
    this.replaceChildren(this.popoverElement, this.hiddenValue, this.validityProxy);
    this.sync();
    this.attachFormReset();
  }
  attachFormReset() {
    this._formResetCleanup?.();
    this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
  }
  formResetCallback() {
    this._typedDraft = null;
    const parsed = parseTime(this._defaultValue);
    this._invalidValue = !!this._defaultValue && !parsed;
    this._hasValue = !!parsed;
    this._time = parsed || defaultTime();
    this.setAttribute('value', this._defaultValue);
    this.sync();
    emit(this, 'ui-reset', { value: this.value });
  }
  disconnectedCallback() {
    this._formResetCleanup?.();
    this._formResetCleanup = null;
    if (this._dialDragCancel) this._dialDragCancel({ pointerId: this._dialPointerId });
    else this._dialDragCleanup?.();
  }
  attributeChangedCallback(name, _oldValue, newValue) {
    if (!this.popoverElement) return;
    if (name === 'value') {
      this._typedDraft = null;
      const parsed = parseTime(newValue);
      this._invalidValue = !!newValue && !parsed;
      this._hasValue = !!parsed;
      if (parsed) this._time = parsed;
      else if (!this._invalidValue) this._time = defaultTime();
    }
    this.sync();
  }
  get value() {
    if (this._invalidValue || !this._hasValue) return '';
    const time = this._time || defaultTime();
    return pad(time.hour) + ':' + pad(time.minute);
  }
  set value(value) {
    const raw = String(value ?? '');
    const parsed = parseTime(raw);
    this._typedDraft = null;
    this._invalidValue = raw.trim() !== '' && !parsed;
    this._hasValue = !!parsed;
    this._time = parsed || defaultTime();
    this.setAttribute('value', this._invalidValue ? raw : this.value);
    if (this.popoverElement) this.sync();
  }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(value) { this.toggleAttribute('disabled', !!value); }
  get required() { return this.hasAttribute('required'); }
  set required(value) { this.toggleAttribute('required', !!value); }
  focus(options) { this.input?.focus(options); }
  get open() { return !!this.popoverElement?.open; }
  show() { this.popoverElement?.show(); }
  hide() { this.popoverElement?.hide(); }
  toggle() { this.popoverElement?.toggle(); }
  get is12Hour() { return this.getAttribute('format') === '12h'; }
  sync() {
    const hour = this._time.hour;
    const displayHour = this.is12Hour ? ((hour + 11) % 12) + 1 : hour;
    this.input.placeholder = this.getAttribute('placeholder') || (this.is12Hour ? 'h:mm AM' : 'HH:mm');
    this.input.setAttribute('aria-label', this.getAttribute('label') || 'Time');
    this.input.disabled = this.disabled;
    this.input.setAttribute('aria-invalid', String(!!this._invalidValue));
    this.input.value = this._invalidValue
      ? (this._typedDraft ?? this.getAttribute('value') ?? '')
      : (this.is12Hour ? String(displayHour) : pad(displayHour)) + ':' + pad(this._time.minute) + (this.is12Hour ? (hour < 12 ? ' AM' : ' PM') : '');

    this.trigger.disabled = this.disabled;
    this.trigger.setAttribute('aria-disabled', String(this.disabled));
    this.trigger.setAttribute('aria-expanded', String(this.popoverElement.open));
    this.hourButton.textContent = this.is12Hour ? String(displayHour) : pad(displayHour);
    this.minuteButton.textContent = pad(this._time.minute);
    this.hourButton.disabled = this.disabled;
    this.minuteButton.disabled = this.disabled;
    this.hourButton.setAttribute('aria-pressed', String(this._dialPart === 'hour'));
    this.minuteButton.setAttribute('aria-pressed', String(this._dialPart === 'minute'));
    this.period.hidden = !this.is12Hour;
    this.period.disabled = this.disabled;
    this.period.textContent = hour < 12 ? 'AM' : 'PM';
    this.hiddenValue.name = this.disabled || this._invalidValue || !this._hasValue ? '' : (this.getAttribute('name') || '');
    this.hiddenValue.value = this._hasValue ? this.value : '';
    syncValidityProxy(this.validityProxy, { disabled: this.disabled, required: this.required, value: this._hasValue, valid: this.checkValidity(), message: 'Enter a valid time.' });
    this.renderDial();
  }
  renderDial() {
    if (!this.dial) return;
    const part = this._dialPart;
    const hour = this._time.hour;
    const hour12 = ((hour + 11) % 12) + 1;
    const minute = this._time.minute;
    const size = this.dial.clientWidth || 232;
    const center = size / 2;
    const outerRadius = center - 25;
    const innerRadius = outerRadius * .62;
    this.dial.setAttribute('aria-label', part === 'hour' ? 'Hours' : 'Minutes');
    this.dial.setAttribute('aria-disabled', String(this.disabled));
    this.dial.tabIndex = this.disabled ? -1 : 0;
    this.dial.setAttribute('aria-valuemin', part === 'hour' ? (this.is12Hour ? '1' : '0') : '0');
    this.dial.setAttribute('aria-valuemax', part === 'hour' ? (this.is12Hour ? '12' : '23') : '59');
    this.dial.setAttribute('aria-valuenow', String(part === 'hour' ? (this.is12Hour ? hour12 : hour) : minute));
    this.dial.setAttribute('aria-valuetext', part === 'hour'
      ? (this.is12Hour ? String(hour12) + (hour < 12 ? ' AM' : ' PM') : pad(hour))
      : pad(minute) + ' minutes');
    this.dial.classList.toggle('is-24-hour', !this.is12Hour);
    this.dial.classList.toggle('is-minute', part === 'minute');

    const labels = [];
    const addLabel = (text, radius, angle, ring, selected) => {
      const label = h('span', {
        class: 'ui-time-dial-label ui-time-dial-label--' + ring + (selected ? ' is-selected' : ''),
        text
      });
      label.style.left = (center + Math.sin(angle) * radius) + 'px';
      label.style.top = (center - Math.cos(angle) * radius) + 'px';
      labels.push(label);
    };

    let handAngle = 0;
    let handRadius = outerRadius;
    if (part === 'hour') {
      const hourIndex = hour % 12;
      handAngle = hourIndex * Math.PI / 6;
      const inner = !this.is12Hour && (hour === 0 || hour > 12);
      handRadius = inner ? innerRadius : outerRadius;
      for (let index = 0; index < 12; index++) {
        const angle = index * Math.PI / 6;
        const outerHour = index === 0 ? 12 : index;
        const outerSelected = !inner && hour12 === outerHour;
        addLabel(this.is12Hour ? String(outerHour) : pad(outerHour), outerRadius, angle, 'outer', outerSelected);
        if (!this.is12Hour) {
          const innerHour = index === 0 ? 0 : index + 12;
          const innerSelected = inner && hour === innerHour;
          addLabel(pad(innerHour), innerRadius, angle, 'inner', innerSelected);
        }
      }
    } else {
      handAngle = minute * Math.PI / 30;
      for (let value = 0; value < 60; value += 5) {
        const angle = value * Math.PI / 30;
        addLabel(pad(value), outerRadius, angle, 'minute', value === minute);
      }
    }
    this.numbers.replaceChildren(...labels);
    this.hand.style.height = handRadius + 'px';
    this.hand.style.transform = 'translate(-50%, -100%) rotate(' + (handAngle * 180 / Math.PI) + 'deg)';
  }
  setDialPart(part) {
    if (this.disabled || (part !== 'hour' && part !== 'minute')) return;
    this._dialPart = part;
    this.sync();
    this.focusDial();
  }
  focusDial() {
    if (!this.disabled) this.dial?.focus({ preventScroll: true });
  }
  pickDialAt(clientX, clientY, part = this._dialPart) {
    if (this.disabled || !Number.isFinite(clientX) || !Number.isFinite(clientY)) return false;
    const rect = this.dial.getBoundingClientRect();
    const size = rect.width || 232;
    const center = size / 2;
    const dx = clientX - rect.left - center;
    const dy = clientY - rect.top - center;
    const radius = Math.hypot(dx, dy);
    const angle = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360;
    if (part === 'hour') {
      const index = Math.round(angle / 30) % 12;
      if (this.is12Hour) {
        const selected = index === 0 ? 12 : index;
        this._time.hour = (selected % 12) + (this._time.hour >= 12 ? 12 : 0);
      } else {
        const inner = radius < size * .32;
        this._time.hour = inner ? (index === 0 ? 0 : index + 12) : (index === 0 ? 12 : index);
      }
    } else {
      const step = normalizeTimeStep(this.getAttribute('step'));
      const rawMinute = Math.round(angle / 6) % 60;
      const snapped = Math.round(rawMinute / step) * step;
      this._time.minute = snapped >= 60 ? 0 : snapped;
    }
    this._invalidValue = false;
    this._typedDraft = null;
    this.sync();
    return true;
  }
  beginDialPointer(event) {
    if (this.disabled || (event.button !== undefined && event.button !== 0) || this._dialDragCleanup) return;
    event.preventDefault();
    const part = this._dialPart;
    this._dialDragPart = part;
    this._dialStartTime = { hour: this._time.hour, minute: this._time.minute };
    this._dialStartInvalid = this._invalidValue;
    this._dialStartDraft = this._typedDraft;
    this._dialPointerId = Number.isFinite(event.pointerId) ? event.pointerId : null;
    this._skipDialClick = true;
    this.pickDialAt(event.clientX, event.clientY, part);
    const doc = this.ownerDocument;
    const matchesPointer = (moveEvent) => this._dialPointerId === null || moveEvent.pointerId === this._dialPointerId;
    const move = (moveEvent) => {
      if (!matchesPointer(moveEvent)) return;
      moveEvent.preventDefault();
      this.pickDialAt(moveEvent.clientX, moveEvent.clientY, part);
    };
    const finish = (upEvent) => {
      if (!matchesPointer(upEvent)) return;
      this.pickDialAt(upEvent.clientX, upEvent.clientY, part);
      cleanup();
      this.finishDialSelection(part);
      setTimeout(() => { this._skipDialClick = false; }, 0);
    };
    const cancel = (cancelEvent) => {
      if (!matchesPointer(cancelEvent)) return;
      const startTime = this._dialStartTime;
      const startInvalid = this._dialStartInvalid;
      const startDraft = this._dialStartDraft;
      cleanup();
      this._time = startTime || this._time;
      this._invalidValue = !!startInvalid;
      this._typedDraft = startDraft ?? null;
      this.sync();
      this._skipDialClick = false;
    };
    const cleanup = () => {
      doc.removeEventListener('pointermove', move);
      doc.removeEventListener('pointerup', finish);
      doc.removeEventListener('pointercancel', cancel);
      this._dialDragCleanup = null;
      this._dialPointerId = null;
      this._dialDragPart = null;
      this._dialStartTime = null;
      this._dialStartInvalid = null;
      this._dialStartDraft = null;
      this._dialDragCancel = null;
    };
    this._dialDragCancel = cancel;
    this._dialDragCleanup = cleanup;
    doc.addEventListener('pointermove', move);
    doc.addEventListener('pointerup', finish);
    doc.addEventListener('pointercancel', cancel);
  }
  onDialClick(event) {
    if (this._skipDialClick) {
      this._skipDialClick = false;
      return;
    }
    if (this.pickDialAt(event.clientX, event.clientY, this._dialPart)) {
      this.finishDialSelection(this._dialPart);
    }
  }
  finishDialSelection(part) {
    if (part === 'hour') {
      this._dialPart = 'minute';
      this.sync();
      this.focusDial();
    } else {
      this.commit('minute');
    }
  }
  onDialKey(event) {
    if (this.disabled) return;
    const part = this._dialPart;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.finishDialSelection(part);
      return;
    }
    const step = part === 'hour' ? 1 : normalizeTimeStep(this.getAttribute('step'));
    let next;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = step;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = -step;
    else if (event.key === 'PageUp') next = step * 5;
    else if (event.key === 'PageDown') next = -step * 5;
    else if (event.key === 'Home') {
      if (part === 'hour') this._time.hour = 0;
      else this._time.minute = 0;
      this._invalidValue = false;
      this.sync();
      this.focusDial();
      event.preventDefault();
      return;
    } else if (event.key === 'End') {
      if (part === 'hour') this._time.hour = 23;
      else this._time.minute = 60 - normalizeTimeStep(this.getAttribute('step'));
      this._invalidValue = false;
      this.sync();
      this.focusDial();
      event.preventDefault();
      return;
    } else return;
    event.preventDefault();
    if (part === 'hour') this._time.hour = (this._time.hour + next + 24) % 24;
    else this._time.minute = ((this._time.minute + next) % 60 + 60) % 60;
    this._invalidValue = false;
    this.sync();
    this.focusDial();
  }
  parseTypedTime(raw) { return parseTimeText(raw); }
  handleTypedInput() {
    this._typedDraft = this.input.value;
    const parsed = this.parseTypedTime(this._typedDraft);
    this.input.setAttribute('aria-invalid', String(!parsed));
    if (!parsed) {
      this._invalidValue = true;
      this.hiddenValue.value = '';
      this.hiddenValue.name = '';
      return;
    }
    this._invalidValue = false;
    this._hasValue = true;
    this._time = parsed;
    this.hiddenValue.name = this.disabled ? '' : (this.getAttribute('name') || '');
    this.hiddenValue.value = this.value;
    this.renderDial();
    emit(this, 'ui-input', { value: this.value });
  }
  get required() { return this.hasAttribute('required'); }
  set required(value) { this.toggleAttribute('required', !!value); }
  checkValidity() {
    return this.disabled || this.validityProxy?.matches(':disabled') || (!this._invalidValue && (!this.required || this._hasValue));
  }
  reportValidity() {
    if (this.checkValidity()) return true;
    this.input?.setAttribute('aria-invalid', 'true');
    this.input?.focus();
    emit(this, 'ui-invalid', { value: this.input?.value || '', reason: 'bad-input' });
    return false;
  }
  commitTypedInput() {
    const raw = this.input.value;
    const parsed = this.parseTypedTime(raw);
    if (!parsed) {
      this._typedDraft = raw;
      this._invalidValue = true;
      this.input.setAttribute('aria-invalid', 'true');
      this.hiddenValue.value = '';
      this.hiddenValue.name = '';
      this.sync();
      emit(this, 'ui-invalid', { value: raw, reason: 'bad-input' });
      return false;
    }
    this._typedDraft = null;
    this._invalidValue = false;
    this._hasValue = true;
    this._time = parsed;
    this.setAttribute('value', this.value);
    this.sync();
    emit(this, 'ui-input', { value: this.value });
    emit(this, 'ui-change', { value: this.value });
    return true;
  }
  commit() {
    this._typedDraft = null;
    this._invalidValue = false;
    this._hasValue = true;
    this.setAttribute('value', this.value);
    this.sync();
    this.focusDial();
    emit(this, 'ui-input', { value: this.value });
    emit(this, 'ui-change', { value: this.value });
  }
}
define('ui-time-picker', UITimePicker);

import { define, h, emit, createLifecycleScope } from '../core/index.js';

const NS = 'http://www.w3.org/2000/svg';
const svgNode = (tag, attrs = {}) => {
  const node = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attrs)) if (value != null) node.setAttribute(key, String(value));
  return node;
};
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const safeLocale = (locale, options) => {
  try { return new Intl.DateTimeFormat(locale || undefined, options); }
  catch { return new Intl.DateTimeFormat(undefined, options); }
};

export class UIChart extends HTMLElement {
  static observedAttributes = ['type', 'label', 'height', 'locale'];
  connectedCallback() {
    this._data ||= [];
    this._series ||= [{ key: 'value', label: 'Value' }];
    this.render();
  }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  get data() { return this._data.map((item) => ({ ...item })); }
  set data(value) {
    this._data = Array.isArray(value) ? value.filter((item) => item != null).map((item, index) => {
      if (typeof item === 'number') return { label: String(index + 1), value: item };
      return { ...item, label: String(item.label ?? item.x ?? index + 1) };
    }) : [];
    this.render();
  }
  get series() { return this._series.map((item) => ({ ...item })); }
  set series(value) {
    const next = Array.isArray(value) ? value.filter((item) => item && item.key != null).map((item) => ({ key: String(item.key), label: String(item.label || item.key) })).filter((item, index, all) => all.findIndex((candidate) => candidate.key === item.key) === index) : [];
    this._series = next.length ? next : [{ key: 'value', label: 'Value' }];
    this.render();
  }
  get type() { return ['line','bar','area'].includes(this.getAttribute('type')) ? this.getAttribute('type') : 'line'; }
  set type(value) { this.setAttribute('type', value); }
  render() {
    if (!this.isConnected) return;
    const width = 640, height = clamp(Number(this.getAttribute('height')) || 240, 140, 520);
    const pad = { top: 16, right: 16, bottom: 36, left: 44 };
    const plotW = width - pad.left - pad.right, plotH = height - pad.top - pad.bottom;
    const data = this._data || [], series = this._series || [{ key: 'value', label: 'Value' }];
    let min = Infinity, max = -Infinity;
    for (const row of data) for (const item of series) {
      const raw = row[item.key];
      const value = raw == null || raw === '' ? NaN : Number(raw);
      if (Number.isFinite(value)) { min = Math.min(min, value); max = Math.max(max, value); }
    }
    const hasValues = Number.isFinite(min) && Number.isFinite(max);
    if (!hasValues) { min = 0; max = 1; }
    if (this.type === 'bar') { min = Math.min(0, min); max = Math.max(0, max); }
    if (min === max) { min = Math.min(0, min); max = max || 1; }
    const span = max - min || 1;
    const x = (index) => pad.left + (data.length <= 1 ? plotW / 2 : index / (data.length - 1) * plotW);
    const y = (value) => pad.top + (max - value) / span * plotH;
    const root = h('figure', { class: 'ui-chart__figure' });
    const graphic = svgNode('svg', { class: 'ui-chart__svg', viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': this.getAttribute('label') || 'Data chart', focusable: 'false' });
    const grid = svgNode('g', { class: 'ui-chart__grid' });
    const numberFormatter = (() => { try { return new Intl.NumberFormat(this.getAttribute('locale') || undefined, { maximumFractionDigits: 1 }); } catch { return new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }); } })();
    for (let tick = 0; tick <= 4; tick++) {
      const value = max - span * tick / 4;
      const py = pad.top + plotH * tick / 4;
      grid.append(svgNode('line', { x1: pad.left, y1: py, x2: width - pad.right, y2: py }));
      const text = svgNode('text', { x: pad.left - 9, y: py + 4, 'text-anchor': 'end' });
      text.textContent = numberFormatter.format(value);
      grid.append(text);
    }
    graphic.append(grid);
    if (hasValues) {
      const sampleCount = Math.min(data.length, 240);
      const sampleIndexes = Array.from({ length: sampleCount }, (_, i) => sampleCount === 1 ? 0 : Math.round(i * (data.length - 1) / (sampleCount - 1)));
      if (this.type === 'bar') {
        const groupWidth = plotW / Math.max(1, data.length);
        const barWidth = Math.max(1, Math.min(28, groupWidth * .72 / series.length));
        series.forEach((item, seriesIndex) => {
          const bars = svgNode('g', { class: 'ui-chart__bars', 'data-series': seriesIndex % 6 + 1 });
          sampleIndexes.forEach((dataIndex) => {
            const raw = data[dataIndex][item.key];
            const value = raw == null || raw === '' ? NaN : Number(raw);
            if (!Number.isFinite(value)) return;
            const zeroY = y(0), valueY = y(value);
            const offset = (seriesIndex - (series.length - 1) / 2) * barWidth;
            bars.append(svgNode('rect', { x: x(dataIndex) - barWidth / 2 + offset, y: Math.min(zeroY, valueY), width: Math.max(1, barWidth - 1), height: Math.max(1, Math.abs(zeroY - valueY)), rx: 2 }));
          });
          graphic.append(bars);
        });
      } else {
        series.forEach((item, seriesIndex) => {
          const points = sampleIndexes.map((index) => ({ index, raw: data[index][item.key] })).map((point) => ({ index: point.index, value: point.raw == null || point.raw === '' ? NaN : Number(point.raw) })).filter((point) => Number.isFinite(point.value));
          if (!points.length) return;
          const d = points.map((point, index) => (index ? 'L' : 'M') + x(point.index).toFixed(2) + ' ' + y(point.value).toFixed(2)).join(' ');
          const group = svgNode('g', { class: 'ui-chart__series', 'data-series': seriesIndex % 6 + 1 });
          if (this.type === 'area' && seriesIndex === 0) {
            const first = points[0], last = points[points.length - 1];
            group.append(svgNode('path', { class: 'ui-chart__area', d: d + ` L ${x(last.index)} ${y(min)} L ${x(first.index)} ${y(min)} Z` }));
          }
          group.append(svgNode('path', { class: 'ui-chart__line', d }));
          if (sampleIndexes.length <= 36) {
            for (const point of points) group.append(svgNode('circle', { class: 'ui-chart__point', cx: x(point.index), cy: y(point.value), r: 2.5 }));
          }
          graphic.append(group);
        });
      }
      const ticks = Math.min(5, data.length);
      for (let tick = 0; tick < ticks; tick++) {
        const index = Math.round(tick * (data.length - 1) / Math.max(1, ticks - 1));
        const label = svgNode('text', { class: 'ui-chart__x-label', x: x(index), y: height - 10, 'text-anchor': tick === 0 ? 'start' : tick === ticks - 1 ? 'end' : 'middle' });
        label.textContent = data[index].label.slice(0, 18);
        graphic.append(label);
      }
    } else {
      const empty = svgNode('text', { class: 'ui-chart__empty', x: width / 2, y: height / 2, 'text-anchor': 'middle' });
      empty.textContent = 'No chart data';
      graphic.append(empty);
    }
    root.append(graphic);
    const table = h('table', { class: 'ui-chart__data ui-sr-only' });
    const head = h('tr', {}, h('th', { scope: 'col', text: 'Category' }), ...series.map((item) => h('th', { scope: 'col', text: item.label })));
    table.append(h('thead', {}, head));
    table.append(h('tbody', {}, ...data.map((row) => h('tr', {}, h('th', { scope: 'row', text: row.label }), ...series.map((item) => h('td', { text: row[item.key] != null && row[item.key] !== '' && Number.isFinite(Number(row[item.key])) ? String(row[item.key]) : 'Not available' }))))));
    root.append(table);
    this.setAttribute('role', 'group');
    this.setAttribute('aria-label', this.getAttribute('label') || 'Data chart');
    this.dataset.type = this.type;
    this.replaceChildren(root);
  }
}
define('ui-chart', UIChart);

const localDate = (year, month, day) => {
  const date = new Date(0);
  date.setHours(0, 0, 0, 0);
  date.setFullYear(year, month, day);
  return date;
};
const parseISO = (value) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''));
  if (!match) return null;
  const date = localDate(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return date.getFullYear() === Number(match[1]) && date.getMonth() === Number(match[2]) - 1 && date.getDate() === Number(match[3]) ? date : null;
};
const isValidDate = (value) => {
  if (!value || typeof value.getTime !== 'function') return false;
  try { return Number.isFinite(value.getTime()) && typeof value.getFullYear === 'function' && typeof value.getMonth === 'function' && typeof value.getDate === 'function'; }
  catch { return false; }
};
const iso = (date) => String(date.getFullYear()).padStart(4, '0') + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
const monthShift = (date, amount) => {
  const year = date.getFullYear(), month = date.getMonth() + amount;
  return localDate(year, month, Math.min(date.getDate(), localDate(year, month + 1, 0).getDate()));
};

export class UICalendar extends HTMLElement {
  static observedAttributes = ['value','min','max','week-start','locale','label','show-outside-days'];
  connectedCallback() {
    this._scope ||= createLifecycleScope();
    this._scope.listen(this, 'keydown', (event) => this.onKey(event));
    this._viewDate = parseISO(this.getAttribute('value')) || this._viewDate || new Date();
    this._viewDate = new Date(this._viewDate.getFullYear(), this._viewDate.getMonth(), 1);
    this.render();
  }
  disconnectedCallback() { this._scope?.clear(); this._scope = null; }
  attributeChangedCallback(name, oldValue, value) {
    if (!this.isConnected || oldValue === value) return;
    // Parser-created custom elements can receive observed attributes after they
    // become connected but before connectedCallback initializes the view date.
    // Defer that first render; connectedCallback performs it after initialization.
    if (!this._viewDate) return;
    if (name === 'value' && parseISO(value)) this._viewDate = monthShift(parseISO(value), 0);
    this.render();
  }
  get value() { return this.getAttribute('value') || ''; }
  set value(value) { if (value == null || value === '') this.removeAttribute('value'); else if (parseISO(value)) this.setAttribute('value', String(value)); }
  get viewDate() { return this._viewDate ? new Date(this._viewDate) : new Date(); }
  set viewDate(value) {
    const date = isValidDate(value) ? value : parseISO(value);
    if (!date || !Number.isFinite(date.getTime())) return;
    this._viewDate = new Date(date.getFullYear(), date.getMonth(), 1);
    this.render();
  }
  get min() { return this.getAttribute('min') || ''; }
  get max() { return this.getAttribute('max') || ''; }
  get weekStart() { return clamp(Math.floor(Number(this.getAttribute('week-start')) || 0), 0, 6); }
  get locale() { return this.getAttribute('locale') || undefined; }
  isDisabled(date) {
    if (!isValidDate(date)) return true;
    const key = iso(date);
    const min = parseISO(this.min), max = parseISO(this.max);
    return !!((min && key < iso(min)) || (max && key > iso(max)) || (this.disabledDates || []).includes(key));
  }
  changeMonth(amount) {
    const months = Number(amount);
    if (!Number.isInteger(months) || !Number.isFinite(months)) return false;
    this._viewDate = monthShift(this._viewDate, months);
    this.render();
    emit(this, 'ui-month-change', { value: iso(this._viewDate) });
    return true;
  }
  select(date) {
    if (this.isDisabled(date)) return false;
    const selected = localDate(date.getFullYear(), date.getMonth(), date.getDate());
    const value = iso(selected);
    this._viewDate = monthShift(selected, 0);
    this.value = value;
    emit(this, 'ui-input', { value, date: new Date(selected) });
    emit(this, 'ui-change', { value, date: new Date(selected) });
    return true;
  }
  render() {
    if (!this.isConnected) return;
    const locale = this.locale;
    const month = this._viewDate;
    const monthLabel = safeLocale(locale, { month: 'long', year: 'numeric' }).format(month);
    const weekdayFormatter = safeLocale(locale, { weekday: 'short' });
    const fullDateFormatter = safeLocale(locale, { dateStyle: 'full' });
    const weekdays = Array.from({ length: 7 }, (_, i) => {
      const day = new Date(2024, 0, 7 + ((i + this.weekStart) % 7));
      return { short: weekdayFormatter.format(day), long: safeLocale(locale, { weekday: 'long' }).format(day) };
    });
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const start = new Date(month.getFullYear(), month.getMonth(), 1 - ((first.getDay() - this.weekStart + 7) % 7));
    const selected = parseISO(this.value);
    const today = new Date();
    const todayKey = iso(today);
    const root = h('div', { class: 'ui-calendar' });
    const header = h('div', { class: 'ui-calendar__header' },
      h('button', { type: 'button', class: 'ui-calendar__nav', 'aria-label': 'Previous month', 'data-month-shift': '-1' }, h('ui-icon', { name: 'chevron-left' })),
      h('h3', { class: 'ui-calendar__month', 'aria-live': 'polite', text: monthLabel }),
      h('button', { type: 'button', class: 'ui-calendar__nav', 'aria-label': 'Next month', 'data-month-shift': '1' }, h('ui-icon', { name: 'chevron-right' }))
    );
    header.querySelectorAll('[data-month-shift]').forEach((button) => button.addEventListener('click', () => this.changeMonth(Number(button.dataset.monthShift))));
    const grid = h('div', { class: 'ui-calendar__grid', role: 'grid', 'aria-label': monthLabel });
    const head = h('div', { class: 'ui-calendar__week', role: 'row' }, ...weekdays.map((day) => h('span', { role: 'columnheader', 'aria-label': day.long, text: day.short })));
    grid.append(head);
    const cells = [];
    for (let index = 0; index < 42; index++) {
      const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
      const key = iso(date);
      const outside = date.getMonth() !== month.getMonth();
      const disabled = this.isDisabled(date) || (outside && !this.hasAttribute('show-outside-days'));
      const current = selected && key === iso(selected);
      const day = h('button', {
        type: 'button',
        class: 'ui-calendar__day',
        'data-date': key,
        'aria-label': fullDateFormatter.format(date),
        'aria-current': key === todayKey ? 'date' : null,
        disabled,
        tabindex: !disabled && (current || (!selected && key === todayKey)) ? '0' : '-1'
      }, String(date.getDate()));
      if (outside) day.classList.add('is-outside');
      if (key === todayKey) day.classList.add('is-today');
      if (current) day.classList.add('is-selected');
      day.addEventListener('click', () => {
        if (this.select(date)) this._grid?.querySelector('[data-date="' + key + '"]')?.focus({ preventScroll: true });
      });
      cells.push(h('div', { role: 'gridcell', 'aria-selected': String(!!current), 'aria-disabled': String(!!disabled) }, day));
    }
    if (!cells.some((cell) => cell.querySelector('.ui-calendar__day').tabIndex === 0)) {
      const firstEnabled = cells.map((cell) => cell.querySelector('.ui-calendar__day')).find((button) => !button.disabled);
      if (firstEnabled) firstEnabled.tabIndex = 0;
    }
    for (let week = 0; week < 6; week++) grid.append(h('div', { class: 'ui-calendar__week', role: 'row' }, ...cells.slice(week * 7, week * 7 + 7)));
    root.append(header, grid);
    this.setAttribute('role', 'group');
    this.setAttribute('aria-label', this.getAttribute('label') || 'Calendar');
    this.replaceChildren(root);
    this._grid = grid;
  }
  onKey(event) {
    const target = event.target.closest?.('[data-date]');
    if (!target || !this._grid?.contains(target)) return;
    const date = parseISO(target.dataset.date);
    if (!date) return;
    let next = null;
    if (event.key === 'ArrowRight') next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
    else if (event.key === 'ArrowLeft') next = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1);
    else if (event.key === 'ArrowDown') next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 7);
    else if (event.key === 'ArrowUp') next = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 7);
    else if (event.key === 'Home') next = new Date(date.getFullYear(), date.getMonth(), date.getDate() - ((date.getDay() - this.weekStart + 7) % 7));
    else if (event.key === 'End') next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + (6 - (date.getDay() - this.weekStart + 7) % 7));
    else if (event.key === 'PageUp') next = monthShift(date, event.shiftKey ? -12 : -1);
    else if (event.key === 'PageDown') next = monthShift(date, event.shiftKey ? 12 : 1);
    else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (this.select(date)) {
        const selected = this._grid?.querySelector('[data-date="' + iso(date) + '"]');
        this._grid?.querySelectorAll('[data-date]').forEach((button) => { button.tabIndex = button === selected ? 0 : -1; });
        selected?.focus({ preventScroll: true });
      }
      return;
    } else return;
    event.preventDefault();
    if (next.getMonth() !== this._viewDate.getMonth() || next.getFullYear() !== this._viewDate.getFullYear()) {
      this._viewDate = monthShift(next, 0);
      this.render();
    }
    const nextButton = [...this._grid.querySelectorAll('[data-date]')].find((button) => button.dataset.date === iso(next));
    if (nextButton && !nextButton.disabled) {
      this._grid.querySelectorAll('[data-date]').forEach((button) => { button.tabIndex = button === nextButton ? 0 : -1; });
      nextButton.focus();
    } else {
      const enabled = [...this._grid.querySelectorAll('[data-date]:not(:disabled)')];
      enabled[0]?.focus();
    }
  }
}
define('ui-calendar', UICalendar);

export class UIKanban extends HTMLElement {
  static observedAttributes = ['label', 'empty-label'];
  connectedCallback() {
    this._data ||= [];
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', this.getAttribute('label') || 'Kanban board');
    if (!this._wired) {
      this._wired = true;
      this.addEventListener('click', (event) => this.onAction(event));
      this.addEventListener('dragstart', (event) => this.onDragStart(event));
      this.addEventListener('dragover', (event) => this.onDragOver(event));
      this.addEventListener('drop', (event) => this.onDrop(event));
    }
    this.render();
  }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  get data() { return (this._data || []).map((column) => ({ ...column, items: column.items.map((item) => ({ ...item })) })); }
  set data(value) {
    if (!Array.isArray(value)) { this._data = []; this.render(); return; }
    const seen = new Set();
    const columnIds = new Set();
    this._data = value.map((column) => {
      if (!column || column.id == null || !String(column.id).trim()) throw new TypeError('Every Kanban column requires a non-empty ID.');
      const id = String(column.id);
      if (columnIds.has(id)) throw new TypeError('Kanban column IDs must be unique.');
      columnIds.add(id);
      const items = Array.isArray(column.items) ? column.items.filter(Boolean).map((item, index) => {
        const candidate = item.id == null ? id + '-item-' + index : String(item.id);
        if (!candidate.trim()) throw new TypeError('Every Kanban card requires a non-empty ID.');
        const itemId = candidate;
        if (seen.has(itemId)) throw new TypeError('Kanban card IDs must be unique across the board.');
        seen.add(itemId);
        return { ...item, id: itemId, title: String(item.title ?? 'Untitled') };
      }) : [];
      return { ...column, id, title: String(column.title ?? id), items };
    });
    this.render();
  }
  moveCard(cardId, targetColumnId, targetIndex) {
    const source = this._data.find((column) => column.items.some((item) => item.id === String(cardId)));
    const target = this._data.find((column) => column.id === String(targetColumnId));
    if (!source || !target) return false;
    const sourceIndex = source.items.findIndex((item) => item.id === String(cardId));
    const [card] = source.items.splice(sourceIndex, 1);
    const index = targetIndex == null ? target.items.length : clamp(Math.floor(Number(targetIndex) || 0), 0, target.items.length);
    target.items.splice(index, 0, card);
    this.render();
    emit(this, 'ui-move', { card, from: source.id, to: target.id, index });
    return true;
  }
  onAction(event) {
    const button = event.target.closest?.('[data-kanban-action]');
    if (!button) return;
    const card = button.closest('[data-card-id]');
    if (!card) return;
    const itemId = card.dataset.cardId;
    const column = this._data.find((entry) => entry.items.some((item) => item.id === itemId));
    if (!column) return;
    const columnIndex = this._data.indexOf(column);
    const itemIndex = column.items.findIndex((item) => item.id === itemId);
    const action = button.dataset.kanbanAction;
    if (action === 'left' && columnIndex > 0) this.moveCard(itemId, this._data[columnIndex - 1].id);
    else if (action === 'right' && columnIndex < this._data.length - 1) this.moveCard(itemId, this._data[columnIndex + 1].id);
    else if (action === 'up' && itemIndex > 0) this.moveCard(itemId, column.id, itemIndex - 1);
    else if (action === 'down' && itemIndex < column.items.length - 1) this.moveCard(itemId, column.id, itemIndex + 1);
    const movedCard = [...this.querySelectorAll('[data-card-id]')].find((element) => element.dataset.cardId === itemId);
    const preferredAction = ({ left: 'right', right: 'left', up: 'down', down: 'up' })[action];
    const controls = [...(movedCard?.querySelectorAll('[data-kanban-action]') || [])];
    const focusTarget = controls.find((control) => control.dataset.kanbanAction === preferredAction && !control.disabled) ||
      controls.find((control) => !control.disabled) || movedCard;
    focusTarget?.focus?.({ preventScroll: true });
  }
  onDragStart(event) {
    const card = event.target.closest?.('[data-card-id]');
    if (!card || !event.dataTransfer) return;
    event.dataTransfer.setData('text/plain', card.dataset.cardId);
    event.dataTransfer.effectAllowed = 'move';
  }
  onDragOver(event) {
    if (event.target.closest?.('.ui-kanban__list')) {
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
    }
  }
  onDrop(event) {
    const list = event.target.closest?.('.ui-kanban__list');
    if (!list) return;
    event.preventDefault();
    const cardId = event.dataTransfer?.getData('text/plain');
    if (!cardId) return;
    const before = event.target.closest?.('[data-card-id]');
    if (before?.dataset.cardId === cardId) return;
    const cards = [...list.querySelectorAll(':scope > [data-card-id]')];
    let index = before ? cards.indexOf(before) : cards.length;
    const source = this._data.find((column) => column.items.some((item) => item.id === cardId));
    if (source?.id === list.dataset.columnId) {
      const sourceIndex = source.items.findIndex((item) => item.id === cardId);
      if (sourceIndex >= 0 && sourceIndex < index) index--;
    }
    this.moveCard(cardId, list.dataset.columnId, index < 0 ? cards.length : index);
  }
  render() {
    if (!this.isConnected) return;
    const columns = this._data || [];
    const board = h('div', { class: 'ui-kanban__board' });
    for (const column of columns) {
      const list = h('div', { class: 'ui-kanban__list', role: 'list', 'aria-label': column.title, 'data-column-id': column.id });
      const heading = h('header', { class: 'ui-kanban__column-head' },
        h('h3', { text: column.title }),
        h('span', { class: 'ui-kanban__count', text: String(column.items.length) })
      );
      for (const item of column.items) {
        const card = h('article', { class: 'ui-kanban__card', role: 'listitem', draggable: 'true', 'data-card-id': item.id });
        card.append(h('h4', { text: item.title }));
        if (item.description) card.append(h('p', { text: String(item.description) }));
        const actions = h('div', { class: 'ui-kanban__actions', role: 'group', 'aria-label': 'Move ' + item.title });
        const columnIndex = columns.indexOf(column), itemIndex = column.items.indexOf(item);
        const controls = [
          ['up','Move up', itemIndex === 0],
          ['down','Move down', itemIndex === column.items.length - 1],
          ['left','Move to previous column', columnIndex === 0],
          ['right','Move to next column', columnIndex === columns.length - 1]
        ];
        for (const [action, label, disabled] of controls) {
          actions.append(h('ui-button', { size: 'sm', variant: 'subtle', icon: ({ up:'chevron-up',down:'chevron-down',left:'chevron-left',right:'chevron-right' })[action], label, 'aria-label': label + ': ' + item.title, 'data-kanban-action': action, disabled }));
        }
        card.append(actions);
        list.append(card);
      }
      board.append(h('section', { class: 'ui-kanban__column', role: 'group', 'aria-label': column.title }, heading, list,
        !column.items.length ? h('p', { class: 'ui-kanban__empty', role: 'status', text: this.getAttribute('empty-label') || 'No cards' }) : null
      ));
    }
    if (!columns.length) board.append(h('p', { class: 'ui-kanban__empty-board', role: 'status', text: this.getAttribute('empty-label') || 'No columns' }));
    this.setAttribute('aria-label', this.getAttribute('label') || 'Kanban board');
    this.replaceChildren(board);
  }
}
define('ui-kanban', UIKanban);

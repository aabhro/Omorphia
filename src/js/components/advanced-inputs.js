import { bindFormReset, createValidityProxy, syncValidityProxy, define, h, uid, emit, bool, safeHref, debugWarn } from '../core/index.js';
import { UISelect, matchPopoverWidth } from './select.js';

const valueAttr = (el, key, fallback = '') => el.getAttribute(key) ?? fallback;
const hiddenField = (name, value = '') => h('input', { type: 'hidden', id: uid('ui-advanced-value'), name: name || '', value: value == null ? '' : String(value) });
const clamp = (n, min, max) => Math.min(max, Math.max(min, Number.isFinite(n) ? n : min));
const dispatchInput = (el) => emit(el, 'ui-input', { value: el.value, color: el.color });
const dispatchChange = (el) => emit(el, 'ui-change', { value: el.value, color: el.color });

function normalizeColor(input) {
  const raw = String(input || '').trim().toLowerCase();
  let hex = raw;
  if (/^rgba?\(/.test(raw)) {
    const match = raw.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/);
    if (!match) return null;
    const rgb = match.slice(1, 4).map((v) => Math.round(clamp(Number(v), 0, 255)));
    let alpha = 255;
    if (match[4] != null) {
      const a = match[4].endsWith('%') ? Number(match[4].slice(0, -1)) / 100 : Number(match[4]);
      alpha = Math.round(clamp(a, 0, 1) * 255);
    }
    hex = '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('') + (alpha < 255 ? alpha.toString(16).padStart(2, '0') : '');
  }
  if (!hex.startsWith('#')) return null;
  hex = hex.slice(1);
  if (/^[0-9a-f]{3,4}$/.test(hex)) hex = [...hex].map((c) => c + c).join('');
  if (!/^(?:[0-9a-f]{6}|[0-9a-f]{8})$/.test(hex)) return null;
  return '#' + hex;
}

function hexToRgba(hex) {
  const value = normalizeColor(hex) || '#000000';
  const raw = value.slice(1);
  return {
    r: parseInt(raw.slice(0, 2), 16),
    g: parseInt(raw.slice(2, 4), 16),
    b: parseInt(raw.slice(4, 6), 16),
    a: raw.length === 8 ? parseInt(raw.slice(6, 8), 16) / 255 : 1
  };
}

function rgbaToHex({ r, g, b, a = 1 }, includeAlpha = true) {
  const rgb = [r, g, b].map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
  const alpha = Math.round(clamp(a, 0, 1) * 255).toString(16).padStart(2, '0');
  return '#' + rgb + (includeAlpha && alpha !== 'ff' ? alpha : '');
}

function rgbToHsv({ r, g, b }) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), delta = max - min;
  let hue = 0;
  if (delta) {
    if (max === r) hue = 60 * (((g - b) / delta) % 6);
    else if (max === g) hue = 60 * ((b - r) / delta + 2);
    else hue = 60 * ((r - g) / delta + 4);
  }
  return { h: (hue + 360) % 360, s: max === 0 ? 0 : delta / max, v: max };
}

function hsvToRgb(hue, saturation, value) {
  const h = ((hue % 360) + 360) % 360 / 60;
  const s = clamp(saturation, 0, 1), v = clamp(value, 0, 1);
  const c = v * s, x = c * (1 - Math.abs((h % 2) - 1)), m = v - c;
  const rgb = h < 1 ? [c, x, 0] : h < 2 ? [x, c, 0] : h < 3 ? [0, c, x] : h < 4 ? [0, x, c] : h < 5 ? [x, 0, c] : [c, 0, x];
  return { r: (rgb[0] + m) * 255, g: (rgb[1] + m) * 255, b: (rgb[2] + m) * 255 };
}

export class UIColorPicker extends HTMLElement {
  static observedAttributes = ['value', 'name', 'disabled', 'alpha', 'label', 'presets', 'placement'];
  connectedCallback() {
    if (this.popoverElement) { this.attachFormReset(); this.sync(); return; }
    this._value = normalizeColor(valueAttr(this, 'value', '#8b8b8b')) || '#8b8b8b';
    this._defaultValue = this._value;
    this._hue = 0;
    this.formValue = hiddenField(valueAttr(this, 'name'), this._value);
    this.trigger = h('button', { type: 'button', class: 'ui-color-trigger', 'aria-label': valueAttr(this, 'label', 'Choose color'), 'aria-haspopup': 'dialog' });
    this.swatch = h('span', { class: 'ui-color-swatch', 'aria-hidden': 'true' });
    this.valueText = h('span', { class: 'ui-color-value' });
    this.trigger.append(this.swatch, this.valueText);

    this.panel = h('div', { class: 'ui-color-panel' });
    this.wheel = h('div', { class: 'ui-color-wheel', role: 'group', 'aria-label': 'Color wheel' });
    this.hueWheel = h('div', {
      class: 'ui-color-hue-wheel',
      role: 'slider',
      tabindex: '0',
      'aria-label': 'Hue',
      'aria-valuemin': '0',
      'aria-valuemax': '359',
      'aria-valuenow': '0'
    });
    this.hueThumb = h('span', { class: 'ui-color-hue-thumb', 'aria-hidden': 'true' });
    this.hueWheel.append(this.hueThumb);

    this.saturation = h('div', {
      class: 'ui-color-saturation',
      role: 'slider',
      tabindex: '0',
      'aria-label': 'Color saturation and brightness',
      'aria-valuemin': '0',
      'aria-valuemax': '100'
    });
    this.saturationThumb = h('span', { class: 'ui-color-saturation-thumb', 'aria-hidden': 'true' });
    this.saturation.append(this.saturationThumb);
    this.wheel.append(this.hueWheel, this.saturation);

    this.alphaInput = h('input', { id: uid('ui-color-alpha'), type: 'range', class: 'ui-color-alpha', min: '0', max: '100', step: '1', value: '100', 'aria-label': 'Opacity' });
    this.hexInput = h('input', { id: uid('ui-color-hex'), type: 'text', class: 'ui-color-hex', spellcheck: 'false', 'aria-label': 'Hex color', maxlength: '9' });
    this.alphaRow = h('label', { class: 'ui-color-alpha-row' }, h('span', { text: 'Opacity' }), this.alphaInput);
    this.presetRow = h('div', { class: 'ui-color-presets', role: 'group', 'aria-label': 'Color presets' });
    this.renderPresets();

    this.panel.append(
      this.wheel,
      this.alphaRow,
      h('label', { class: 'ui-color-hex-row' }, h('span', { text: 'Hex' }), this.hexInput),
      this.presetRow
    );
    this.popoverElement = h('ui-popover', { placement: valueAttr(this, 'placement', 'bottom-start') }, this.trigger, this.panel);
    this.replaceChildren(this.popoverElement, this.formValue);

    this.hueWheel.addEventListener('pointerdown', (event) => this.pickHue(event));
    this.hueWheel.addEventListener('keydown', (event) => this.hueKey(event));
    this.saturation.addEventListener('pointerdown', (event) => this.pickSaturation(event));
    this.saturation.addEventListener('keydown', (event) => this.saturationKey(event));
    this.alphaInput.addEventListener('input', () => this.updateAlpha(false));
    this.alphaInput.addEventListener('change', () => dispatchChange(this));
    this.hexInput.addEventListener('change', () => {
      if (!this.setColor(this.hexInput.value)) {
        this.hexInput.value = this._value;
        this.classList.add('is-invalid');
      } else this.classList.remove('is-invalid');
    });
    this.sync();
    this.attachFormReset();
  }
  attachFormReset() {
    this._formResetCleanup?.();
    this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
  }
  formResetCallback() {
    this._value = this._defaultValue;
    this.setAttribute('value', this._defaultValue);
    this.sync();
    emit(this, 'ui-reset', { value: this.value });
  }
  disconnectedCallback() {
    this._formResetCleanup?.();
    this._formResetCleanup = null;
    this._dragCleanup?.();
  }
  attributeChangedCallback(name) {
    if (!this.popoverElement) return;
    if (name === 'value') this._value = normalizeColor(this.getAttribute('value')) || this._value;
    else if (name === 'presets') this.renderPresets();
    else if (name === 'placement' && this.popoverElement) this.popoverElement.setAttribute('placement', valueAttr(this, 'placement', 'bottom-start'));
    else if (name === 'label' && this.trigger) this.trigger.setAttribute('aria-label', valueAttr(this, 'label', 'Choose color'));
    this.sync();
  }
  get presets() {
    if (Array.isArray(this._presets)) return [...this._presets];
    const raw = valueAttr(this, 'presets');
    return raw ? raw.split(/[\s,]+/).map(normalizeColor).filter(Boolean) : ['#0a0a0a', '#737373', '#d4d4d4', '#f5f5f5', '#b58bbf', '#8aa1bd', '#a4b89c', '#d7b477'];
  }
  set presets(value) {
    this._presets = Array.from(value || []).map(normalizeColor).filter(Boolean);
    this.renderPresets();
    this.sync();
  }
  renderPresets() {
    if (!this.presetRow) return;
    this.presetRow.replaceChildren(...this.presets.map((color) => {
      const swatch = h('button', {
        type: 'button',
        class: 'ui-color-preset',
        title: color,
        'data-color': color,
        'aria-label': 'Choose ' + color,
        'aria-pressed': String(color === this.value)
      });
      swatch.style.backgroundColor = color;
      swatch.addEventListener('click', () => this.setColor(color));
      return swatch;
    }));
  }
  get value() { return this._value || normalizeColor(valueAttr(this, 'value', '#8b8b8b')); }
  set value(value) { this.setColor(value, false); }
  get color() {
    const c = hexToRgba(this.value);
    return c.a < 1 ? 'rgba(' + c.r + ', ' + c.g + ', ' + c.b + ', ' + Number(c.a.toFixed(3)) + ')' : this.value;
  }
  get disabled() { return bool(this, 'disabled'); }
  set disabled(value) { this.toggleAttribute('disabled', !!value); }
  show() { if (!this.disabled) this.popoverElement?.show(); }
  hide() { this.popoverElement?.hide(); }
  focus(options) { this.trigger?.focus(options); }
  setColor(value, notify = true, commit = true) {
    const normalized = normalizeColor(value);
    if (!normalized) { emit(this, 'ui-error', { value, reason: 'invalid-color' }); return false; }
    this._value = normalized;
    this.setAttribute('value', normalized);
    this.sync();
    if (notify) {
      dispatchInput(this);
      if (commit) dispatchChange(this);
    }
    return true;
  }
  updateFromHsv(commit = false) {
    const rgb = hsvToRgb(this._hue ?? 0, this._satX ?? 1, 1 - (this._satY ?? 0));
    this.setColor(rgbaToHex({ ...rgb, a: hexToRgba(this.value).a }), true, commit);
  }
  updateAlpha(commit = false) {
    const c = hexToRgba(this.value);
    this.setColor(rgbaToHex({ ...c, a: Number(this.alphaInput.value) / 100 }), true, commit);
  }
  trackPointer(event, update) {
    this._dragCleanup?.();
    const doc = this.ownerDocument;
    const pointerId = Number.isFinite(event.pointerId) ? event.pointerId : null;
    const matchesPointer = (next) => pointerId == null || !Number.isFinite(next.pointerId) || next.pointerId === pointerId;
    let changed = false;
    const apply = (next) => {
      const before = this.value;
      update(next);
      if (this.value !== before) changed = true;
    };
    const move = (next) => { if (matchesPointer(next)) apply(next); };
    const end = (next) => {
      if (!matchesPointer(next)) return;
      cleanup();
      if (changed) dispatchChange(this);
    };
    const cleanup = () => {
      doc.removeEventListener('pointermove', move);
      doc.removeEventListener('pointerup', end);
      doc.removeEventListener('pointercancel', end);
      if (this._dragCleanup === cleanup) this._dragCleanup = null;
    };
    this._dragCleanup = cleanup;
    doc.addEventListener('pointermove', move);
    doc.addEventListener('pointerup', end);
    doc.addEventListener('pointercancel', end);
    event.preventDefault?.();
    apply(event);
  }
  pickHue(event) {
    if (this.disabled) return;
    const update = (next) => {
      const rect = this.hueWheel.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      const dx = next.clientX - (rect.left + rect.width / 2);
      const dy = next.clientY - (rect.top + rect.height / 2);
      if (Math.hypot(dx, dy) < Math.min(rect.width, rect.height) * 0.34) return;
      this._hue = (Math.atan2(dy, dx) * 180 / Math.PI + 90 + 360) % 360;
      this.updateFromHsv(false);
    };
    this.trackPointer(event, update);
  }
  pickSaturation(event) {
    if (this.disabled) return;
    const update = (next) => {
      const rect = this.saturation.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      this._satX = clamp((next.clientX - rect.left) / rect.width, 0, 1);
      this._satY = clamp((next.clientY - rect.top) / rect.height, 0, 1);
      this.updateFromHsv();
    };
    this.trackPointer(event, update);
  }
  hueKey(event) {
    if (this.disabled) return;
    const step = event.shiftKey ? 15 : 1;
    let hue = this._hue ?? 0;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') hue += step;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') hue -= step;
    else if (event.key === 'PageUp') hue += 15;
    else if (event.key === 'PageDown') hue -= 15;
    else if (event.key === 'Home') hue = 0;
    else if (event.key === 'End') hue = 359;
    else return;
    event.preventDefault();
    this._hue = (hue % 360 + 360) % 360;
    this.updateFromHsv(true);
  }
  saturationKey(event) {
    if (this.disabled) return;
    const step = event.shiftKey ? .1 : .02;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    this._satX = clamp((this._satX ?? 1) + (event.key === 'ArrowRight' ? step : event.key === 'ArrowLeft' ? -step : 0), 0, 1);
    this._satY = clamp((this._satY ?? 0) + (event.key === 'ArrowDown' ? step : event.key === 'ArrowUp' ? -step : 0), 0, 1);
    this.updateFromHsv(true);
  }
  sync() {
    if (!this.swatch) return;
    const c = hexToRgba(this.value);
    const hsv = rgbToHsv(c);
    if (hsv.s > 0.0001) this._hue = hsv.h;
    this._satX = hsv.s;
    this._satY = 1 - hsv.v;
    const hue = Math.round(this._hue ?? 0) % 360;
    const angle = (this._hue ?? 0) * Math.PI / 180;
    this.trigger.disabled = this.disabled;
    this.trigger.setAttribute('aria-disabled', String(this.disabled));
    this.wheel.setAttribute('aria-disabled', String(this.disabled));
    this.hueWheel.setAttribute('aria-disabled', String(this.disabled));
    this.saturation.setAttribute('aria-disabled', String(this.disabled));
    this.hueWheel.tabIndex = this.disabled ? -1 : 0;
    this.saturation.tabIndex = this.disabled ? -1 : 0;
    this.hueWheel.setAttribute('aria-valuenow', String(hue));
    this.hueWheel.setAttribute('aria-valuetext', hue + ' degrees');
    this.saturation.setAttribute('aria-valuenow', String(Math.round(this._satX * 100)));
    this.saturation.setAttribute('aria-valuetext', 'Saturation ' + Math.round(this._satX * 100) + '%, brightness ' + Math.round((1 - this._satY) * 100) + '%');
    this.hueThumb.style.left = (50 + 46 * Math.sin(angle)) + '%';
    this.hueThumb.style.top = (50 - 46 * Math.cos(angle)) + '%';
    this.swatch.style.setProperty('--ui-color-preview', this.color);
    this.valueText.textContent = this.value;
    this.hexInput.value = this.value;
    this.formValue.name = this.disabled ? '' : valueAttr(this, 'name');
    this.formValue.value = this.value;
    this.alphaRow.hidden = !this.hasAttribute('alpha');
    this.alphaInput.value = String(Math.round(c.a * 100));
    this.saturation.style.setProperty('--ui-color-hue', 'hsl(' + hue + ' 100% 50%)');
    this.saturationThumb.style.left = (this._satX * 100) + '%';
    this.saturationThumb.style.top = (this._satY * 100) + '%';
    this.presetRow?.querySelectorAll('.ui-color-preset').forEach((swatch) => {
      swatch.setAttribute('aria-pressed', String(swatch.dataset.color === this.value));
    });
  }
}
define('ui-color-picker', UIColorPicker);

export class UIFileUpload extends HTMLElement {
  static observedAttributes = ['name', 'accept', 'multiple', 'disabled', 'required', 'max-files', 'max-size', 'label', 'capture', 'hint'];
  connectedCallback() {
    if (this.input) {
      this.attachFormReset();
      this.sync();
      return;
    }
    this._files = [];
    this.formValue = hiddenField(valueAttr(this, 'name'));
    this.input = h('input', { id: uid('ui-file-native'), type: 'file', class: 'ui-file-native', name: valueAttr(this, 'name'), accept: valueAttr(this, 'accept'), capture: valueAttr(this, 'capture') || null, multiple: bool(this, 'multiple'), disabled: bool(this, 'disabled'), 'aria-label': valueAttr(this, 'label', 'Choose files') });
    this.trigger = h('ui-button', { variant: 'secondary', icon: 'upload' }, valueAttr(this, 'label', 'Choose files'));
    this.dropZone = h('div', { class: 'ui-file-dropzone', role: 'group', tabindex: '0', 'aria-label': 'File drop area' });
    this.hintNode = h('span', { class: 'ui-file-hint', text: valueAttr(this, 'hint') });
    this.hintNode.hidden = !valueAttr(this, 'hint');
    this.dropZone.append(h('ui-icon', { name: 'upload', size: '20' }), h('span', { class: 'ui-file-drop-copy', text: 'Drop files here or choose from your device' }), this.trigger, this.hintNode);
    this.fileList = h('ul', { class: 'ui-file-list', 'aria-live': 'polite' });
    this.error = h('p', { class: 'ui-file-error', role: 'alert', hidden: true });
    this.trigger.addEventListener('click', () => this.openPicker());
    this.input.addEventListener('change', () => { this.addFiles(Array.from(this.input.files || [])); this.syncNativeFiles(); });
    this.dropZone.addEventListener('dragover', (e) => { e.preventDefault(); this.dropZone.classList.add('is-dragging'); });
    this.dropZone.addEventListener('dragleave', (e) => { if (!this.dropZone.contains(e.relatedTarget)) this.dropZone.classList.remove('is-dragging'); });
    this.dropZone.addEventListener('drop', (e) => { e.preventDefault(); this.dropZone.classList.remove('is-dragging'); this.addFiles(Array.from(e.dataTransfer?.files || [])); });
    this.dropZone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.openPicker(); } });
    this.replaceChildren(this.dropZone, this.fileList, this.error, this.input, this.formValue);
    this.attachFormReset();
    this.sync();
  }
  attachFormReset() {
    this._formResetCleanup?.();
    this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
  }
  disconnectedCallback() {
    this._formResetCleanup?.();
    this._formResetCleanup = null;
  }
  formResetCallback() {
    this._files = [];
    if (this.input) this.input.value = '';
    this.showErrors([]);
    this.sync();
    emit(this, 'ui-reset', { files: [] });
  }
  attributeChangedCallback() { if (this.input) this.sync(); }
  get files() { return this._files ? [...this._files] : []; }
  get disabled() { return bool(this, 'disabled'); }
  set disabled(value) { this.toggleAttribute('disabled', !!value); }
  get required() { return bool(this, 'required'); }
  set required(value) { this.toggleAttribute('required', !!value); }
  checkValidity() { return this.input?.checkValidity() ?? true; }
  reportValidity() { return this.input?.reportValidity() ?? this.checkValidity(); }
  openPicker() { if (!this.disabled) this.input?.click(); }
  accepts(file) {
    const accept = valueAttr(this, 'accept').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean);
    if (!accept.length) return true;
    const name = String(file.name || '').toLowerCase(), type = String(file.type || '').toLowerCase();
    return accept.some((rule) => rule.startsWith('.') ? name.endsWith(rule) : rule.endsWith('/*') ? type.startsWith(rule.slice(0, -1)) : type === rule || (!type && name.endsWith('.' + rule.split('/').at(-1))));
  }
  addFiles(files) {
    if (this.disabled) return [];
    const incoming = Array.from(files || []);
    const multiple = bool(this, 'multiple');
    const maxFiles = Math.max(1, Number(valueAttr(this, 'max-files', multiple ? 'Infinity' : '1')) || (multiple ? Infinity : 1));
    const maxSize = Number(valueAttr(this, 'max-size', '0')) || 0;
    const errors = [], valid = [];
    incoming.forEach((file) => {
      if (!this.accepts(file)) errors.push(file.name + ': unsupported file type');
      else if (maxSize > 0 && Number(file.size || 0) > maxSize) errors.push(file.name + ': file exceeds the size limit');
      else valid.push(file);
    });
    let added = [];
    if (multiple) {
      const room = Math.max(0, maxFiles - this._files.length);
      if (valid.length > room) errors.push('Only ' + maxFiles + ' files can be selected');
      added = valid.slice(0, room);
      this._files = [...this._files, ...added];
    } else if (valid.length) {
      if (valid.length > 1) errors.push('Only one file can be selected');
      added = [valid[0]];
      this._files = added.slice();
    }
    this.showErrors(errors);
    this.sync();
    if (added.length) {
      const detail = { files: this.files, added };
      emit(this, 'ui-input', detail);
      emit(this, 'ui-change', detail);
      emit(this, 'ui-files', detail);
    }
    return added;
  }
  syncNativeFiles() {
    if (!this.input) return;
    const current = Array.from(this.input.files || []);
    const same = current.length === this._files.length && current.every((file, index) => file === this._files[index]);
    if (same) return;
    try {
      if (typeof DataTransfer !== 'undefined') {
        const transfer = new DataTransfer();
        this._files.forEach((file) => transfer.items.add(file));
        this.input.files = transfer.files;
      } else if (current.length) this.input.value = '';
    } catch (error) {
      debugWarn('Could not synchronize selected files with the native file input.', error);
      if (current.length) this.input.value = '';
    }
  }
  showErrors(errors) {
    this.error.textContent = errors.join('. ');
    this.error.hidden = !errors.length;
    if (errors.length) emit(this, 'ui-error', { errors });
  }
  removeFile(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this._files.length) return false;
    this._files.splice(index, 1);
    this.sync();
    const detail = { files: this.files, removed: index };
    emit(this, 'ui-input', detail);
    emit(this, 'ui-change', detail);
    emit(this, 'ui-files', detail);
    return true;
  }
  sync() {
    if (!this.input) return;
    this.input.accept = valueAttr(this, 'accept');
    if (valueAttr(this, 'capture')) this.input.setAttribute('capture', valueAttr(this, 'capture'));
    else this.input.removeAttribute('capture');
    this.hintNode.textContent = valueAttr(this, 'hint');
    this.hintNode.hidden = !valueAttr(this, 'hint');
    this.input.multiple = bool(this, 'multiple');
    this.input.required = bool(this, 'required');
    this.input.disabled = this.disabled;
    this.input.name = this.disabled ? '' : valueAttr(this, 'name');
    this.input.required = bool(this, 'required');
    this.trigger.disabled = this.disabled;
    this.dropZone.setAttribute('aria-disabled', String(this.disabled));
    this.formValue.name = '';
    this.formValue.value = this.files.map((file) => file.name).join(',');
    this.syncNativeFiles();
    this.fileList.replaceChildren(...this.files.map((file, index) => {
      const row = h('li', { class: 'ui-file-item' }, h('span', { class: 'ui-file-name', text: file.name }), h('span', { class: 'ui-file-size', text: this.formatSize(file.size) }));
      const remove = h('button', { type: 'button', class: 'ui-file-remove', 'aria-label': 'Remove ' + file.name }, h('ui-icon', { name: 'x', size: '14' }));
      remove.disabled = this.disabled;
      remove.addEventListener('click', () => this.removeFile(index));
      row.append(remove);
      return row;
    }));
  }
  formatSize(bytes) {
    const n = Number(bytes || 0);
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
    return (n / 1048576).toFixed(1) + ' MB';
  }
}
define('ui-file-upload', UIFileUpload);

export class UICombobox extends HTMLElement {
  static observedAttributes = ['value', 'name', 'disabled', 'placeholder', 'allow-create', 'min-chars', 'label', 'required'];
  connectedCallback() {
    if (this.popoverElement) { this.attachFormReset(); this.sync(); return; }
    this.data = this.data || [];
    this._results = [];
    this._value = valueAttr(this, 'value');
    this._defaultValue = this._value;
    this.formValue = hiddenField(valueAttr(this, 'name'), this._value);
    this.hiddenValue = this.formValue;
    this.input = h('ui-input', { class: 'ui-combobox-input', label: valueAttr(this, 'label', 'Search options'), placeholder: valueAttr(this, 'placeholder', 'Search options') });
    this.input.value = this._value;
    this.trigger = h('span', { slot: 'trigger', class: 'ui-combobox-anchor' }, this.input);
    this.list = h('div', { class: 'ui-combobox-list', role: 'listbox', 'aria-label': valueAttr(this, 'label', 'Suggestions') });
    this.list.addEventListener('keydown', (event) => this.onListKey(event));
    this.panel = h('div', { class: 'ui-combobox-panel' }, this.list);
    this.popoverElement = h('ui-popover', { placement: 'bottom-start' }, this.trigger, this.panel);
    matchPopoverWidth(this.popoverElement, this.trigger);
    this.input.addEventListener('ui-input', () => this.search(this.input.value));
    this.input.addEventListener('click', (event) => event.stopPropagation());
    this.input.addEventListener('keydown', (e) => this.onKey(e));
    this.popoverElement.addEventListener('ui-open', () => this.input.setAttribute('aria-expanded', 'true'));
    this.popoverElement.addEventListener('ui-close', () => this.input.setAttribute('aria-expanded', 'false'));
    this.replaceChildren(this.popoverElement, this.formValue);
    this.sync();
    this.attachFormReset();
  }
  attachFormReset() {
    this._formResetCleanup?.();
    this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
  }
  formResetCallback() {
    this._controller?.abort();
    this._controller = null;
    this._value = this._defaultValue;
    this.setAttribute('value', this._defaultValue);
    if (this.input) this.input.value = this._defaultValue;
    if (this.formValue) this.formValue.value = this._defaultValue;
    this.close();
    this.sync();
    emit(this, 'ui-reset', { value: this.value });
  }
  attributeChangedCallback() { if (this.input) this.sync(); }
  get value() { return this._value || ''; }
  set value(value) {
    this._value = String(value ?? '');
    if (this.input) this.input.value = this._value;
    if (this.formValue) this.formValue.value = this._value;
    this.setAttribute('value', this._value);
  }
  get disabled() { return bool(this, 'disabled'); }
  set disabled(value) { this.toggleAttribute('disabled', !!value); }
  get required() { return bool(this, 'required'); }
  set required(value) { this.toggleAttribute('required', !!value); }
  checkValidity() { return this.disabled || (this.input?.checkValidity() ?? true); }
  reportValidity() { return this.disabled ? true : (this.input?.reportValidity() ?? this.checkValidity()); }
  sync() {
    if (!this.input) return;
    this.input.disabled = this.disabled;
    this.input.setAttribute('placeholder', valueAttr(this, 'placeholder', 'Search options'));
    this.input.setAttribute('aria-expanded', String(this.popoverElement.open));
    if (bool(this, 'required')) this.input.setAttribute('required', '');
    else this.input.removeAttribute('required');
    this.formValue.name = this.disabled ? '' : valueAttr(this, 'name');
    this.formValue.value = this.value;
  }
  async search(query) {
    const q = String(query || '');
    emit(this, 'ui-input', { value: q, query: q });
    if (this._controller) this._controller.abort();
    const controller = new AbortController();
    this._controller = controller;
    const min = Math.max(0, Number(valueAttr(this, 'min-chars', '0')) || 0);
    if (q.length < min) { this._results = []; this.renderResults(); this.close(); return; }
    try {
      let results;
      if (typeof this.source === 'function') results = await this.source(q, controller.signal);
      else results = (this.data || []).filter((item) => (String(item.label ?? item.text ?? item.value) + ' ' + String(item.description || '')).toLowerCase().includes(q.toLowerCase()));
      if (controller.signal.aborted) return;
      this._results = Array.from(results || []);
      this.renderResults();
      if (this._results.length || bool(this, 'allow-create')) this.popoverElement.show();
      else this.close();
    } catch (error) {
      if (!controller.signal.aborted) emit(this, 'ui-error', { error });
    }
  }
  renderResults() {
    if (!this.list) return;
    this.list.replaceChildren();
    this._results.forEach((item, index) => {
      const value = String(item.value ?? item.label ?? item.text ?? '');
      const selected = value === this.value;
      const row = h('button', { type: 'button', role: 'option', class: 'ui-combobox-option', 'data-index': String(index), 'aria-selected': String(selected) });
      const copy = h('span', { class: 'ui-combobox-option-copy' }, h('span', { class: 'ui-combobox-option-label', text: item.label ?? item.text ?? item.value }));
      if (item.description) copy.append(h('span', { class: 'ui-combobox-option-desc', text: item.description }));
      row.append(copy, h('ui-icon', { class: 'ui-combobox-option-check', name: 'check' }));
      row.disabled = !!item.disabled;
      row.addEventListener('click', () => this.choose(item));
      this.list.append(row);
    });
    if (!this._results.length && bool(this, 'allow-create')) {
      const create = h('button', { type: 'button', class: 'ui-combobox-create' }, h('ui-icon', { name: 'plus', size: '14' }), 'Create “' + (this.input?.value || '') + '”');
      create.addEventListener('click', () => this.create(this.input.value));
      this.list.append(create);
    }
  }
  onKey(event) {
    if (event.key === 'ArrowDown' && this.popoverElement.open) { event.preventDefault(); this.list.querySelector('button:not(:disabled)')?.focus(); }
    else if (event.key === 'Escape') { this.close(); this.focus(); }
    else if (event.key === 'Enter' && this.popoverElement.open) { event.preventDefault(); this.list.querySelector('button:not(:disabled)')?.click(); }
  }
  onListKey(event) {
    const options = [...this.list.querySelectorAll('button:not(:disabled)')];
    if (!options.length) return;
    const current = options.indexOf(this.ownerDocument.activeElement);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      options[(current + direction + options.length) % options.length]?.focus();
    } else if (event.key === 'Home') { event.preventDefault(); options[0].focus(); }
    else if (event.key === 'End') { event.preventDefault(); options.at(-1).focus(); }
    else if (event.key === 'Escape') { event.preventDefault(); this.close(); this.focus(); }
  }
  choose(item) {
    if (!item || item.disabled || this.disabled) return;
    this.value = item.value ?? item.label ?? item.text ?? '';
    this.selectedItem = item;
    this.close();
    emit(this, 'ui-input', { value: this.value, item });
    emit(this, 'ui-change', { value: this.value, item });
  }
  create(label) {
    const value = String(label || '').trim();
    if (!value || this.disabled) return false;
    this.value = value;
    this.close();
    emit(this, 'ui-create', { value, label: value });
    emit(this, 'ui-input', { value, created: true });
    emit(this, 'ui-change', { value, created: true });
    return true;
  }
  close() { this.popoverElement?.hide(); }
  focus(options) { this.input?.focus(options); }
  disconnectedCallback() {
    this._formResetCleanup?.();
    this._formResetCleanup = null;
    this._controller?.abort();
    this._controller = null;
    this.close();
  }
}
define('ui-combobox', UICombobox);

export class UIMultiSelect extends UISelect {
  connectedCallback() {
    if (this.popoverElement) {
      this.attachFormReset();
      this.sync();
      return;
    }
    this.chipBar = h('div', { class: 'ui-multi-chipbar', 'aria-label': 'Selected options' });
    super.connectedCallback();
    this.insertBefore(this.chipBar, this.popoverElement);
    this.renderChips();
  }
  get multiple() { return true; }
  renderLabel() {
    if (!this.valueLabel) return;
    const selected = this.selectedOptions;
    this.valueLabel.textContent = selected.length ? selected.length + ' selected' : (this.getAttribute('placeholder') || 'Select options');
    this.trigger.classList.toggle('is-placeholder', !selected.length);
    this.renderChips();
  }
  renderChips() {
    if (!this.chipBar || !this.options) return;
    this.chipBar.replaceChildren(...this.selectedOptions.map((option) => {
      const chip = h('span', { class: 'ui-multi-chip' }, h('span', { text: option.label }));
      const remove = h('button', { type: 'button', 'aria-label': 'Remove ' + option.label, disabled: this.disabled }, h('ui-icon', { name: 'x', size: '12' }));
      remove.addEventListener('click', () => this.removeValue(option.value));
      chip.append(remove);
      return chip;
    }));
    this.chipBar.hidden = !this.selectedOptions.length;
  }
  renderOptions() {
    if (!this.list || !this.options) return;
    this.list.replaceChildren();
    let lastGroup = null;
    this.options.forEach((option, index) => {
      const group = option.getAttribute('group') || '';
      if (group && group !== lastGroup) this.list.append(h('div', { class: 'ui-select-group', text: group, role: 'presentation' }));
      lastGroup = group;
      const selected = this.value.includes(option.value);
      const row = h('button', { class: 'ui-select-option', type: 'button', role: 'option', 'data-ui-option-index': String(index), 'aria-selected': String(selected), disabled: option.disabled });
      if (option.hasAttribute('icon')) row.append(h('ui-icon', { name: option.getAttribute('icon') }));
      const content = h('span', { class: 'ui-select-option-copy' }, h('span', { class: 'ui-select-option-label', text: option.label }));
      if (option.hasAttribute('description')) content.append(h('span', { class: 'ui-select-option-desc', text: option.getAttribute('description') }));
      row.append(content, h('ui-icon', { class: 'ui-select-option-check', name: 'check' }));
      this.list.append(row);
    });
  }
  removeValue(value) {
    if (this.disabled || !this.value.includes(value)) return false;
    this.value = this.value.filter((item) => item !== value);
    this.sync();
    emit(this, 'ui-input', { value: this.value, option: null });
    emit(this, 'ui-change', { value: this.value, option: null, selectedOptions: this.selectedOptions });
    return true;
  }
}
define('ui-multi-select', UIMultiSelect);

export class UINumberInput extends HTMLElement {
  static observedAttributes = ['value', 'min', 'max', 'step', 'precision', 'disabled', 'readonly', 'required', 'name', 'label', 'placeholder'];
  connectedCallback() {
    if (this.input) { this.attachFormReset(); this.sync(); return; }
    this._value = this.clamp(Number(valueAttr(this, 'value', '0')));
    this._defaultValue = this._value;
    this.input = h('input', { id: uid('ui-number-input'), type: 'number', class: 'ui-number-control', min: valueAttr(this, 'min'), max: valueAttr(this, 'max'), step: valueAttr(this, 'step', '1'), disabled: bool(this, 'disabled'), readonly: bool(this, 'readonly'), required: bool(this, 'required'), placeholder: valueAttr(this, 'placeholder'), 'aria-label': valueAttr(this, 'label', 'Number') });
    this.input.value = String(this._value);
    this.decrement = h('button', { type: 'button', class: 'ui-number-step', 'aria-label': 'Decrease value' }, h('ui-icon', { name: 'minus', size: '14' }));
    this.increment = h('button', { type: 'button', class: 'ui-number-step', 'aria-label': 'Increase value' }, h('ui-icon', { name: 'plus', size: '14' }));
    this.field = h('div', { class: 'ui-number-field' }, this.decrement, this.input, this.increment);
    this.hiddenValue = hiddenField(valueAttr(this, 'name'), this._value);
    this.replaceChildren(this.field, this.hiddenValue);
    this.decrement.addEventListener('click', () => this.stepBy(-1));
    this.increment.addEventListener('click', () => this.stepBy(1));
    this.input.addEventListener('input', () => {
      const raw = this.input.value;
      this._value = raw === '' ? null : (Number.isFinite(Number(raw)) ? Number(raw) : this._value);
      this.sync(true);
      emit(this, 'ui-input', { value: raw === '' ? null : Number(raw) });
    });
    this.input.addEventListener('change', () => {
      const raw = this.input.value;
      this._value = this.clamp(raw === '' ? (Number.isFinite(this.min) ? this.min : 0) : Number(raw));
      this.sync();
      emit(this, 'ui-change', { value: this.value });
    });
    this.sync();
    this.attachFormReset();
  }
  attachFormReset() {
    this._formResetCleanup?.();
    this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
  }
  formResetCallback() {
    this._value = this._defaultValue;
    this.setAttribute('value', String(this._defaultValue));
    this.sync();
    emit(this, 'ui-reset', { value: this.value });
  }
  disconnectedCallback() { this._formResetCleanup?.(); this._formResetCleanup = null; }
  attributeChangedCallback(name) {
    if (!this.input) return;
    if (name === 'value') this._value = this.clamp(Number(this.getAttribute('value')));
    this.sync();
  }
  get min() { return Number(valueAttr(this, 'min', '-Infinity')); }
  get max() { return Number(valueAttr(this, 'max', 'Infinity')); }
  get step() { return Math.max(0.000001, Number(valueAttr(this, 'step', '1')) || 1); }
  get precision() { return clamp(Number(valueAttr(this, 'precision', String((String(this.step).split('.')[1] || '').length))), 0, 8); }
  get value() { return this._value ?? 0; }
  set value(value) { this._value = this.clamp(Number(value)); this.setAttribute('value', String(this._value)); this.sync(); }
  get disabled() { return bool(this, 'disabled'); }
  set disabled(value) { this.toggleAttribute('disabled', !!value); }
  clamp(value) {
    const min = Number(valueAttr(this, 'min', '-Infinity')), max = Number(valueAttr(this, 'max', 'Infinity'));
    const step = Math.max(0.000001, Number(valueAttr(this, 'step', '1')) || 1);
    const precision = clamp(Number(valueAttr(this, 'precision', String((String(step).split('.')[1] || '').length))), 0, 8);
    const safe = Number.isFinite(value) ? value : (Number.isFinite(min) ? min : 0);
    const stepped = Math.round((safe - (Number.isFinite(min) ? min : 0)) / step) * step + (Number.isFinite(min) ? min : 0);
    return Number(clamp(stepped, min, max).toFixed(precision));
  }
  stepBy(direction) {
    if (this.disabled || bool(this, 'readonly')) return;
    this.value = this.value + this.step * direction;
    emit(this, 'ui-input', { value: this.value });
    emit(this, 'ui-change', { value: this.value });
  }
  sync(preserveInput = false) {
    if (!this.input) return;
    this.input.min = valueAttr(this, 'min', '');
    this.input.max = valueAttr(this, 'max', '');
    this.input.step = valueAttr(this, 'step', '1');
    this.input.disabled = this.disabled;
    this.input.readOnly = bool(this, 'readonly');
    this.input.required = bool(this, 'required');
    this.input.setAttribute('aria-label', valueAttr(this, 'label', 'Number'));
    if (!preserveInput) this.input.value = String(this.value);
    this.decrement.disabled = this.disabled || bool(this, 'readonly') || this.value <= this.min;
    this.increment.disabled = this.disabled || bool(this, 'readonly') || this.value >= this.max;
    this.hiddenValue.name = this.disabled ? '' : valueAttr(this, 'name');
    this.hiddenValue.value = preserveInput && this.input.value === '' ? '' : String(this.value);
  }
  focus(options) { this.input?.focus(options); }
  checkValidity() {
    if (this.input) return this.input.checkValidity();
    const value = Number(this.value);
    const required = bool(this, 'required');
    return (!required || this.value !== null) && (!Number.isFinite(this.min) || value >= this.min) && (!Number.isFinite(this.max) || value <= this.max);
  }
  reportValidity() { return this.input?.reportValidity() ?? this.checkValidity(); }
}
define('ui-number-input', UINumberInput);

export class UIOtpInput extends HTMLElement {
  static observedAttributes = ['length', 'value', 'name', 'disabled', 'required', 'mask', 'label', 'inputmode', 'autofocus'];
  connectedCallback() {
    if (this.inputs) { this.attachFormReset(); this.sync(); return; }
    this._value = String(this._value ?? valueAttr(this, 'value'));
    this._defaultValue = this._value;
    this.group = h('div', { class: 'ui-otp-group', role: 'group', 'aria-label': valueAttr(this, 'label', 'Verification code') });
    this.hiddenValue = hiddenField(valueAttr(this, 'name'), this._value);
    this.validityProxy = createValidityProxy(this, valueAttr(this, 'label', 'Verification code'));
    this.replaceChildren(this.group, this.hiddenValue, this.validityProxy);
    this.buildInputs();
    this.attachFormReset();
  }
  attachFormReset() {
    this._formResetCleanup?.();
    this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
  }
  formResetCallback() {
    this.setValue(this._defaultValue, false);
    emit(this, 'ui-reset', { value: this.value });
  }
  disconnectedCallback() { this._formResetCleanup?.(); this._formResetCleanup = null; }
  attributeChangedCallback(name) {
    if (!this.group) return;
    if (name === 'length') this.buildInputs();
    else this.sync();
  }
  get length() { return clamp(Number(valueAttr(this, 'length', '6')), 1, 12); }
  get value() { return this._value || ''; }
  set value(value) { this.setValue(value, false); }
  get disabled() { return bool(this, 'disabled'); }
  set disabled(value) { this.toggleAttribute('disabled', !!value); }
  buildInputs() {
    if (!this.group) return;
    const old = this.value;
    this.inputs = Array.from({ length: this.length }, (_, index) => {
      const input = h('input', { id: uid('ui-otp-digit'), type: 'text', class: 'ui-otp-cell', inputmode: valueAttr(this, 'inputmode', 'numeric'), maxlength: '1', autocomplete: index === 0 ? 'one-time-code' : 'off', 'aria-label': 'Digit ' + (index + 1) + ' of ' + this.length });
      input.addEventListener('input', () => {
        let value = input.value;
        if (valueAttr(this, 'inputmode', 'numeric') === 'numeric') value = value.replace(/\D/g, '');
        input.value = value.slice(-1);
        this._value = this.inputs.map((item) => item.value).join('');
        this.sync();
        emit(this, 'ui-input', { value: this.value });
        if (input.value && this.inputs[index + 1]) this.inputs[index + 1].focus();
        if (this.value.length === this.length) emit(this, 'ui-change', { value: this.value });
      });
      input.addEventListener('keydown', (event) => this.onKey(event, index));
      input.addEventListener('paste', (event) => {
        const text = event.clipboardData?.getData('text') || '';
        if (!text) return;
        event.preventDefault();
        this.setValue(text, true);
      });
      return input;
    });
    this.group.replaceChildren(...this.inputs);
    this.setValue(old, false);
    this.sync();
    if (bool(this, 'autofocus')) this.inputs[0]?.focus();
  }
  setValue(value, notify = false) {
    let next = String(value ?? '');
    if (valueAttr(this, 'inputmode', 'numeric') === 'numeric') next = next.replace(/\D/g, '');
    this._value = next.slice(0, this.length);
    if (this.inputs) this.inputs.forEach((input, index) => { input.value = this._value[index] || ''; });
    this.sync();
    if (notify) {
      emit(this, 'ui-input', { value: this.value });
      if (this.value.length === this.length) emit(this, 'ui-change', { value: this.value });
    }
  }
  onKey(event, index) {
    if (event.key === 'ArrowLeft' && index > 0) { event.preventDefault(); this.inputs[index - 1].focus(); }
    else if (event.key === 'ArrowRight' && index < this.length - 1) { event.preventDefault(); this.inputs[index + 1].focus(); }
    else if (event.key === 'Home') { event.preventDefault(); this.inputs[0].focus(); }
    else if (event.key === 'End') { event.preventDefault(); this.inputs.at(-1).focus(); }
    else if (event.key === 'Backspace' && !this.inputs[index].value && index > 0) { event.preventDefault(); this.inputs[index - 1].value = ''; this.inputs[index - 1].focus(); this._value = this.inputs.map((i) => i.value).join(''); this.sync(); emit(this, 'ui-input', { value: this.value }); }
  }
  sync() {
    if (!this.inputs) return;
    this.inputs.forEach((input, index) => {
      input.disabled = this.disabled;
      input.type = bool(this, 'mask') ? 'password' : 'text';
      input.setAttribute('aria-label', 'Digit ' + (index + 1) + ' of ' + this.length);
    });
    this.group.setAttribute('aria-disabled', String(this.disabled));
    this.hiddenValue.name = this.disabled ? '' : valueAttr(this, 'name');
    this.hiddenValue.value = this.value;
    const valid = this.checkValidity();
    this.group.setAttribute('aria-invalid', String(!valid));
    syncValidityProxy(this.validityProxy, { disabled: this.disabled, required: bool(this, 'required'), value: this.value.length === this.length, valid, message: 'Enter the complete verification code.' });
  }
  checkValidity() { return this.disabled || this.validityProxy?.matches(':disabled') || !bool(this, 'required') || this.value.length === this.length; }
  reportValidity() {
    if (this.checkValidity()) return true;
    this.group?.setAttribute('aria-invalid', 'true'); this.focus();
    emit(this, 'ui-invalid', { value: this.value, reason: 'value-missing' }); return false;
  }
  get required() { return bool(this, 'required'); }
  set required(value) { this.toggleAttribute('required', !!value); }
  focus(options) { (this.inputs || [])[0]?.focus(options); }
}
define('ui-otp-input', UIOtpInput);

const allowedTags = new Set(['p','br','strong','b','em','i','u','h2','h3','ul','ol','li','blockquote','a']);
const dangerousTags = new Set(['script','style','iframe','object','embed','svg','math','template','noscript']);
const XHTML_NAMESPACE = 'http://www.w3.org/1999/xhtml';
const MAX_PASTE_CHARS = 100000;
const selectionObservers = new WeakMap();

const safeEditorHref = (value) => safeHref(value, globalThis.document?.baseURI);

function sanitizeHtml(value, ownerDocument = globalThis.document) {
  if (!ownerDocument?.createElement) return '';
  const template = ownerDocument.createElement('template');
  template.innerHTML = String(value ?? '');
  const clean = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 8) { child.remove(); return; }
      if (child.nodeType !== 1) return;
      const tag = String(child.localName || child.tagName).toLowerCase();
      if (child.namespaceURI !== XHTML_NAMESPACE || dangerousTags.has(tag)) {
        child.remove();
        return;
      }
      if (!allowedTags.has(tag)) {
        clean(child);
        child.replaceWith(...child.childNodes);
        return;
      }
      const href = tag === 'a' ? safeEditorHref(child.getAttribute('href')) : '';
      [...child.attributes].forEach((attribute) => child.removeAttribute(attribute.name));
      if (tag === 'a' && href) {
        child.setAttribute('href', href);
        child.setAttribute('target', '_blank');
        child.setAttribute('rel', 'noopener noreferrer');
      }
      clean(child);
      if (tag === 'a' && !href) child.replaceWith(...child.childNodes);
    });
  };
  clean(template.content);
  return template.innerHTML;
}

function observeRichEditor(editor) {
  const doc = editor.ownerDocument;
  let observer = selectionObservers.get(doc);
  if (!observer) {
    observer = { editors: new Set(), listener: null };
    observer.listener = () => {
      const anchor = doc.getSelection?.()?.anchorNode;
      if (!anchor) return;
      for (const instance of observer.editors) {
        if (instance.editor?.contains(anchor)) {
          instance.saveSelection();
          instance.updateToolbarState();
        }
      }
    };
    doc.addEventListener('selectionchange', observer.listener);
    selectionObservers.set(doc, observer);
  }
  observer.editors.add(editor);
}

function unobserveRichEditor(editor) {
  const doc = editor.ownerDocument;
  const observer = selectionObservers.get(doc);
  if (!observer) return;
  observer.editors.delete(editor);
  if (!observer.editors.size) {
    doc.removeEventListener('selectionchange', observer.listener);
    selectionObservers.delete(doc);
  }
}

export class UIRichTextEditor extends HTMLElement {
  static observedAttributes = ['value', 'placeholder', 'name', 'disabled', 'readonly', 'required', 'label'];
  connectedCallback() {
    if (this.editor) {
      observeRichEditor(this);
      this.attachFormReset();
      this.sync(false);
      return;
    }
    const initial = this._value ?? valueAttr(this, 'value', this.innerHTML);
    this._defaultValue = sanitizeHtml(initial, this.ownerDocument);
    this._savedRange = null;
    this.toolbar = h('div', { class: 'ui-rich-toolbar', role: 'toolbar', 'aria-label': 'Text formatting' });
    [['bold','Bold','B'],['italic','Italic','I'],['underline','Underline','U'],['insertUnorderedList','Bulleted list','•'],['insertOrderedList','Numbered list','1.'],['formatBlock','Heading','H'],['createLink','Link','↗']].forEach(([command, label, glyph], index) => {
      const button = h('button', {
        type: 'button', class: 'ui-rich-tool', title: label, 'aria-label': label,
        tabindex: index === 0 ? '0' : '-1',
        ...( ['bold','italic','underline'].includes(command) ? { 'aria-pressed': 'false' } : {})
      }, h('span', { text: glyph }));
      button.addEventListener('mousedown', (event) => {
        if (event.button === 0) event.preventDefault();
        this.saveSelection();
      });
      button.addEventListener('click', () => {
        if (command === 'formatBlock') this.exec(command, 'h3');
        else if (command === 'createLink') this.openLinkEditor();
        else this.exec(command);
        this.updateToolbarState();
      });
      this.toolbar.append(button);
    });
    this.linkEditor = h('div', { class: 'ui-rich-link-editor', hidden: true });
    this.linkInput = h('input', { type: 'url', class: 'ui-rich-link-input', placeholder: 'https://example.com', 'aria-label': 'Link URL' });
    this.linkApply = h('button', { type: 'button', class: 'ui-rich-link-action', text: 'Apply link' });
    this.linkCancel = h('button', { type: 'button', class: 'ui-rich-link-action', text: 'Cancel' });
    this.linkEditor.append(this.linkInput, this.linkApply, this.linkCancel);
    this.linkApply.addEventListener('click', () => {
      if (this.setLink(this.linkInput.value)) {
        this.linkEditor.hidden = true;
        this.linkInput.value = '';
        this.editor.focus();
      }
    });
    this.linkCancel.addEventListener('click', () => {
      this.linkEditor.hidden = true;
      this.linkInput.value = '';
      this.editor.focus();
    });
    this.linkInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') { event.preventDefault(); this.linkApply.click(); }
      if (event.key === 'Escape') { event.preventDefault(); this.linkCancel.click(); }
    });
    this.toolbar.addEventListener('keydown', (event) => {
      if (!['ArrowRight','ArrowLeft','Home','End'].includes(event.key)) return;
      const buttons = [...this.toolbar.querySelectorAll('.ui-rich-tool:not(:disabled)')];
      const current = buttons.indexOf(this.ownerDocument.activeElement);
      if (current < 0 || !buttons.length) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
        : (current + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
      buttons.forEach((item, index) => { item.tabIndex = index === next ? 0 : -1; });
      buttons[next].focus();
    });

    this.editor = h('div', { class: 'ui-rich-content', contenteditable: 'true', role: 'textbox', 'aria-multiline': 'true', 'aria-label': valueAttr(this, 'label', 'Rich text editor'), 'data-placeholder': valueAttr(this, 'placeholder', 'Write something…') });
    this.editor.innerHTML = this._defaultValue;
    this._lastHtml = this._defaultValue;
    this.hiddenValue = hiddenField(valueAttr(this, 'name'), this.editor.innerHTML);
    this.validityProxy = createValidityProxy(this, valueAttr(this, 'label', 'Rich text editor'));
    this.editor.addEventListener('input', () => { this.saveSelection(); this.sync(true); });
    this.editor.addEventListener('blur', () => emit(this, 'ui-change', { value: this.value }));
    this.editor.addEventListener('mouseup', () => this.saveSelection());
    this.editor.addEventListener('pointerup', () => this.saveSelection());
    this.editor.addEventListener('keyup', () => this.saveSelection());
    this.editor.addEventListener('paste', (event) => this.onPaste(event));
    this.editor.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && ['b','i','u'].includes(event.key.toLowerCase())) {
        event.preventDefault();
        this.exec(({b:'bold',i:'italic',u:'underline'})[event.key.toLowerCase()]);
      }
    });
    observeRichEditor(this);
    this.replaceChildren(this.toolbar, this.linkEditor, this.editor, this.hiddenValue, this.validityProxy);
    this.sync(false);
    this.attachFormReset();
  }
  attachFormReset() {
    this._formResetCleanup?.();
    this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
  }
  formResetCallback() {
    this._value = this._defaultValue;
    this._savedRange = null;
    if (this.editor) { this.editor.innerHTML = this._defaultValue; this._lastHtml = this._defaultValue; }
    this.sync(false);
    emit(this, 'ui-reset', { value: this.value });
  }
  disconnectedCallback() {
    this._formResetCleanup?.();
    this._formResetCleanup = null;
    unobserveRichEditor(this);
    this._savedRange = null;
  }
  attributeChangedCallback(name) {
    if (!this.editor) return;
    if (name === 'value') this.value = this.getAttribute('value') || '';
    else this.sync(false);
  }
  get value() { return this.editor ? (this._lastHtml ?? sanitizeHtml(this.editor.innerHTML, this.ownerDocument)) : sanitizeHtml(this._value || valueAttr(this, 'value'), this.ownerDocument); }
  set value(value) {
    this._value = sanitizeHtml(value, this.ownerDocument);
    this._savedRange = null;
    if (this.editor) { this.editor.innerHTML = this._value; this.sync(false); }
  }
  get readonly() { return bool(this, 'readonly'); }
  get textContentValue() { return this.editor?.textContent || ''; }
  getHTML() { return this.value; }
  saveSelection() {
    const selection = this.ownerDocument.getSelection?.();
    if (!selection?.rangeCount || !this.editor) return false;
    const range = selection.getRangeAt(0);
    if (!this.editor.contains(range.startContainer) || !this.editor.contains(range.endContainer)) return false;
    this._savedRange = range.cloneRange();
    return true;
  }
  restoreSelection() {
    if (!this._savedRange || !this.editor?.contains(this._savedRange.commonAncestorContainer)) return false;
    const selection = this.ownerDocument.getSelection?.();
    if (!selection) return false;
    selection.removeAllRanges();
    selection.addRange(this._savedRange);
    return true;
  }
  onPaste(event) {
    if (this.disabled || this.readonly) { event.preventDefault(); return; }
    const clipboard = event.clipboardData;
    if (!clipboard) return;
    const html = clipboard.getData('text/html');
    const plain = clipboard.getData('text/plain');
    event.preventDefault();
    if ((html || plain).length > MAX_PASTE_CHARS) {
      emit(this, 'ui-paste-rejected', { reason: 'size-limit', maxLength: MAX_PASTE_CHARS });
      return;
    }
    const template = this.ownerDocument.createElement('template');
    const safe = sanitizeHtml(html, this.ownerDocument);
    if (safe) template.innerHTML = safe;
    else template.content.append(this.ownerDocument.createTextNode(plain));
    const selection = this.ownerDocument.getSelection?.();
    let range = selection?.rangeCount ? selection.getRangeAt(0) : null;
    if (!range || !this.editor.contains(range.commonAncestorContainer)) {
      range = this.ownerDocument.createRange();
      range.selectNodeContents(this.editor);
      range.collapse(false);
    }
    range.deleteContents();
    const fragment = template.content;
    const last = fragment.lastChild;
    range.insertNode(fragment);
    if (last) range.setStartAfter(last);
    range.collapse(true);
    selection?.removeAllRanges();
    selection?.addRange(range);
    this.saveSelection();
    this.sync(true);
  }
  setLink(url) {
    const value = safeEditorHref(url);
    if (!value || !this.editor || !this.saveSelection() && !this.restoreSelection()) return false;
    return this.exec('createLink', value);
  }
  exec(command, value) {
    if (this.disabled || this.readonly || !this.editor) return false;
    this.restoreSelection();
    this.editor.focus();
    try {
      // TODO: replace this compatibility fallback with Selection/Range + InputEvent editing commands.
      const result = this.ownerDocument.execCommand(command, false, value) !== false;
      this.saveSelection();
      return result;
    } catch (error) { debugWarn('Rich-text editing command failed.', error); return false; }
  }
  get disabled() { return bool(this, 'disabled'); }
  get required() { return bool(this, 'required'); }
  set required(value) { this.toggleAttribute('required', !!value); }
  checkValidity() { return this.disabled || this.validityProxy?.matches(':disabled') || !bool(this, 'required') || !!this.textContentValue.trim(); }
  reportValidity() {
    if (this.checkValidity()) return true;
    this.editor?.setAttribute('aria-invalid', 'true'); this.editor?.focus();
    emit(this, 'ui-invalid', { value: this.value, reason: 'value-missing' }); return false;
  }
  focus(options) { this.editor?.focus(options); }
  openLinkEditor() {
    this.saveSelection();
    this.linkEditor.hidden = false;
    this.linkInput.focus();
  }
  updateToolbarState() {
    const doc = this.ownerDocument;
    for (const command of ['bold','italic','underline']) {
      const button = this.toolbar.querySelector('[aria-label="' + ({bold:'Bold',italic:'Italic',underline:'Underline'}[command]) + '"]');
      button?.setAttribute('aria-pressed', String(Boolean(doc.queryCommandState?.(command))));
    }
  }
  sync(notify) {
    if (!this.editor) return;
    const blocked = this.disabled || this.readonly;
    this._lastHtml = sanitizeHtml(this.editor.innerHTML, this.ownerDocument);
    this.editor.contentEditable = blocked ? 'false' : 'true';
    this.editor.setAttribute('aria-label', valueAttr(this, 'label', 'Rich text editor'));
    this.editor.setAttribute('aria-disabled', String(this.disabled));
    this.editor.setAttribute('aria-readonly', String(this.readonly));
    this.editor.setAttribute('data-placeholder', valueAttr(this, 'placeholder', 'Write something…'));
    this.toolbar.querySelectorAll('button').forEach((button) => { button.disabled = blocked; });
    this.hiddenValue.name = this.disabled ? '' : valueAttr(this, 'name');
    this.hiddenValue.value = this._lastHtml;
    const valid = this.checkValidity();
    this.editor.setAttribute('aria-invalid', String(!valid));
    syncValidityProxy(this.validityProxy, { disabled: this.disabled, required: bool(this, 'required'), value: !!this.textContentValue.trim(), valid, message: 'Enter some text.' });
    if (notify) emit(this, 'ui-input', { value: this._lastHtml });
  }
}
define('ui-rich-text-editor', UIRichTextEditor);

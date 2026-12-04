import { define, h } from '../core/index.js';

const numberAttr = (element, name, fallback) => {
  const value = Number(element.getAttribute(name));
  return Number.isFinite(value) ? value : fallback;
};
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export class UIProgressRing extends HTMLElement {
  static observedAttributes = ['value', 'max', 'label', 'show-value', 'size', 'thickness'];
  connectedCallback() {
    if (this.track) return;
    this.track = h('span', { class: 'ui-progress-ring__track', 'aria-hidden': 'true' });
    this.valueNode = h('span', { class: 'ui-progress-ring__value' });
    this.track.append(this.valueNode);
    this.caption = h('span', { class: 'ui-progress-ring__label' });
    this.replaceChildren(this.track, this.caption);
    this.sync();
  }
  attributeChangedCallback() { this.sync(); }
  get value() { return numberAttr(this, 'value', 0); }
  set value(value) { this.setAttribute('value', String(value)); }
  get max() { return Math.max(0.000001, numberAttr(this, 'max', 100)); }
  set max(value) { this.setAttribute('max', String(value)); }
  sync() {
    if (!this.track) return;
    const max = this.max, value = clamp(this.value, 0, max);
    const percent = value / max * 100;
    const label = this.getAttribute('label') || 'Progress';
    const size = clamp(numberAttr(this, 'size', 64), 48, 240);
    const thickness = clamp(numberAttr(this, 'thickness', 6), 2, size / 4);
    this.style.setProperty('--ui-progress-size', size + 'px');
    this.style.setProperty('--ui-progress-thickness', thickness + 'px');
    this.track.style.setProperty('--ui-progress-value', percent + '%');
    this.setAttribute('role', 'progressbar');
    this.setAttribute('aria-label', label);
    this.setAttribute('aria-valuemin', '0');
    this.setAttribute('aria-valuemax', String(max));
    this.setAttribute('aria-valuenow', String(value));
    this.valueNode.textContent = this.hasAttribute('show-value') ? Math.round(percent) + '%' : '';
    this.valueNode.hidden = !this.hasAttribute('show-value');
    this.caption.textContent = label;
    this.caption.hidden = !this.hasAttribute('label');
  }
}
define('ui-progress-ring', UIProgressRing);

export class UISparkline extends HTMLElement {
  static observedAttributes = ['label', 'min', 'max', 'stroke-width'];
  connectedCallback() {
    if (this.svg) return;
    this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.svg.setAttribute('class', 'ui-sparkline__svg');
    this.svg.setAttribute('viewBox', '0 0 100 32');
    this.svg.setAttribute('preserveAspectRatio', 'none');
    this.svg.setAttribute('aria-hidden', 'true');
    this.line = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    this.line.setAttribute('class', 'ui-sparkline__line');
    this.line.setAttribute('fill', 'none');
    this.svg.append(this.line);
    this.replaceChildren(this.svg);
    this.sync();
  }
  attributeChangedCallback() { this.sync(); }
  get values() { return [...(this._values || [])]; }
  set values(input) {
    this._values = Array.isArray(input) ? input.map(Number).filter(Number.isFinite) : [];
    this.sync();
  }
  sync() {
    if (!this.svg) return;
    const values = this.values;
    const minAttr = this.hasAttribute('min') ? numberAttr(this, 'min', 0) : values.length ? Math.min(...values) : 0;
    const maxAttr = this.hasAttribute('max') ? numberAttr(this, 'max', 1) : values.length ? Math.max(...values) : 1;
    const min = Math.min(minAttr, maxAttr);
    const max = Math.max(maxAttr, min + 0.000001);
    const points = values.map((value, index) => {
      const x = values.length < 2 ? 50 : index / (values.length - 1) * 96 + 2;
      const y = 28 - (clamp(value, min, max) - min) / (max - min) * 24;
      return x.toFixed(2) + ',' + y.toFixed(2);
    }).join(' ');
    this.line.setAttribute('points', points);
    this.line.setAttribute('stroke-width', String(clamp(numberAttr(this, 'stroke-width', 2), 1, 5)));
    const label = this.getAttribute('label') || 'Trend';
    this.setAttribute('role', 'img');
    this.setAttribute('aria-label', values.length ? label + ': ' + values.join(', ') : label + ': no data');
  }
}
define('ui-sparkline', UISparkline);

export class UIStatCard extends HTMLElement {
  static observedAttributes = ['label', 'value', 'description', 'trend', 'trend-label'];
  connectedCallback() {
    if (this.content) return;
    this.content = h('div', { class: 'ui-stat-card__content' });
    this.labelNode = h('span', { class: 'ui-stat-card__label' });
    this.valueNode = h('strong', { class: 'ui-stat-card__value' });
    this.descriptionNode = h('span', { class: 'ui-stat-card__description' });
    this.trendNode = h('span', { class: 'ui-stat-card__trend' });
    this.content.append(this.labelNode, this.valueNode, this.descriptionNode);
    this.replaceChildren(this.content, this.trendNode);
    this.sync();
  }
  attributeChangedCallback() { this.sync(); }
  get value() { return this.getAttribute('value') || ''; }
  set value(value) { this.setAttribute('value', String(value ?? '')); }
  sync() {
    if (!this.content) return;
    this.labelNode.textContent = this.getAttribute('label') || '';
    this.valueNode.textContent = this.value;
    this.descriptionNode.textContent = this.getAttribute('description') || '';
    this.descriptionNode.hidden = !this.descriptionNode.textContent;
    const trend = this.getAttribute('trend'), trendLabel = this.getAttribute('trend-label') || '';
    this.trendNode.textContent = [trendLabel, trend].filter(Boolean).join(' ');
    this.trendNode.hidden = !this.trendNode.textContent;
    this.trendNode.dataset.direction = trend === 'up' || trend === 'down' ? trend : 'neutral';
  }
}
define('ui-stat-card', UIStatCard);

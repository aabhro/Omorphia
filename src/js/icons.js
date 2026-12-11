import { ICONS, ALIASES, LUCIDE_VERSION } from './icon-data.js';
import { define } from './core/index.js';

const ICON_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SVG_TAGS = new Set(['path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse', 'g']);
const SVG_ATTRIBUTES = new Set([
  'd', 'cx', 'cy', 'r', 'rx', 'ry', 'x', 'y', 'x1', 'x2', 'y1', 'y2',
  'width', 'height', 'points', 'transform', 'fill', 'fill-rule', 'clip-rule',
  'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray',
  'stroke-dashoffset', 'opacity', 'fill-opacity', 'stroke-opacity'
]);
const registry = new Map(Object.entries(ICONS));
const pending = new Map();
const failed = new Set();
const queue = [];
const MAX_CONCURRENT_ICON_LOADS = 4;
let activeLoads = 0;

const validName = (name) => typeof name === 'string' && ICON_NAME.test(name);
const resolve = (name) => Object.hasOwn(ALIASES, name) ? ALIASES[name] : name;

function sanitizeSvgInner(markup) {
  const Parser = globalThis.DOMParser;
  if (typeof Parser !== 'function') throw new Error('DOMParser is required to register SVG icons.');
  const source = String(markup ?? '').trim();
  const svgSource = /^<svg\b/i.test(source) ? source : '<svg xmlns="http://www.w3.org/2000/svg">' + source + '</svg>';
  const parsed = new Parser().parseFromString(svgSource, 'image/svg+xml');
  if (parsed.querySelector('parsererror') || parsed.documentElement.localName !== 'svg') {
    throw new TypeError('Invalid SVG icon markup.');
  }
  const root = parsed.documentElement;
  for (const element of [...root.querySelectorAll('*')]) {
    if (!SVG_TAGS.has(element.localName)) {
      element.remove();
      continue;
    }
    for (const attribute of [...element.attributes]) {
      const name = attribute.name.toLowerCase();
      if (!SVG_ATTRIBUTES.has(name) || ((name === 'fill' || name === 'stroke') && /url\\s*\\(/i.test(attribute.value))) {
        element.removeAttribute(attribute.name);
      }
    }
  }
  return root.innerHTML;
}

function refreshElements(name) {
  if (typeof document === 'undefined') return;
  document.querySelectorAll('ui-icon').forEach((element) => {
    if (element.getAttribute('name') === name) element.render?.();
  });
}

function enqueue(task) {
  return new Promise((resolveTask) => {
    queue.push({ task, resolve: resolveTask });
    pumpQueue();
  });
}

function pumpQueue() {
  while (activeLoads < MAX_CONCURRENT_ICON_LOADS && queue.length) {
    const item = queue.shift();
    activeLoads += 1;
    Promise.resolve().then(item.task).then(item.resolve, () => item.resolve(false)).finally(() => {
      activeLoads -= 1;
      pumpQueue();
    });
  }
}

export function svgFor(name) {
  if (!validName(name)) return '';
  const inner = registry.get(resolve(name));
  return inner ? '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + inner + '</svg>' : '';
}

export function icon(name, size) {
  const el = document.createElement('ui-icon');
  if (validName(name)) el.setAttribute('name', name);
  if (size) el.style.setProperty('--ui-icon-size', typeof size === 'number' ? size + 'px' : size);
  return el;
}

export const config = { cdn: 'https://cdn.jsdelivr.net/npm/lucide-static@' + LUCIDE_VERSION + '/icons/' };

export const icons = {
  has(name) { return validName(name) && registry.has(resolve(name)); },
  register(name, markup) {
    if (!validName(name)) throw new TypeError('Icon names must be lowercase kebab-case.');
    const canonical = resolve(name);
    registry.set(canonical, sanitizeSvgInner(markup));
    failed.delete(canonical);
    refreshElements(name);
    if (canonical !== name) refreshElements(canonical);
  },
  registerAll(map) { Object.entries(map || {}).forEach(([name, markup]) => icons.register(name, markup)); },
  load(name) {
    if (!validName(name)) return Promise.resolve(false);
    const canonical = resolve(name);
    if (registry.has(canonical) || failed.has(canonical)) return Promise.resolve(registry.has(canonical));
    if (!pending.has(canonical)) {
      pending.set(canonical, enqueue(async () => {
        try {
          const response = await fetch(config.cdn + canonical + '.svg', { redirect: 'error' });
          if (!response.ok) throw new Error('Icon request failed: ' + response.status);
          icons.register(canonical, await response.text());
          return true;
        } catch (error) {
          failed.add(canonical);
          if (globalThis.Omorphia?.config?.debug) console.warn('[omorphia] Icon load failed:', canonical, error);
          return false;
        }
      }).finally(() => pending.delete(canonical)));
    }
    return pending.get(canonical);
  }
};

class UIIcon extends HTMLElement {
  static observedAttributes = ['name', 'size', 'stroke', 'label'];
  connectedCallback() { this.render(); }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  render() {
    const name = this.getAttribute('name');
    if (!validName(name)) { this.replaceChildren(); return; }
    const size = this.getAttribute('size');
    if (size) this.style.setProperty('--ui-icon-size', /^\d+$/.test(size) ? size + 'px' : size);
    const stroke = this.getAttribute('stroke');
    if (stroke) this.style.setProperty('--ui-icon-stroke', stroke);
    const label = this.getAttribute('label');
    if (label) {
      this.setAttribute('role', 'img');
      this.setAttribute('aria-label', label);
      this.removeAttribute('aria-hidden');
    } else {
      this.setAttribute('aria-hidden', 'true');
      this.removeAttribute('role');
      this.removeAttribute('aria-label');
    }
    const svg = svgFor(name);
    if (svg) this.innerHTML = svg;
    else { this.replaceChildren(); icons.load(name); }
  }
}
define('ui-icon', UIIcon);
export { UIIcon };

# ui-chart

**Purpose:** Accessible SVG line, area, and bar chart with tabular data.

**Source:** [`src/js/components/data-widgets.js`](../../src/js/components/data-widgets.js)  
**Verified inventory:** [AI/COMPONENT-CATALOG.md](../../AI/COMPONENT-CATALOG.md)

## Import

```js
import { UIChart } from 'omorphia/components/data-widgets';
```

The complete browser bundle also registers this element. Use version-pinned CDN assets for browser delivery.

## Markup

```html
<ui-chart id="chart" label="Weekly visits"></ui-chart>
<script>
const chart = document.querySelector("#chart");
chart.series = [{ key: "visits", label: "Visits" }];
chart.data = [{ label: "Mon", visits: 12 }, { label: "Tue", visits: 18 }];
</script>
```

## Properties and TypeScript

```ts
export class UIChart extends HTMLElement { data: Array<ChartDatum | number>; series: ChartSeries[]; type: 'line' | 'bar' | 'area'; }
```

## Attributes

`type`, `label`, `height`, `locale`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

No direct custom event emission was found in this class body.

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Exact event detail is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain browser keyboard behavior.

## Accessibility

**Internal roles:** `img`

**ARIA attributes:** `aria-label`

Preserve accessible names, status, focus, disabled, and invalid states when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders.

See [THEME-TOKENS.md](../../THEME-TOKENS.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-chart id="chart" label="Weekly visits"></ui-chart>
<script>
const chart = document.querySelector("#chart");
chart.series = [{ key: "visits", label: "Visits" }];
chart.data = [{ label: "Mon", visits: 12 }, { label: "Tue", visits: 18 }];
</script>
```

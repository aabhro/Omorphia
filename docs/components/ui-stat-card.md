# ui-stat-card

**Purpose:** Metric, context, and optional trend.

**Source:** [`src/js/components/data-visualization.js`](../../src/js/components/data-visualization.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIStatCard } from 'omorphia/components/data-visualization';
```

The complete browser bundle also registers this element. Use version-pinned CDN assets for browser delivery.

## Markup

```html
<ui-stat-card value="1,284"></ui-stat-card>
```

## Properties and TypeScript

```ts
export class UIStatCard extends HTMLElement { value: string; }
```

## Attributes

`label`, `value`, `description`, `trend`, `trend-label`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

No direct custom event emission was found in this class body.

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Exact event detail is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain browser keyboard behavior.

## Accessibility

**Internal roles:** No explicit internal role literal was found in this class body.

**ARIA attributes:** No explicit aria-* attribute literal was found in this class body.

Preserve accessible names, status, focus, disabled, and invalid states when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-stat-card value="1,284"></ui-stat-card>
```

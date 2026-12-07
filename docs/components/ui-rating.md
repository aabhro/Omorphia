# ui-rating

**Purpose:** Numeric and star rating with optional half steps.

**Source:** [`src/js/components/advanced-data.js`](../../src/js/components/advanced-data.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIRating } from 'omorphia/components/advanced-data';
```

The complete browser bundle also registers this element. Use version-pinned CDN assets for browser delivery.

## Markup

```html
<ui-rating name="score" label="Rate this item" value="4" max="5"></ui-rating>
```

## Properties and TypeScript

```ts
export class UIRating extends HTMLElement { value: number; readonly max: number; readonly disabled: boolean; setValue(value: number, notify?: boolean): boolean; }
```

## Attributes

`value`, `max`, `step`, `allow-half`, `show-value`, `disabled`, `readonly`, `label`, `name`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-reset`, `ui-input`, `ui-change`

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Exact event detail is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

`ArrowRight`, `ArrowUp`, `ArrowLeft`, `ArrowDown`, `Home`, `End`

## Accessibility

**Internal roles:** `radiogroup`, `radio`

**ARIA attributes:** `aria-label`, `aria-live`, `aria-checked`, `aria-pressed`, `aria-disabled`, `aria-readonly`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-valuetext`

Preserve accessible names, status, focus, disabled, and invalid states when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-rating name="score" label="Rate this item" value="4" max="5"></ui-rating>
```

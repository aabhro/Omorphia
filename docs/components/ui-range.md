# ui-range

**Purpose:** Range slider.

**Source:** [`src/js/components/form-controls.js`](../../src/js/components/form-controls.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIRange } from 'omorphia/components/form-controls';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-range name="volume" label="Volume" min="0" max="100" value="40"></ui-range>
```

## Properties and TypeScript

```ts
export class UIRange extends HTMLElement { value:number; disabled:boolean; }
```

## Attributes

`min`, `max`, `step`, `value`, `disabled`, `name`, `label`

The source's `observedAttributes` list is authoritative. Programmatic properties and methods are listed in the TypeScript declaration.

## Events

`ui-reset`, `ui-input`, `ui-cancel`, `ui-change`

Shared Omorphia events bubble and are composed by default. Only vetoable events opt into cancellation. The exact detail payload is component-specific and is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

`ArrowRight`, `ArrowUp`, `ArrowLeft`, `ArrowDown`, `PageUp`, `PageDown`, `Home`, `End`

## Accessibility

**Internal roles:** `slider`

**ARIA attributes:** `aria-label`, `aria-valuemin`, `aria-valuemax`, `aria-hidden`, `aria-valuenow`, `aria-disabled`

Keep labels, required/invalid states, focus, and disabled behavior intact when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and have no visible exterior border. Inputs and buttons keep restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and the component styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-range name="volume" label="Volume" min="0" max="100" value="40"></ui-range>
```

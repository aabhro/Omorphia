# ui-checkbox

**Purpose:** Checkbox.

**Source:** [`src/js/components/form-controls.js`](../../src/js/components/form-controls.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UICheckbox } from 'omorphia/components/form-controls';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-checkbox name="updates" value="yes" label="Send me updates"></ui-checkbox>
```

## Properties and TypeScript

```ts
export class UICheckbox extends HTMLElement { checked:boolean; disabled:boolean; required:boolean; checkValidity():boolean; reportValidity():boolean; focus(options?:FocusOptions):void; }
```

## Attributes

`checked`, `disabled`, `name`, `value`, `label`, `required`

The source's `observedAttributes` list is authoritative. Programmatic properties and methods are listed in the TypeScript declaration.

## Events

`ui-reset`, `ui-invalid`, `ui-input`, `ui-change`

Shared Omorphia events bubble and are composed by default. Only vetoable events opt into cancellation. The exact detail payload is component-specific and is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

`ArrowLeft`, `ArrowUp`

## Accessibility

**Internal roles:** No explicit internal role literal was found in this class body.

**ARIA attributes:** `aria-checked`, `aria-label`, `aria-hidden`, `aria-disabled`, `aria-required`, `aria-invalid`

Keep labels, required/invalid states, focus, and disabled behavior intact when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and have no visible exterior border. Inputs and buttons keep restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and the component styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-checkbox name="updates" value="yes" label="Send me updates"></ui-checkbox>
```

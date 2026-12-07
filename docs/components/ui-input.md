# ui-input

**Purpose:** Custom text-like field.

**Source:** [`src/js/components/form-controls.js`](../../src/js/components/form-controls.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIInput } from 'omorphia/components/form-controls';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-input name="email" type="email" label="Email address" required placeholder="you@example.com"></ui-input>
```

## Properties and TypeScript

```ts
export class UIInput extends HTMLElement { value:string; disabled:boolean; required:boolean; focus(options?:FocusOptions):void; select():void; checkValidity():boolean; reportValidity():boolean; }
```

## Attributes

`type`, `value`, `placeholder`, `name`, `disabled`, `readonly`, `required`, `clearable`, `size`, `label`, `autocomplete`, `icon`, `min`, `max`, `minlength`, `maxlength`, `pattern`, `step`, `multiple`, `inputmode`

The source's `observedAttributes` list is authoritative. Programmatic properties and methods are listed in the TypeScript declaration.

## Events

- `ui-input`: `{ value, input }` while the value is edited.
- `ui-change`: `{ value, input }` when the native field changes.
- `ui-reset`: `{ value }` after its owning form resets.

Shared Omorphia events bubble and are composed by default. Only vetoable events opt into cancellation.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain their browser keyboard behavior.

## Accessibility

**Internal roles:** No explicit internal role literal was found in this class body.

**ARIA attributes:** `aria-label`

Keep labels, required/invalid states, focus, and disabled behavior intact when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and have no visible exterior border. Inputs and buttons keep restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and the component styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-input name="email" type="email" label="Email address" required placeholder="you@example.com"></ui-input>
```

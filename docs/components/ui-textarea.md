# ui-textarea

**Purpose:** Custom multiline text field.

**Source:** [`src/js/components/form-controls.js`](../../src/js/components/form-controls.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UITextarea } from 'omorphia/components/form-controls';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-textarea name="notes" label="Notes" rows="4" placeholder="Write a note"></ui-textarea>
```

## Properties and TypeScript

```ts
export class UITextarea extends HTMLElement { value:string; disabled:boolean; required:boolean; focus(options?:FocusOptions):void; checkValidity():boolean; reportValidity():boolean; }
```

## Attributes

`value`, `placeholder`, `name`, `disabled`, `readonly`, `required`, `rows`, `minlength`, `maxlength`, `resize`, `label`, `auto-grow`

The source's `observedAttributes` list is authoritative. Programmatic properties and methods are listed in the TypeScript declaration.

## Events

`ui-input`, `ui-change`, `ui-reset`

Shared Omorphia events bubble and are composed by default. Only vetoable events opt into cancellation. The exact detail payload is component-specific and is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain their browser keyboard behavior.

## Accessibility

**Internal roles:** No explicit internal role literal was found in this class body.

**ARIA attributes:** `aria-label`, `aria-live`

Keep labels, required/invalid states, focus, and disabled behavior intact when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and have no visible exterior border. Inputs and buttons keep restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and the component styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-textarea name="notes" label="Notes" rows="4" placeholder="Write a note"></ui-textarea>
```

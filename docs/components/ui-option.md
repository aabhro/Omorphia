# ui-option

**Purpose:** Option definition used by `ui-select`.

**Source:** [`src/js/components/select.js`](../../src/js/components/select.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIOption } from 'omorphia/components/select';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-select name="region" label="Region"><ui-option value="eu">Europe</ui-option></ui-select>
```

## Properties and TypeScript

```ts
export class UIOption extends HTMLElement { readonly value:string; readonly label:string; disabled:boolean; }
```

## Attributes

`value`, `label`, `description`, `disabled`, `selected`, `icon`

The source's `observedAttributes` list is authoritative. Programmatic properties and methods are listed in the TypeScript declaration.

## Events

No direct custom event emission was found in this class body.

Shared Omorphia events bubble and are composed by default. Only vetoable events opt into cancellation. The exact detail payload is component-specific and is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain their browser keyboard behavior.

## Accessibility

**Internal roles:** No explicit internal role literal was found in this class body.

**ARIA attributes:** No explicit aria-* attribute literal was found in this class body.

Keep labels, required/invalid states, focus, and disabled behavior intact when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and have no visible exterior border. Inputs and buttons keep restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and the component styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-select name="region" label="Region"><ui-option value="eu">Europe</ui-option></ui-select>
```

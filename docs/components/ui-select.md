# ui-select

**Purpose:** Custom single/multiple select.

**Source:** [`src/js/components/select.js`](../../src/js/components/select.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UISelect } from 'omorphia/components/select';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-select name="region" label="Region" placeholder="Choose a region"><ui-option value="eu">Europe</ui-option><ui-option value="apac">Asia Pacific</ui-option></ui-select>
```

## Properties and TypeScript

```ts
export class UISelect extends HTMLElement { value:string|string[]; disabled:boolean; focus(options?:FocusOptions):void; choose(option:UIOption):void; checkValidity():boolean; reportValidity():boolean; }
```

## Attributes

`value`, `placeholder`, `disabled`, `multiple`, `searchable`, `name`, `label`, `placement`, `required`

The source's `observedAttributes` list is authoritative. Programmatic properties and methods are listed in the TypeScript declaration.

## Events

`ui-input`, `ui-change`, `ui-invalid`, `ui-reset`

Shared Omorphia events bubble and are composed by default. Only vetoable events opt into cancellation. The exact detail payload is component-specific and is defined at the source dispatch.

## Slots

`trigger`

## Keyboard behavior

`ArrowUp`, `ArrowDown`, `Home`, `End`, `Escape`, `Tab`

## Accessibility

**Internal roles:** `presentation`, `listbox`, `option`

**ARIA attributes:** `aria-label`, `aria-hidden`, `aria-disabled`, `aria-required`, `aria-invalid`, `aria-haspopup`, `aria-expanded`, `aria-multiselectable`, `aria-selected`

Keep labels, required/invalid states, focus, and disabled behavior intact when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and have no visible exterior border. Inputs and buttons keep restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and the component styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-select name="region" label="Region" placeholder="Choose a region"><ui-option value="eu">Europe</ui-option><ui-option value="apac">Asia Pacific</ui-option></ui-select>
```

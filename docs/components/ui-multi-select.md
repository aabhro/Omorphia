# ui-multi-select

**Purpose:** Grouped multi-choice with removable tags.

**Source:** [`src/js/components/advanced-inputs.js`](../../src/js/components/advanced-inputs.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIMultiSelect } from 'omorphia/components/advanced-inputs';
```

The full browser bundle also registers this element. Use pinned CDN assets for browser delivery.

## Markup

```html
<ui-multi-select name="topics" label="Topics"><ui-option value="design">Design</ui-option><ui-option value="engineering">Engineering</ui-option></ui-multi-select>
```

## Properties and TypeScript

```ts
export class UIMultiSelect extends UISelect { removeValue(value: string): boolean; }
```

## Attributes

`value`, `placeholder`, `disabled`, `multiple`, `searchable`, `name`, `label`, `placement`, `required`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-input`, `ui-change`, `ui-invalid`, `ui-reset`

Shared component events bubble and are composed by default. Only vetoable actions are cancelable. Event details are component-specific and are defined at the source dispatch.

## Slots

`trigger`

## Keyboard behavior

`ArrowUp`, `ArrowDown`, `Home`, `End`, `Escape`, `Tab`

## Accessibility

**Internal roles:** `presentation`, `option`, `listbox`

**ARIA attributes:** `aria-label`, `aria-selected`, `aria-hidden`, `aria-disabled`, `aria-required`, `aria-invalid`, `aria-haspopup`, `aria-expanded`, `aria-multiselectable`

Preserve accessible names, descriptions, focus, disabled, and invalid states when composing this component.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque with no visible exterior border. Input controls use restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-multi-select name="topics" label="Topics"><ui-option value="design">Design</ui-option><ui-option value="engineering">Engineering</ui-option></ui-multi-select>
```

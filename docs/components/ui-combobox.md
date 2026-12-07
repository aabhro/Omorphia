# ui-combobox

**Purpose:** Searchable local/async selection and value creation.

**Source:** [`src/js/components/advanced-inputs.js`](../../src/js/components/advanced-inputs.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UICombobox } from 'omorphia/components/advanced-inputs';
```

The full browser bundle also registers this element. Use pinned CDN assets for browser delivery.

## Markup

```html
<ui-combobox name="city" label="City" placeholder="Search cities"></ui-combobox>
```

## Properties and TypeScript

```ts
export class UICombobox extends HTMLElement { data: ComboboxOption[]; source: ((query: string, signal: AbortSignal) => Promise<ComboboxOption[]>) | null; value: string; disabled: boolean; required: boolean; search(query: string): Promise<void>; choose(item: ComboboxOption): void; create(label: string): void; close(): void; focus(options?: FocusOptions): void; checkValidity(): boolean; reportValidity(): boolean; }
```

## Attributes

`value`, `name`, `disabled`, `placeholder`, `allow-create`, `min-chars`, `label`, `required`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-reset`, `ui-input`, `ui-error`, `ui-change`, `ui-create`

Shared component events bubble and are composed by default. Only vetoable actions are cancelable. Event details are component-specific and are defined at the source dispatch.

## Slots

`trigger`

## Keyboard behavior

`ArrowDown`, `Escape`, `Enter`, `ArrowUp`, `Home`, `End`

## Accessibility

**Internal roles:** `listbox`, `option`

**ARIA attributes:** `aria-label`, `aria-expanded`, `aria-selected`

Preserve accessible names, descriptions, focus, disabled, and invalid states when composing this component.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque with no visible exterior border. Input controls use restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-combobox name="city" label="City" placeholder="Search cities"></ui-combobox>
```

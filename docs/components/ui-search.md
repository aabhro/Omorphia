# ui-search

**Purpose:** Search with local/async suggestions.

**Source:** [`src/js/components/search.js`](../../src/js/components/search.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UISearch } from 'omorphia/components/search';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-search placeholder="Search projects" label="Search projects"></ui-search>
```

## Properties and TypeScript

```ts
export class UISearch extends HTMLElement { data: unknown[]; value: string; clear(): void; }
```

## Attributes

`placeholder`, `value`, `loading`, `name`

The source's `observedAttributes` list is authoritative. Programmatic properties and methods are listed in the TypeScript declaration.

## Events

`ui-clear`, `ui-input`, `ui-select`, `ui-submit`

Shared Omorphia events bubble and are composed by default. Only vetoable events opt into cancellation. The exact detail payload is component-specific and is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain their browser keyboard behavior.

## Accessibility

**Internal roles:** `combobox`, `listbox`, `option`

**ARIA attributes:** `aria-autocomplete`, `aria-expanded`, `aria-controls`, `aria-hidden`, `aria-label`, `aria-live`, `aria-selected`, `aria-activedescendant`

Keep labels, required/invalid states, focus, and disabled behavior intact when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and have no visible exterior border. Inputs and buttons keep restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and the component styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-search placeholder="Search projects" label="Search projects"></ui-search>
```

# ui-virtual-list

**Purpose:** A fixed-row virtualized listbox that renders only the visible window plus overscan for large flat datasets.

**Source:** [`src/js/components/workflow-components.js`](../../src/js/components/workflow-components.js)  
**Verified inventory:** [AI/COMPONENT-CATALOG.md](../../AI/COMPONENT-CATALOG.md)

## Import

```js
import { UIVirtualList } from 'omorphia/components/workflow-components';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-virtual-list id="results" height="320" item-height="40" label="Results"></ui-virtual-list>
```

## Properties and TypeScript

```ts
export class UIVirtualList<T = unknown> extends HTMLElement {
  items: T[];
  renderItem?: (item: T, index: number) => Node | string;
  itemHeight: number; overscan: number;
  readonly activeIndex: number; readonly selectedIndex: number;
  scrollToIndex(index: number): boolean; select(index: number): boolean;
}
```

## Attributes

`height`, `item-height`, `overscan`, `label`, `disabled`

The source's `observedAttributes` list is authoritative.

## Events

`ui-active` and `ui-select` carry `{ index, item }`.

Shared Omorphia events bubble and are composed by default. Event details are component-specific.

## Slots

No named slots. Assign data through `items` and optionally supply `renderItem(item, index)`.

## Keyboard behavior

Arrow Up/Down moves the active row. Home/End moves to the first/last item. Enter or Space selects the active item.

## Accessibility

The viewport uses `role=listbox`; rendered rows use `role=option`, `aria-selected`, `aria-posinset`, and `aria-setsize`. The active row is exposed through `aria-activedescendant`.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders and respect reduced motion.

See [THEME-TOKENS.md](../../THEME-TOKENS.md) and the styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-virtual-list id="results" height="320" item-height="40" label="Results"></ui-virtual-list>
```

This component uses fixed row heights. It is not a variable-height list or a two-dimensional grid.

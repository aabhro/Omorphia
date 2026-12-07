# ui-context-menu

**Purpose:** Pointer and keyboard context menu on a target.

**Source:** [`src/js/components/navigation.js`](../../src/js/components/navigation.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIContextMenu } from 'omorphia/components/navigation';
```

The complete browser bundle also registers this element. Use version-pinned CDN assets for browser delivery.

## Markup

```html
<div id="target" tabindex="0">Right-click this item</div><ui-context-menu for="#target"><ui-menu-item value="rename" label="Rename"></ui-menu-item></ui-context-menu>
```

## Properties and TypeScript

```ts
export class UIContextMenu extends HTMLElement { readonly open: boolean; readonly items: HTMLElement[]; openAt(x: number, y: number, origin?: HTMLElement): boolean; hide(): void; }
```

## Attributes

`for`, `label`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-open`, `ui-close`, `ui-select`

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Exact event detail is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

`F10`, `ContextMenu`, `ArrowDown`, `ArrowUp`, `Home`, `End`

## Accessibility

**Internal roles:** `menu`

**ARIA attributes:** `aria-label`, `aria-haspopup`, `aria-controls`, `aria-expanded`

Preserve accessible names, status, focus, disabled, and invalid states when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<div id="target" tabindex="0">Right-click this item</div><ui-context-menu for="#target"><ui-menu-item value="rename" label="Rename"></ui-menu-item></ui-context-menu>
```

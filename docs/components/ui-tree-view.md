# ui-tree-view

**Purpose:** Expandable, selectable hierarchy with drag/drop.

**Source:** [`src/js/components/advanced-data.js`](../../src/js/components/advanced-data.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UITreeView } from 'omorphia/components/advanced-data';
```

The complete browser bundle also registers this element. Use version-pinned CDN assets for browser delivery.

## Markup

```html
<ui-tree-view id="tree"></ui-tree-view>
<script>document.querySelector("#tree").data = [{ id: "root", label: "Workspace", children: [{ id: "docs", label: "Documents" }] }];</script>
```

## Properties and TypeScript

```ts
export class UITreeView extends HTMLElement { data: TreeNode[]; expanded: string[]; value: string[]; readonly maxVisibleNodes: number; visibleNodes(): Array<{ node: TreeNode; parent: TreeNode | null; siblings: TreeNode[]; depth: number; index: number }>; find(id: string): { node: TreeNode; parent: TreeNode | null; siblings: TreeNode[] } | null; toggle(id: string): void; select(id: string): boolean; move(sourceId: string, targetId: string): boolean; focus(options?: FocusOptions): void; }
```

## Attributes

`selectable`, `multiple`, `drag-drop`, `label`, `max-visible-nodes`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-expand`, `ui-change`, `ui-selection-change`, `ui-move`, `ui-activate`

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Exact event detail is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

`ArrowDown`, `ArrowUp`, `Home`, `End`, `ArrowRight`, `ArrowLeft`, ` `, `Enter`

## Accessibility

**Internal roles:** `tree`, `treeitem`, `group`

**ARIA attributes:** `aria-label`, `aria-level`, `aria-selected`, `aria-expanded`, `aria-disabled`, `aria-multiselectable`

Preserve accessible names, status, focus, disabled, and invalid states when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-tree-view id="tree"></ui-tree-view>
<script>document.querySelector("#tree").data = [{ id: "root", label: "Workspace", children: [{ id: "docs", label: "Documents" }] }];</script>
```

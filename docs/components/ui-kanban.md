# ui-kanban

**Purpose:** Keyboard- and drag-operable task board.

**Source:** [`src/js/components/data-widgets.js`](../../src/js/components/data-widgets.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIKanban } from 'omorphia/components/data-widgets';
```

The complete browser bundle also registers this element. Use version-pinned CDN assets for browser delivery.

## Markup

```html
<ui-kanban id="board"></ui-kanban>
<script>
document.querySelector("#board").data = [{ id: "todo", title: "To do", items: [{ id: "one", title: "Review" }] }, { id: "done", title: "Done", items: [] }];
</script>
```

## Properties and TypeScript

```ts
export class UIKanban extends HTMLElement { data: KanbanColumn[]; moveCard(cardId: string, targetColumnId: string, targetIndex?: number): boolean; }
```

## Attributes

`label`, `empty-label`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-move`

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Exact event detail is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain browser keyboard behavior.

## Accessibility

**Internal roles:** `list`, `listitem`, `group`, `status`

**ARIA attributes:** `aria-label`

Preserve accessible names, status, focus, disabled, and invalid states when composing this element.

Columns and cards use transparent surfaces without card-like outlines. A quiet column divider preserves grouping. Cards use a subtle hover surface, while move actions become clearer on hover or keyboard focus. Successful moves animate with a short FLIP transition; the animation is skipped when reduced motion is requested. Dragging lowers the source card's opacity without adding a drop-zone panel.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-kanban id="board"></ui-kanban>
<script>
document.querySelector("#board").data = [{ id: "todo", title: "To do", items: [{ id: "one", title: "Review" }] }, { id: "done", title: "Done", items: [] }];
</script>
```

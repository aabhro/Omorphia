# ui-data-table

**Purpose:** Sortable, filterable, paginated data table.

**Source:** [`src/js/components/advanced-data.js`](../../src/js/components/advanced-data.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIDataTable } from 'omorphia/components/advanced-data';
```

The complete browser bundle also registers this element. Use version-pinned CDN assets for browser delivery.

## Markup

```html
<ui-data-table id="table"></ui-data-table>
<script>
const table = document.querySelector("#table");
table.columns = [{ key: "name", label: "Name" }, { key: "status", label: "Status" }];
table.data = [{ name: "API", status: "Ready" }];
</script>
```

## Properties and TypeScript

```ts
export interface DataTableColumn<T = Record<string, unknown>> {
  key: keyof T | string;
  label?: string;
  sortable?: boolean;
  sortValue?: (row: T) => string | number | boolean | Date | null;
  format?: (value: unknown, row: T) => string | number | Node;
}

export class UIDataTable<T = Record<string, unknown>> extends HTMLElement {
  data: T[];
  columns: DataTableColumn<T>[];
  readonly page: number;
  readonly pageSize: number;
  readonly selectedRows: T[];
  readonly rowKey: string;
  go(page: number): void;
  setFilter(query: string): void;
  setColumnVisible(key: string, visible: boolean): boolean;
}
```

## Attributes

`page-size`, `page`, `sortable`, `filterable`, `selectable`, `empty-label`, `row-key`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-page`, `ui-invalid`, `ui-sort`, `ui-selection-change`

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Exact event detail is defined at the source dispatch.

## Slots

No named slots are declared by this component.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain browser keyboard behavior.

## Accessibility

**Internal roles:** No explicit internal role literal was found in this class body.

**ARIA attributes:** `aria-live`, `aria-sort`

Preserve accessible names, status, focus, disabled, and invalid states when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-data-table id="table"></ui-data-table>
<script>
const table = document.querySelector("#table");
table.columns = [{ key: "name", label: "Name" }, { key: "status", label: "Status" }];
table.data = [{ name: "API", status: "Ready" }];
</script>
```

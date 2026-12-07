# ui-activity-feed

**Purpose:** A bounded in-memory activity log with semantic list entries and polite live updates.

**Source:** [`src/js/components/workflow-components.js`](../../src/js/components/workflow-components.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIActivityFeed, type ActivityItem } from 'omorphia/components/workflow-components';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-activity-feed id="activity" label="Recent activity"></ui-activity-feed>
```

## Properties and TypeScript

```ts
export interface ActivityItem {
  id?: string; title: string; description?: string; actor?: string;
  time?: string; datetime?: string; status?: string; icon?: string;
}
export class UIActivityFeed extends HTMLElement {
  items: ActivityItem[]; readonly maxItems: number;
  add(item: ActivityItem): boolean; removeItem(id: string): boolean; clear(): boolean;
}
```

## Attributes

`label`, `max-items`

The source's `observedAttributes` list is authoritative.

## Events

`ui-add` carries `{ item }` after an item is added.

Shared Omorphia events bubble and are composed by default. Event details are component-specific.

## Slots

No named slots. Assign `items` or call `add(item)`.

## Keyboard behavior

Entries are read as a chronological log. The feed does not add a bespoke keyboard navigation model.

## Accessibility

The list uses `role=log`, `aria-live=polite`, and an accessible label.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders and respect reduced motion.

See [theme-tokens.md](../guides/theme-tokens.md) and the styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-activity-feed id="activity" label="Recent activity"></ui-activity-feed>
```

The feed is bounded in-memory presentation. It does not persist events or subscribe to a backend. Use `removeItem(id)` to remove an entry; the native `Element.remove()` remains unchanged.

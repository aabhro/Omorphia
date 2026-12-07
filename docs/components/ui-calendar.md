# ui-calendar

**Purpose:** Locale-aware date grid with bounds and keyboard navigation.

**Source:** [`src/js/components/data-widgets.js`](../../src/js/components/data-widgets.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UICalendar } from 'omorphia/components/data-widgets';
```

The complete browser bundle also registers this element. Use version-pinned CDN assets for browser delivery.

## Markup

```html
<ui-calendar value="2026-12-10" min="2026-12-01" max="2026-12-31"></ui-calendar>
```

## Properties and TypeScript

```ts
export class UICalendar extends HTMLElement {
  value: string;
  viewDate: Date | string;
  readonly min: string;
  readonly max: string;
  readonly weekStart: number;
  readonly locale: string | undefined;
  disabledDates: string[];
  isDisabled(date: Date): boolean;
  changeMonth(amount: number): void;
  select(date: Date): boolean;
}
```

## Attributes

`value`, `min`, `max`, `week-start`, `locale`, `label`, `show-outside-days`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-month-change`, `ui-input`, `ui-change`

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Exact event detail is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

`ArrowRight`, `ArrowLeft`, `ArrowDown`, `ArrowUp`, `Home`, `End`, `PageUp`, `PageDown`, `Enter`, ` `

## Accessibility

**Internal roles:** `grid`, `row`, `columnheader`, `gridcell`

**ARIA attributes:** `aria-label`, `aria-live`, `aria-current`, `aria-selected`, `aria-disabled`

Preserve accessible names, status, focus, disabled, and invalid states when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-calendar value="2026-12-10" min="2026-12-01" max="2026-12-31"></ui-calendar>
```

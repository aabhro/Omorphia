# ui-date-range-picker

**Purpose:** A responsive two-endpoint ISO local-date range picker with ordering, bounds, required validation, and form participation.

**Source:** [`src/js/components/workflow-components.js`](../../src/js/components/workflow-components.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIDateRangePicker, type DateRangeValue } from 'omorphia/components/workflow-components';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-date-range-picker name="period" label="Period" required min="2026-01-01" max="2026-12-31"></ui-date-range-picker>
```

## Properties and TypeScript

```ts
export interface DateRangeValue { start: string; end: string; }
export class UIDateRangePicker extends HTMLElement {
  value: DateRangeValue; start: string; end: string;
  disabled: boolean; required: boolean;
  setRange(start: string, end: string, options?: { notify?: boolean }): boolean;
  checkValidity(): boolean; reportValidity(): boolean;
  focus(options?: FocusOptions): void;
}
```

## Attributes

`start`, `end`, `min`, `max`, `name`, `label`, `locale`, `week-start`, `disabled`, `required`, `placement`

The source's `observedAttributes` list is authoritative.

## Events

`ui-input` and `ui-change` carry `{ value: { start, end } }`. `ui-reset` reports the restored value. Invalid ranges emit `ui-invalid`.

Shared Omorphia events bubble and are composed by default. Event details are component-specific.

## Slots

No named slots.

## Keyboard behavior

Both endpoint controls remain separately focusable and use the existing `ui-date-picker` keyboard behavior. Wide layouts use equal, shrink-safe columns. Narrow layouts stack both controls at full width.

## Accessibility

The label is forwarded to endpoint controls. Invalid or incomplete required ranges expose `aria-invalid` and participate in native form validation. Invalid ranges are excluded from submission.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. The endpoints use equal grid tracks with `minmax(0, 1fr)` so their triggers do not force the range container to overflow. Narrow layouts stack the endpoints. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders and respect reduced motion.

See [theme-tokens.md](../guides/theme-tokens.md) and the styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-date-range-picker name="period" label="Period" required min="2026-01-01" max="2026-12-31"></ui-date-range-picker>
```

Values are ISO local calendar dates (`YYYY-MM-DD`), not UTC timestamps.

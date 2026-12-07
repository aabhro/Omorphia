# ui-date-picker

**Purpose:** Custom calendar/date picker with a responsive trigger and anchored calendar surface.

**Source:** [`src/js/components/date-time-picker.js`](../../src/js/components/date-time-picker.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIDatePicker } from 'omorphia/components/date-time-picker';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-date-picker name="release" label="Release date" value="2026-12-10"></ui-date-picker>
```

## Properties and TypeScript

```ts
export class UIDatePicker extends HTMLElement { value: string; readonly date: Date|null; disabled: boolean; required: boolean; readonly open: boolean; show(): void; hide(): void; toggle(): void; isDisabled(date: Date): boolean; checkValidity(): boolean; reportValidity(): boolean; focus(options?: FocusOptions): void; }
```

## Attributes

`value`, `min`, `max`, `disabled`, `required`, `placeholder`, `locale`, `week-start`, `placement`, `name`, `label`

The source's `observedAttributes` list is authoritative. Programmatic properties and methods are listed in the TypeScript declaration.

## Events

`ui-reset`, `ui-invalid`, `ui-input`, `ui-change`

Shared Omorphia events bubble and are composed by default. Only vetoable events opt into cancellation. The exact detail payload is component-specific and is defined at the source dispatch.

## Slots

`trigger`

## Keyboard behavior

`ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `PageUp`, `PageDown`, `Enter`, ` `

## Accessibility

**Internal roles:** `dialog`, `row`, `grid`, `columnheader`, `gridcell`

**ARIA attributes:** `aria-haspopup`, `aria-label`, `aria-roledescription`, `aria-invalid`, `aria-disabled`, `aria-required`, `aria-expanded`, `aria-current`, `aria-selected`

Keep labels, required/invalid states, focus, and disabled behavior intact when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and have no visible exterior border. Inputs and buttons keep restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and the component styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-date-picker name="release" label="Release date" value="2026-12-10"></ui-date-picker>
```

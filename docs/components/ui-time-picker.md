# ui-time-picker

**Purpose:** Custom time picker.

**Source:** [`src/js/components/date-time-picker.js`](../../src/js/components/date-time-picker.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UITimePicker } from 'omorphia/components/date-time-picker';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-time-picker name="start" label="Start time" value="09:30"></ui-time-picker>
```

## Properties and TypeScript

```ts
export class UITimePicker extends HTMLElement { value: string; disabled: boolean; required: boolean; readonly open: boolean; readonly is12Hour: boolean; show(): void; hide(): void; toggle(): void; focus(options?: FocusOptions): void; checkValidity(): boolean; reportValidity(): boolean; parseTypedTime(value: string): {hour:number;minute:number}|null; commitTypedInput(): boolean; }
```

## Attributes

`value`, `disabled`, `required`, `placeholder`, `format`, `step`, `placement`, `label`, `name`

The source's `observedAttributes` list is authoritative. Programmatic properties and methods are listed in the TypeScript declaration.

## Events

`ui-reset`, `ui-input`, `ui-invalid`, `ui-change`

Shared Omorphia events bubble and are composed by default. Only vetoable events opt into cancellation. The exact detail payload is component-specific and is defined at the source dispatch.

## Slots

`trigger`

## Keyboard behavior

`Enter`, `ArrowDown`, ` `, `ArrowRight`, `ArrowUp`, `ArrowLeft`, `PageUp`, `PageDown`, `Home`, `End`

## Accessibility

**Internal roles:** `dialog`, `group`, `slider`

**ARIA attributes:** `aria-label`, `aria-haspopup`, `aria-pressed`, `aria-roledescription`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-hidden`, `aria-invalid`, `aria-disabled`, `aria-expanded`, `aria-valuetext`

Keep labels, required/invalid states, focus, and disabled behavior intact when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and have no visible exterior border. Inputs and buttons keep restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and the component styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-time-picker name="start" label="Start time" value="09:30"></ui-time-picker>
```

# ui-duration-input

**Purpose:** An integer-seconds input with mm:ss and hh:mm:ss parsing and native form validation.

**Source:** [`src/js/components/workflow-components.js`](../../src/js/components/workflow-components.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIDurationInput } from 'omorphia/components/workflow-components';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-duration-input name="timeout" label="Timeout" value="90" min="1" max="3600" required></ui-duration-input>
```

## Properties and TypeScript

```ts
export class UIDurationInput extends HTMLElement {
  value: number; disabled: boolean; required: boolean;
  checkValidity(): boolean; reportValidity(): boolean; commit(): boolean;
  focus(options?: FocusOptions): void;
  parseSeconds(value: string | number): number | null;
  formatSeconds(value: number): string;
}
```

## Attributes

`value`, `name`, `label`, `placeholder`, `min`, `max`, `step`, `disabled`, `required`

The source's `observedAttributes` list is authoritative.

## Events

`ui-input` and `ui-change` report the duration value. `ui-invalid` reports rejected drafts or missing required values. `ui-reset` reports the restored value.

Shared Omorphia events bubble and are composed by default. Event details are component-specific.

## Slots

No named slots.

## Keyboard behavior

Enter or change commits the typed value. Other text editing uses the native input keyboard behavior.

## Accessibility

The control has an accessible label and `aria-invalid` state. Invalid drafts are excluded from named form submission.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders and respect reduced motion.

See [theme-tokens.md](../guides/theme-tokens.md) and the styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-duration-input name="timeout" label="Timeout" value="90" min="1" max="3600" required></ui-duration-input>
```

The value is stored as integer seconds. The input accepts mm:ss or hh:mm:ss.

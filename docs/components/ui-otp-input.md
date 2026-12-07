# ui-otp-input

**Purpose:** Segmented verification code input.

**Source:** [`src/js/components/advanced-inputs.js`](../../src/js/components/advanced-inputs.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIOtpInput } from 'omorphia/components/advanced-inputs';
```

The full browser bundle also registers this element. Use pinned CDN assets for browser delivery.

## Markup

```html
<ui-otp-input name="code" label="Verification code" length="6"></ui-otp-input>
```

## Properties and TypeScript

```ts
export class UIOtpInput extends HTMLElement { value: string; readonly length: number; disabled: boolean; required: boolean; setValue(value: string, notify?: boolean): void; checkValidity(): boolean; reportValidity(): boolean; focus(options?: FocusOptions): void; }
```

## Attributes

`length`, `value`, `name`, `disabled`, `required`, `mask`, `label`, `inputmode`, `autofocus`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-reset`, `ui-input`, `ui-change`, `ui-invalid`

Shared component events bubble and are composed by default. Only vetoable actions are cancelable. Event details are component-specific and are defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

`ArrowLeft`, `ArrowRight`, `Home`, `End`, `Backspace`

## Accessibility

**Internal roles:** `group`

**ARIA attributes:** `aria-label`, `aria-disabled`, `aria-invalid`

Preserve accessible names, descriptions, focus, disabled, and invalid states when composing this component.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque with no visible exterior border. Input controls use restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-otp-input name="code" label="Verification code" length="6"></ui-otp-input>
```

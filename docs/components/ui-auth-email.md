# ui-auth-email

**Purpose:** An email address field with native email validation and common-domain typo suggestions.

**Source:** [`src/js/authentication/controls.js`](../../src/js/authentication/controls.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIAuthEmail } from 'omorphia/authentication';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-auth-email label="Email address" name="email" required></ui-auth-email>
```

## Properties and TypeScript

```ts
export class UIAuthEmail extends HTMLElement {
  value: string; disabled: boolean;
  focus(options?: FocusOptions): void;
  checkValidity(): boolean; reportValidity(): boolean;
}
```

## Attributes

`label`, `placeholder`, `name`, `required`, `disabled`

The source's `observedAttributes` list is authoritative.

## Events

`ui-input` and `ui-change` carry `{ value }`.

Shared Omorphia events bubble and are composed by default. Event details are component-specific.

## Slots

No named slots.

## Keyboard behavior

Uses a native email input. A suggested domain correction is activated with a normal button.

## Accessibility

The native input is associated with a visible label. Validation status and typo suggestions use a live status region.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders and respect reduced motion.

See [theme-tokens.md](../guides/theme-tokens.md) and the styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-auth-email label="Email address" name="email" required></ui-auth-email>
```

A typo suggestion is advisory and never changes the value without explicit user activation.

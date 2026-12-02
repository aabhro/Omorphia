# ui-auth-password

**Purpose:** A password field with a strength assessment, reveal control, secure password generation, and copy action.

**Source:** [`src/js/authentication/controls.js`](../../src/js/authentication/controls.js)  
**Verified inventory:** [AI/COMPONENT-CATALOG.md](../../AI/COMPONENT-CATALOG.md)

## Import

```js
import { UIAuthPassword } from 'omorphia/authentication';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-auth-password label="Password" name="password" required minlength="12"></ui-auth-password>
```

## Properties and TypeScript

```ts
export class UIAuthPassword extends HTMLElement {
  value: string; disabled: boolean;
  setVisible(visible: boolean): void; generatePassword(): void;
  focus(options?: FocusOptions): void;
  checkValidity(): boolean; reportValidity(): boolean;
}
```

## Attributes

`label`, `placeholder`, `name`, `autocomplete`, `required`, `disabled`, `minlength`, `maxlength`

The source's `observedAttributes` list is authoritative.

## Events

`ui-input` and `ui-change` carry `{ value, strength }`. `ui-auth-generate` carries `{ value }`. `ui-auth-copy` carries `{ value }` after a successful copy.

Shared Omorphia events bubble and are composed by default. Event details are component-specific.

## Slots

No named slots.

## Keyboard behavior

The native password input supports normal text entry. Reveal, generate, and copy actions are keyboard-operable buttons.

## Accessibility

The input has an associated visible label. Strength details are announced through a polite live region. Disabled state applies to the input and action buttons.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders and respect reduced motion.

See [THEME-TOKENS.md](../../THEME-TOKENS.md) and the styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-auth-password label="Password" name="password" required minlength="12"></ui-auth-password>
```

Strength assessment is advisory. Password policy enforcement, hashing, breach checks, and authentication remain server responsibilities.

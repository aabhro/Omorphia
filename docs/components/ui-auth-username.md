# ui-auth-username

**Purpose:** A username field with configurable length bounds, allowed-character validation, and optional abortable availability checks.

**Source:** [`src/js/authentication/controls.js`](../../src/js/authentication/controls.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIAuthUsername } from 'omorphia/authentication';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-auth-username label="Username" name="username" minlength="4" maxlength="20" availability-url="/api/usernames/check"></ui-auth-username>
```

## Properties and TypeScript

```ts
export class UIAuthUsername extends HTMLElement {
  value: string; disabled: boolean;
  focus(options?: FocusOptions): void;
  checkAvailability(): Promise<void>;
  checkValidity(): boolean; reportValidity(): boolean;
}
```

## Attributes

`label`, `placeholder`, `name`, `minlength`, `maxlength`, `availability-url`, `disabled`

The source's `observedAttributes` list is authoritative.

## Events

`ui-input` and `ui-change` carry `{ value }`. `ui-auth-availability` carries `{ username, available }` after an availability response.

Shared Omorphia events bubble and are composed by default. Event details are component-specific.

## Slots

No named slots.

## Keyboard behavior

Uses a native text input. The availability check starts after blur or a typing debounce.

## Accessibility

The input is associated with a visible label. Format and availability messages use a live status region. The availability request is aborted when the value changes or the component disconnects.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders and respect reduced motion.

See [theme-tokens.md](../guides/theme-tokens.md) and the styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-auth-username label="Username" name="username" minlength="4" maxlength="20" availability-url="/api/usernames/check"></ui-auth-username>
```

The default length range is 3–24 characters. Allowed characters are ASCII letters, digits, underscores, and hyphens. Availability is advisory; the server must enforce uniqueness.

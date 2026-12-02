# ui-auth-passkey

**Purpose:** A passkey registration or sign-in action that requests options from and posts the credential response to an application backend.

**Source:** [`src/js/authentication/controls.js`](../../src/js/authentication/controls.js)  
**Verified inventory:** [AI/COMPONENT-CATALOG.md](../../AI/COMPONENT-CATALOG.md)

## Import

```js
import { UIAuthPasskey } from 'omorphia/authentication';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-auth-passkey action="authenticate" options-url="/api/passkeys/options" verify-url="/api/passkeys/verify" label="Sign in with a passkey"></ui-auth-passkey>
```

## Properties and TypeScript

```ts
export class UIAuthPasskey extends HTMLElement {
  disabled: boolean;
  run(): Promise<void>;
}
```

## Attributes

`action` (`register` or `authenticate`), `options-url`, `verify-url`, `label`, `disabled`

The source's `observedAttributes` list is authoritative.

## Events

`ui-auth-success` carries `{ action, result }`. `ui-auth-error` carries an error or a configuration error code.

Shared Omorphia events bubble and are composed by default. Event details are component-specific.

## Slots

No named slots.

## Keyboard behavior

A single native button starts the browser passkey ceremony. It is disabled while unsupported, disabled by the host, or running.

## Accessibility

The action has a configurable accessible label and status is announced through a live region. Pending work is aborted when disabled or disconnected.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders and respect reduced motion.

See [THEME-TOKENS.md](../../THEME-TOKENS.md) and the styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-auth-passkey action="authenticate" options-url="/api/passkeys/options" verify-url="/api/passkeys/verify" label="Sign in with a passkey"></ui-auth-passkey>
```

The browser component validates request options and serializes the credential response. The backend must verify the challenge, origin, RP ID hash, attestation/signature, account binding, replay controls, and session. See SECURITY-AUTHENTICATION.md.

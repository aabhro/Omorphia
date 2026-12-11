# ui-auth-verification

**Purpose:** A one-time-code verification control with submit, resend, and abortable backend requests.

**Source:** [`src/js/authentication/controls.js`](../../src/js/authentication/controls.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIAuthVerification } from 'omorphia/authentication';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-auth-verification challenge-id="challenge-123" verify-url="/api/2fa/verify" resend-url="/api/2fa/resend" method="totp"></ui-auth-verification>
```

## Properties and TypeScript

```ts
export class UIAuthVerification extends HTMLElement {
  value: string; disabled: boolean;
  focus(options?: FocusOptions): void;
  submit(): Promise<void>; sendAgain(): Promise<void>;
}
```

## Attributes

`challenge-id`, `verify-url`, `resend-url`, `resend-method`, `method`, `length`, `label`, `disabled`

The source's `observedAttributes` list is authoritative.

## Events

`ui-auth-success` carries only `{ challengeId }`; it never exposes the entered OTP or the backend response. This event is non-bubbling and non-composed. `ui-auth-error` reports verification/resend failures. `ui-auth-resend` reports a resend request.

The verification `method` defaults to `totp`. The separate `resend-method` defaults to `email`; set it explicitly when the backend uses a different resend channel. Authentication success events are deliberately scoped to the originating control. Other Omorphia events bubble and are composed by default unless documented otherwise.

## Slots

No named slots. The component composes the existing `ui-otp-input`.

## Keyboard behavior

OTP digit entry uses the existing segmented input navigation. Verify and resend are keyboard-operable buttons.

## Accessibility

The code field has an accessible group label. Loading and result text is announced through a live region. Pending requests abort when disabled or disconnected.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders and respect reduced motion.

See [theme-tokens.md](../guides/theme-tokens.md) and the styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-auth-verification challenge-id="challenge-123" verify-url="/api/2fa/verify" resend-url="/api/2fa/resend" method="totp"></ui-auth-verification>
```

The backend must enforce challenge expiry, one-time consumption, replay prevention, rate limiting, and session creation.

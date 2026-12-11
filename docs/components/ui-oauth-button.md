# ui-oauth-button

**Purpose:** Configurable OAuth provider sign-in action.

**Source:** [`src/js/components/oauth.js`](../../src/js/components/oauth.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIOAuthButton } from 'omorphia/components/oauth';
```

The complete browser bundle also registers this element. Use version-pinned asset URLs for CDN delivery.

## Markup

```html
<ui-oauth-button provider="google" logo="google">Continue with Google</ui-oauth-button>
```

## Properties and TypeScript

```ts
export class UIOAuthButton extends HTMLElement {
  readonly provider: string;
  disabled: boolean;
  start(): Promise<OAuthAuthorizationRequest | OAuthCode | null>;
}
```

## Attributes

`provider`, `logo`, `variant`, `size`, `block`, `disabled`, `client-id`, `redirect-uri`, `scope`, `authorization-url`, `mode`, `exchange-url`, `ux-mode`

The source's `observedAttributes` list is authoritative. Additional JavaScript properties and methods are listed in the TypeScript declaration above.

## Events

§ui-oauth-start§ reports authorization request metadata. §ui-oauth-code§ is non-bubbling/non-composed and carries only §{ provider }§; it never exposes the authorization code or PKCE verifier. §ui-oauth-success§ is also non-bubbling/non-composed and carries only §{ provider }§, not the server session payload. §ui-oauth-error§ is non-bubbling/non-composed and carries §{ provider, error }§, with §error§ as a message string.

Once a provider is configured with §Omorphia.oauth.configure()§, HTML attributes cannot override its security-sensitive endpoints, mode, client ID, or redirect URI. Custom authorization hosts and cross-origin exchange origins must be allow-listed.

See the [event contract guide](../guides/events.md).

## Slots

No named slot is declared in this component class.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain their browser keyboard behavior.

## Accessibility

**Internal roles:** No explicit role literal was found in this class body.

**ARIA attributes:** `aria-hidden`, `aria-label`

Use the component's documented labels and values. Keep its disabled, invalid, and focus states intact when composing it with other controls.

## Themes and visual behavior

The component uses Omorphia's semantic theme contract. It inherits `dark`, `light`, `auto`, and scoped theme tokens from its host. Floating surfaces stay opaque and have no visible exterior border. Control borders use the restrained theme-aware tokens.

See [theme-tokens.md](../guides/theme-tokens.md) and the component stylesheet under [`src/css/`](../../src/css/).

## Example

```html
<ui-oauth-button provider="google" logo="google">Continue with Google</ui-oauth-button>
```

For data-driven components, assign their documented JavaScript properties after registration. Do not infer unsupported attributes from this minimal example.

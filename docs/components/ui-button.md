# ui-button

**Purpose:** Buttons and button states.

**Source:** [`src/js/components/button.js`](../../src/js/components/button.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIButton } from 'omorphia/components/button';
```

The complete browser bundle also registers this element. Use version-pinned asset URLs for CDN delivery.

## Markup

```html
<ui-button variant="secondary">Continue</ui-button>
```

## Properties and TypeScript

```ts
export class UIButton extends HTMLElement {}
```

## Attributes

`variant`, `size`, `icon`, `icon-end`, `loading`, `disabled`, `type`, `label`, `aria-label`, `aria-haspopup`, `aria-controls`, `aria-expanded`, `aria-describedby`

The source's `observedAttributes` list is authoritative. Additional JavaScript properties and methods are listed in the TypeScript declaration above.

## Events

No direct custom event emission was found in this class body.

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Event detail is component-specific; inspect the source dispatch for its exact payload.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain their browser keyboard behavior.

## Accessibility

**Internal roles:** No explicit role literal was found in this class body.

**ARIA attributes:** `aria-label`, `aria-haspopup`, `aria-controls`, `aria-expanded`, `aria-describedby`, `aria-busy`

Use the component's documented labels and values. Keep its disabled, invalid, and focus states intact when composing it with other controls.

## Themes and visual behavior

The component uses Omorphia's semantic theme contract. It inherits `dark`, `light`, `auto`, and scoped theme tokens from its host. Floating surfaces stay opaque and have no visible exterior border. Control borders use the restrained theme-aware tokens.

See [theme-tokens.md](../guides/theme-tokens.md) and the component stylesheet under [`src/css/`](../../src/css/).

## Example

```html
<ui-button variant="secondary">Continue</ui-button>
```

For data-driven components, assign their documented JavaScript properties after registration. Do not infer unsupported attributes from this minimal example.

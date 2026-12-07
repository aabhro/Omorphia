# ui-menu-item

**Purpose:** Custom menu row used inside `ui-dropdown`.

**Source:** [`src/js/components/menu-item.js`](../../src/js/components/menu-item.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIMenuItem } from 'omorphia/components/menu-item';
```

The full browser bundle also registers this element. Use pinned CDN assets for browser delivery.

## Markup

```html
<ui-dropdown><ui-button slot="trigger">Actions</ui-button><ui-menu-item value="rename" label="Rename" icon="pencil"></ui-menu-item></ui-dropdown>
```

## Properties and TypeScript

```ts
export class UIMenuItem extends HTMLElement {}
```

## Attributes

`value`, `label`, `icon`, `shortcut`, `disabled`, `destructive`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

No direct custom event emission was found in this class body.

Shared component events bubble and are composed by default. Only vetoable actions are cancelable. Event details are component-specific and are defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

`Enter`, ` `

## Accessibility

**Internal roles:** No explicit internal role literal was found in this class body.

**ARIA attributes:** `aria-disabled`

Preserve accessible names, descriptions, focus, disabled, and invalid states when composing this component.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque with no visible exterior border. Input controls use restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-dropdown><ui-button slot="trigger">Actions</ui-button><ui-menu-item value="rename" label="Rename" icon="pencil"></ui-menu-item></ui-dropdown>
```

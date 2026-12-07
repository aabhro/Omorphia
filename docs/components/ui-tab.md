# ui-tab

**Purpose:** Tab navigation and panels.

**Source:** [`src/js/components/tabs.js`](../../src/js/components/tabs.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UITab } from 'omorphia/components/tabs';
```

The full browser bundle also registers this element. Use version-pinned CDN assets when loading the full library.

## Markup

```html
<ui-tabs value="overview"><ui-tab value="overview" label="Overview">Overview content</ui-tab></ui-tabs>
```

## Properties and TypeScript

```ts
export class UITab extends HTMLElement {}
```

## Attributes

Inherits from `HTMLElement`; this class declares no additional observed attributes.

The source's `observedAttributes` list is authoritative. Additional JavaScript properties and methods are represented in the TypeScript declaration above.

## Events

No direct custom event emission was found in this class body.

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Event detail is component-specific; inspect the event dispatch in source for its exact payload.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain their browser keyboard behavior.

## Accessibility

**Internal roles:** No explicit role literal was found in this class body.

**ARIA attributes:** No explicit aria-* attribute literal was found in this class body.

Preserve accessible names, focus behavior, disabled state, and dialog/menu semantics when composing this element.

## Themes and visual behavior

The component inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque with no visible exterior border. Control borders remain restrained and theme-aware.

See [theme-tokens.md](../guides/theme-tokens.md) and the component styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-tabs value="overview"><ui-tab value="overview" label="Overview">Overview content</ui-tab></ui-tabs>
```


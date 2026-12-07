# ui-shortcut

**Purpose:** Platform-aware keyboard shortcut display.

**Source:** [`src/js/components/navigation.js`](../../src/js/components/navigation.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIShortcut } from 'omorphia/components/navigation';
```

The complete browser bundle also registers this element. Use version-pinned CDN assets for browser delivery.

## Markup

```html
<ui-shortcut shortcut="mod+shift+k"></ui-shortcut>
```

## Properties and TypeScript

```ts
export class UIShortcut extends HTMLElement { shortcut: string; }
```

## Attributes

`shortcut`, `label`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

No direct custom event emission was found in this class body.

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Exact event detail is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain browser keyboard behavior.

## Accessibility

**Internal roles:** No explicit internal role literal was found in this class body.

**ARIA attributes:** `aria-label`

Preserve accessible names, status, focus, disabled, and invalid states when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-shortcut shortcut="mod+shift+k"></ui-shortcut>
```

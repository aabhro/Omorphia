# ui-progress-ring

**Purpose:** Accessible determinate progress indicator with a size-aware centered value and separate caption.

**Source:** [`src/js/components/data-visualization.js`](../../src/js/components/data-visualization.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIProgressRing } from 'omorphia/components/data-visualization';
```

The complete browser bundle also registers this element. Use version-pinned CDN assets for browser delivery.

## Markup

```html
<ui-progress-ring value="62" max="100"></ui-progress-ring>
```

## Properties and TypeScript

```ts
export class UIProgressRing extends HTMLElement { value: number; max: number; }
```

## Attributes

`value`, `max`, `label`, `show-value`, `size`, `thickness`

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

**ARIA attributes:** `aria-hidden`, `aria-label`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`

Preserve accessible names, status, focus, disabled, and invalid states when composing this element.

The percentage label is constrained to the ring's inner diameter, uses a size-aware font, and cannot collide with the circular track. The optional descriptive label sits below the ring and wraps independently.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-progress-ring value="62" max="100"></ui-progress-ring>
```

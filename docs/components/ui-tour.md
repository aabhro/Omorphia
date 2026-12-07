# ui-tour

**Purpose:** Guided onboarding tour over existing page elements.

**Source:** [`src/js/components/advanced-data.js`](../../src/js/components/advanced-data.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UITour } from 'omorphia/components/advanced-data';
```

The complete browser bundle also registers this element. Use version-pinned CDN assets for browser delivery.

## Markup

```html
<ui-tour></ui-tour>
<script>document.querySelector("ui-tour").steps = [{ selector: "#welcome", title: "Welcome", description: "Start here." }];</script>
```

## Properties and TypeScript

```ts
export class UITour extends HTMLElement { steps: TourStep[]; readonly open: boolean; start(index?: number): boolean; nextStep(): boolean; previous(): boolean; end(reason?: string): void; }
```

## Attributes

Inherits from `HTMLElement`; this class declares no additional observed attributes.

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-error`, `ui-open`, `ui-step-missing`, `ui-step`, `ui-close`

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Exact event detail is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

`Escape`, `ArrowRight`, `ArrowLeft`

## Accessibility

**Internal roles:** `dialog`

**ARIA attributes:** `aria-hidden`, `aria-modal`, `aria-labelledby`, `aria-describedby`, `aria-label`

Preserve accessible names, status, focus, disabled, and invalid states when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-tour></ui-tour>
<script>document.querySelector("ui-tour").steps = [{ selector: "#welcome", title: "Welcome", description: "Start here." }];</script>
```

# ui-stepper

**Purpose:** Multi-stage flow and progress navigation.

**Source:** [`src/js/components/advanced-data.js`](../../src/js/components/advanced-data.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIStepper } from 'omorphia/components/advanced-data';
```

The complete browser bundle also registers this element. Use version-pinned CDN assets for browser delivery.

## Markup

```html
<ui-stepper linear><ui-step value="details" label="Details">Details</ui-step><ui-step value="review" label="Review">Review</ui-step></ui-stepper>
```

## Properties and TypeScript

```ts
export class UIStepper extends HTMLElement { readonly index: number; value: string; go(index: number): boolean; nextStep(): boolean; previous(): boolean; }
```

## Attributes

`linear`, `value`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-change`, `ui-invalid`, `ui-complete`, `ui-before-next`

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Exact event detail is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain browser keyboard behavior.

## Accessibility

**Internal roles:** No explicit internal role literal was found in this class body.

**ARIA attributes:** `aria-label`, `aria-controls`, `aria-current`

Preserve accessible names, status, focus, disabled, and invalid states when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-stepper linear><ui-step value="details" label="Details">Details</ui-step><ui-step value="review" label="Review">Review</ui-step></ui-stepper>
```

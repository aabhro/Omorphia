# ui-number-input

**Purpose:** Bounded decimal input with increment/decrement.

**Source:** [`src/js/components/advanced-inputs.js`](../../src/js/components/advanced-inputs.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UINumberInput } from 'omorphia/components/advanced-inputs';
```

The full browser bundle also registers this element. Use pinned CDN assets for browser delivery.

## Markup

```html
<ui-number-input name="quantity" label="Quantity" min="1" max="20" value="2"></ui-number-input>
```

## Properties and TypeScript

```ts
export class UINumberInput extends HTMLElement { value: number; readonly min: number; readonly max: number; readonly step: number; disabled: boolean; stepBy(direction: -1 | 1): void; focus(options?: FocusOptions): void; }
```

## Attributes

`value`, `min`, `max`, `step`, `precision`, `disabled`, `readonly`, `required`, `name`, `label`, `placeholder`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-input`, `ui-change`, `ui-reset`

Shared component events bubble and are composed by default. Only vetoable actions are cancelable. Event details are component-specific and are defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain their browser keyboard behavior.

## Accessibility

**Internal roles:** No explicit internal role literal was found in this class body.

**ARIA attributes:** `aria-label`

Preserve accessible names, descriptions, focus, disabled, and invalid states when composing this component.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque with no visible exterior border. Input controls use restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-number-input name="quantity" label="Quantity" min="1" max="20" value="2"></ui-number-input>
```

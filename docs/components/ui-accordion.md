# ui-accordion

**Purpose:** Animated disclosure sections.

**Source:** [`src/js/components/accordion.js`](../../src/js/components/accordion.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIAccordion } from 'omorphia/components/accordion';
```

The full browser bundle also registers this element. Use pinned CDN assets for browser delivery.

## Markup

```html
<ui-accordion><ui-accordion-item heading="Overview" value="overview">Overview content</ui-accordion-item><ui-accordion-item heading="Advanced" value="advanced">Advanced content</ui-accordion-item></ui-accordion>
```

## Properties and TypeScript

```ts
export class UIAccordion extends HTMLElement {}
```

## Attributes

`multiple`, `value`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-change`

Shared component events bubble and are composed by default. Only vetoable actions are cancelable. Event details are component-specific and are defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain their browser keyboard behavior.

## Accessibility

**Internal roles:** No explicit internal role literal was found in this class body.

**ARIA attributes:** No explicit aria-* attribute literal was found in this class body.

Preserve accessible names, descriptions, focus, disabled, and invalid states when composing this component.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque with no visible exterior border. Input controls use restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-accordion><ui-accordion-item heading="Overview" value="overview">Overview content</ui-accordion-item><ui-accordion-item heading="Advanced" value="advanced">Advanced content</ui-accordion-item></ui-accordion>
```

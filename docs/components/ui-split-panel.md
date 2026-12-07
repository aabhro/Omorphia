# ui-split-panel

**Purpose:** Resizable panes with optional persistent sizing.

**Source:** [`src/js/components/advanced-data.js`](../../src/js/components/advanced-data.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UISplitPanel } from 'omorphia/components/advanced-data';
```

The complete browser bundle also registers this element. Use version-pinned CDN assets for browser delivery.

## Markup

```html
<ui-split-panel direction="horizontal"><section slot="start">Navigation</section><section slot="end">Content</section></ui-split-panel>
```

## Properties and TypeScript

```ts
export class UISplitPanel extends HTMLElement { ratio: number; }
```

## Attributes

`direction`, `sizes`, `min-size`, `max-size`, `storage-key`, `disabled`, `collapse-at`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-change`, `ui-input`

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Exact event detail is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

`Home`, `End`

## Accessibility

**Internal roles:** `separator`

**ARIA attributes:** `aria-label`, `aria-valuemin`, `aria-valuemax`, `aria-orientation`, `aria-valuenow`

Preserve accessible names, status, focus, disabled, and invalid states when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-split-panel direction="horizontal"><section slot="start">Navigation</section><section slot="end">Content</section></ui-split-panel>
```

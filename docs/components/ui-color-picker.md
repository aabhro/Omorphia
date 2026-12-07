# ui-color-picker

**Purpose:** Hue wheel, saturation/brightness, alpha, presets, and hex input.

**Source:** [`src/js/components/advanced-inputs.js`](../../src/js/components/advanced-inputs.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIColorPicker } from 'omorphia/components/advanced-inputs';
```

The full browser bundle also registers this element. Use pinned CDN assets for browser delivery.

## Markup

```html
<ui-color-picker name="accent" label="Accent color" value="#b58bbf"></ui-color-picker>
```

## Properties and TypeScript

```ts
export class UIColorPicker extends HTMLElement { value: string; color: string; disabled: boolean; setColor(value: string, notify?: boolean): boolean; show(): void; hide(): void; focus(options?: FocusOptions): void; }
```

## Attributes

`value`, `name`, `disabled`, `alpha`, `label`, `presets`, `placement`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-reset`, `ui-error`

Shared component events bubble and are composed by default. Only vetoable actions are cancelable. Event details are component-specific and are defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

`ArrowRight`, `ArrowUp`, `ArrowLeft`, `ArrowDown`, `PageUp`, `PageDown`, `Home`, `End`

## Accessibility

**Internal roles:** `group`, `slider`

**ARIA attributes:** `aria-label`, `aria-haspopup`, `aria-hidden`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-pressed`, `aria-disabled`, `aria-valuetext`

Preserve accessible names, descriptions, focus, disabled, and invalid states when composing this component.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque with no visible exterior border. Input controls use restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-color-picker name="accent" label="Accent color" value="#b58bbf"></ui-color-picker>
```

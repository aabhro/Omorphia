# ui-drawer

**Purpose:** Off-canvas drawer/sheet.

**Source:** [`src/js/components/drawer.js`](../../src/js/components/drawer.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIDrawer } from 'omorphia/components/drawer';
```

The full browser bundle also registers this element. Use pinned CDN assets for browser delivery.

## Markup

```html
<ui-drawer heading="Project settings" placement="right"><ui-input label="Project name"></ui-input><div slot="footer"><ui-button variant="secondary">Cancel</ui-button><ui-button variant="primary">Save</ui-button></div></ui-drawer>
```

## Properties and TypeScript

```ts
export class UIDrawer extends HTMLElement { open:boolean; show():void; close(reason?:string):void; toggle():void; }
```

## Attributes

`open`, `heading`, `placement`, `size`, `persistent`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-open`, `ui-close`

Shared component events bubble and are composed by default. Only vetoable actions are cancelable. Event details are component-specific and are defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

`Escape`

## Accessibility

**Internal roles:** `dialog`

**ARIA attributes:** `aria-hidden`, `aria-modal`, `aria-labelledby`

Preserve accessible names, descriptions, focus, disabled, and invalid states when composing this component.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque with no visible exterior border. Input controls use restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-drawer heading="Project settings" placement="right"><ui-input label="Project name"></ui-input><div slot="footer"><ui-button variant="secondary">Cancel</ui-button><ui-button variant="primary">Save</ui-button></div></ui-drawer>
```

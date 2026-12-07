# ui-modal

**Purpose:** Dialog with body and footer.

**Source:** [`src/js/components/modal.js`](../../src/js/components/modal.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIModal } from 'omorphia/components/modal';
```

The full browser bundle also registers this element. Use version-pinned CDN assets when loading the full library.

## Markup

```html
<ui-modal heading="Edit item"><ui-input label="Name" name="name"></ui-input><div slot="footer"><ui-button variant="secondary">Cancel</ui-button><ui-button variant="primary">Save</ui-button></div></ui-modal>
```

## Properties and TypeScript

```ts
export class UIModal extends HTMLElement { open: boolean; show(): void; close(returnValue?: string): void; toggle(): void; }
```

## Attributes

`open`, `heading`, `size`

The source's `observedAttributes` list is authoritative. Additional JavaScript properties and methods are represented in the TypeScript declaration above.

## Events

`ui-open`, `ui-before-close`, `ui-close`

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Event detail is component-specific; inspect the event dispatch in source for its exact payload.

## Slots

`footer-ok`, `footer`

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain their browser keyboard behavior.

## Accessibility

**Internal roles:** No explicit role literal was found in this class body.

**ARIA attributes:** `aria-label`, `aria-labelledby`

Preserve accessible names, focus behavior, disabled state, and dialog/menu semantics when composing this element.

## Themes and visual behavior

The component inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque with no visible exterior border. Control borders remain restrained and theme-aware.

See [theme-tokens.md](../guides/theme-tokens.md) and the component styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-modal heading="Edit item"><ui-input label="Name" name="name"></ui-input><div slot="footer"><ui-button variant="secondary">Cancel</ui-button><ui-button variant="primary">Save</ui-button></div></ui-modal>
```


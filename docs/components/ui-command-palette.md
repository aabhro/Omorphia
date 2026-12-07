# ui-command-palette

**Purpose:** Global command search/actions.

**Source:** [`src/js/components/command-palette.js`](../../src/js/components/command-palette.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UICommandPalette } from 'omorphia/components/command-palette';
```

The full browser bundle also registers this element. Use version-pinned CDN assets when loading the full library.

## Markup

```html
<ui-command-palette hotkey="mod+shift+k"><ui-command label="Open settings" group="Workspace"></ui-command></ui-command-palette>
```

## Properties and TypeScript

```ts
export class UICommandPalette extends HTMLElement { disabled: boolean; readonly isOpen: boolean; readonly commands: Command[]; open(): void; close(): void; toggle(): void; register(commands: Command|Command[]): () => void; all(): Command[]; filter(query: string): Array<{c:Command;ranges:number[][];score?:number}>; matches_hotkey(event: KeyboardEvent): boolean; }
```

## Attributes

Inherits from `HTMLElement`; this class declares no additional observed attributes.

The source's `observedAttributes` list is authoritative. Additional JavaScript properties and methods are represented in the TypeScript declaration above.

## Events

`ui-close`, `ui-open`, `ui-command`

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Event detail is component-specific; inspect the event dispatch in source for its exact payload.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

`ArrowDown`, `ArrowUp`, `PageDown`, `PageUp`, `ArrowLeft`, `Enter`

## Accessibility

**Internal roles:** `status`, `combobox`, `listbox`, `presentation`, `option`

**ARIA attributes:** `aria-live`, `aria-atomic`, `aria-expanded`, `aria-controls`, `aria-autocomplete`, `aria-label`, `aria-activedescendant`, `aria-selected`, `aria-disabled`, `aria-haspopup`

Preserve accessible names, focus behavior, disabled state, and dialog/menu semantics when composing this element.

## Themes and visual behavior

The component inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque with no visible exterior border. Control borders remain restrained and theme-aware.

See [theme-tokens.md](../guides/theme-tokens.md) and the component styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-command-palette hotkey="mod+shift+k"><ui-command label="Open settings" group="Workspace"></ui-command></ui-command-palette>
```


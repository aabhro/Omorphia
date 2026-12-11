# ui-rich-text-editor

**Purpose:** Sanitized lightweight rich text editor.

**Source:** [`src/js/components/advanced-inputs.js`](../../src/js/components/advanced-inputs.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIRichTextEditor } from 'omorphia/components/advanced-inputs';
```

The full browser bundle also registers this element. Use pinned CDN assets for browser delivery.

## Markup

```html
<ui-rich-text-editor name="content" label="Content"></ui-rich-text-editor>
```

## Properties and TypeScript

```ts
export class UIRichTextEditor extends HTMLElement { value: string; readonly disabled: boolean; required: boolean; checkValidity(): boolean; reportValidity(): boolean; readonly textContentValue: string; get readonly(): boolean; getHTML(): string; setLink(url: string): boolean; exec(command: string, value?: string): boolean; focus(options?: FocusOptions): void; }
```

## Attributes

`value`, `placeholder`, `name`, `disabled`, `readonly`, `required`, `label`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-reset`, `ui-invalid`, `ui-input`, `ui-change`

`ui-input` carries the sanitized HTML value while the user edits. `ui-change` is emitted when editing is committed by leaving the editor. The toolbar uses roving focus with arrow keys and exposes pressed state for bold, italic, and underline. The link editor is inline and does not use a blocking prompt.

The toolbar currently uses `document.execCommand` as a compatibility fallback for browser editing operations; this API is deprecated. A Selection/Range plus `beforeinput`/`InputEvent` implementation remains a follow-up migration. Shared component events bubble and are composed by default unless a sensitive event is explicitly scoped.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain their browser keyboard behavior.

## Accessibility

**Internal roles:** `toolbar`, `textbox`

**ARIA attributes:** `aria-label`, `aria-multiline`, `aria-invalid`, `aria-disabled`, `aria-readonly`

Preserve accessible names, descriptions, focus, disabled, and invalid states when composing this component.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque with no visible exterior border. Input controls use restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-rich-text-editor name="content" label="Content"></ui-rich-text-editor>
```

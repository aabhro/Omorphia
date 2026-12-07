# ui-file-upload

**Purpose:** Local file picker and drag/drop with validation.

**Source:** [`src/js/components/advanced-inputs.js`](../../src/js/components/advanced-inputs.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIFileUpload } from 'omorphia/components/advanced-inputs';
```

The full browser bundle also registers this element. Use pinned CDN assets for browser delivery.

## Markup

```html
<ui-file-upload name="documents" accept=".pdf" multiple label="Choose documents"></ui-file-upload>
```

## Properties and TypeScript

```ts
export class UIFileUpload extends HTMLElement { readonly files: File[]; disabled: boolean; required: boolean; openPicker(): void; addFiles(files: File[]): File[]; removeFile(index: number): boolean; checkValidity(): boolean; reportValidity(): boolean; }
```

## Attributes

`name`, `accept`, `multiple`, `disabled`, `required`, `max-files`, `max-size`, `label`, `capture`, `hint`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

`ui-reset`, `ui-input`, `ui-change`, `ui-files`, `ui-error`

Shared component events bubble and are composed by default. Only vetoable actions are cancelable. Event details are component-specific and are defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

No component-specific key handler was found in this class body. Internal native controls retain their browser keyboard behavior.

## Accessibility

**Internal roles:** `group`, `alert`

**ARIA attributes:** `aria-label`, `aria-live`, `aria-disabled`

Preserve accessible names, descriptions, focus, disabled, and invalid states when composing this component.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque with no visible exterior border. Input controls use restrained theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-file-upload name="documents" accept=".pdf" multiple label="Choose documents"></ui-file-upload>
```

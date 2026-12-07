# ui-tag-input

**Purpose:** An array-valued token input with delimiter entry, paste splitting, duplicate prevention, and form serialization.

**Source:** [`src/js/components/workflow-components.js`](../../src/js/components/workflow-components.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UITagInput } from 'omorphia/components/workflow-components';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-tag-input name="labels" label="Labels" max-tags="8" placeholder="Add a label"></ui-tag-input>
```

## Properties and TypeScript

```ts
export class UITagInput extends HTMLElement {
  value: string[]; maxTags: number; disabled: boolean;
  add(value: string): boolean; removeTag(value: string | number): boolean;
  clear(): boolean; checkValidity(): boolean; reportValidity(): boolean;
  focus(options?: FocusOptions): void;
}
```

## Attributes

`name`, `placeholder`, `label`, `disabled`, `max-tags`, `allow-duplicates`, `required`

The source's `observedAttributes` list is authoritative.

## Events

`ui-input` and `ui-change` carry `{ value: string[] }`. `ui-reset` reports the restored array. Empty required values emit `ui-invalid` when validity is reported.

Shared Omorphia events bubble and are composed by default. Event details are component-specific.

## Slots

No named slots.

## Keyboard behavior

Enter or comma adds a token. Backspace on an empty input removes the last token. Pasted comma-, semicolon-, or newline-separated text is split into tokens.

## Accessibility

The selected chips use list semantics. The text control has an accessible label, and a required tag input participates in native form validation.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders and respect reduced motion.

See [theme-tokens.md](../guides/theme-tokens.md) and the styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-tag-input name="labels" label="Labels" max-tags="8" placeholder="Add a label"></ui-tag-input>
```

Use `removeTag(value)` to remove a tag. The native `Element.remove()` method remains available for removing the custom element from the DOM.

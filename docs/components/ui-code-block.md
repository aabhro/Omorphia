# ui-code-block

**Purpose:** A safe code renderer with built-in syntax highlighting, optional line numbers, wrapping, and integrated copy behavior.

**Source:** [`src/js/components/workflow-components.js`](../../src/js/components/workflow-components.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UICodeBlock } from 'omorphia/components/workflow-components';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-code-block language="js" title="Example" line-numbers></ui-code-block>
```

## Properties and TypeScript

```ts
export class UICodeBlock extends HTMLElement {
  value: string; language: string; lineNumbers: boolean; wrap: boolean;
  copy(): Promise<boolean>;
}
```

## Attributes

`language`, `title`, `line-numbers`, `wrap`, `label`

The source's `observedAttributes` list is authoritative.

## Events

No direct custom events are emitted. Clipboard success and error events from the nested `ui-copy-button` bubble through the code block.

Shared Omorphia events bubble and are composed by default. Event details are component-specific.

## Slots

No named slots. Provide code through `value` or initial text content.

## Keyboard behavior

The code region is keyboard-scrollable. The nested copy control is a normal button.

## Accessibility

The code region has a programmatic label. Source is assigned as text content, so markup in the sample is not executed.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders and respect reduced motion.

See [theme-tokens.md](../guides/theme-tokens.md) and the styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-code-block language="js" title="Example" line-numbers></ui-code-block>
```

Built-in highlighting includes JavaScript/TypeScript, JSON, HTML/XML, CSS, Python, shell, SQL, Go, Rust, Java, C, C++, C#, PHP, and Ruby token rules. Other language names render as escaped plain text instead of being misclassified as JavaScript. HTML tag names, attributes, and attribute values use separate tokens; multiline block comments, HTML comments, and Python triple-quoted strings keep their state across lines. Source is escaped before token markup is added. The component does not compile or execute code.

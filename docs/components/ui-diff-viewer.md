# ui-diff-viewer

**Purpose:** A bounded line-based LCS diff viewer with unified and split presentation modes.

**Source:** [`src/js/components/workflow-components.js`](../../src/js/components/workflow-components.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UIDiffViewer } from 'omorphia/components/workflow-components';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-diff-viewer id="diff" mode="unified" label="Changes"></ui-diff-viewer>
```

## Properties and TypeScript

```ts
export class UIDiffViewer extends HTMLElement {
  beforeText: string; afterText: string; mode: 'unified' | 'split';
  refresh(): void;
}
```

## Attributes

`mode`, `label`, `max-lines`

The source's `observedAttributes` list is authoritative.

## Events

`ui-error` is emitted when the requested diff exceeds the configured workload bounds.

Shared Omorphia events bubble and are composed by default. Event details are component-specific.

## Slots

No named slots. Assign `beforeText` and `afterText` properties.

## Keyboard behavior

The rendered diff is readable content. It does not implement a grid-style keyboard interaction model.

## Accessibility

The region has an accessible label and announces its change summary through a polite live region.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders and respect reduced motion.

See [theme-tokens.md](../guides/theme-tokens.md) and the styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-diff-viewer id="diff" mode="unified" label="Changes"></ui-diff-viewer>
```

The default maximum is 500 lines per side. The bounded LCS calculation rejects oversized workloads rather than blocking the main thread indefinitely.

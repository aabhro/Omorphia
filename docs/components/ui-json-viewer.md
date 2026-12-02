# ui-json-viewer

**Purpose:** A bounded, cycle-safe object inspector that renders values as text in an expandable tree.

**Source:** [`src/js/components/workflow-components.js`](../../src/js/components/workflow-components.js)  
**Verified inventory:** [AI/COMPONENT-CATALOG.md](../../AI/COMPONENT-CATALOG.md)

## Import

```js
import { UIJsonViewer } from 'omorphia/components/workflow-components';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-json-viewer id="payload" label="Response payload"></ui-json-viewer>
```

## Properties and TypeScript

```ts
export class UIJsonViewer extends HTMLElement {
  value: unknown; readonly collapsedDepth: number;
  readonly maxDepth: number; readonly maxNodes: number;
  refresh(): void; expandAll(): void; collapseAll(): void;
}
```

## Attributes

`label`, `collapsed-depth`, `max-depth`, `max-children`, `max-nodes`

The source's `observedAttributes` list is authoritative.

## Events

No direct custom events are emitted.

Shared Omorphia events bubble and are composed by default. Event details are component-specific.

## Slots

No named slots. Set the inspected value through the `value` property.

## Keyboard behavior

Disclosure controls are native buttons; browser keyboard behavior is retained.

## Accessibility

The viewer exposes a labelled tree. Depth and node limits prevent huge or cyclic objects from creating unbounded DOM.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders and respect reduced motion.

See [THEME-TOKENS.md](../../THEME-TOKENS.md) and the styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-json-viewer id="payload" label="Response payload"></ui-json-viewer>
```

The default node budget is 2,500 and the maximum configurable budget is 20,000. Values are rendered as text, not interpreted as markup.

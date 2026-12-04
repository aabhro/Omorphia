# ui-filter-builder

**Purpose:** A structured filter-rule editor with field-specific operators and all/any matching.

**Source:** [`src/js/components/workflow-components.js`](../../src/js/components/workflow-components.js)  
**Verified inventory:** [AI/COMPONENT-CATALOG.md](../../AI/COMPONENT-CATALOG.md)

## Import

```js
import { UIFilterBuilder, type FilterField, type FilterRule } from 'omorphia/components/workflow-components';
```

The complete browser bundle also registers this element. Use version-pinned assets for CDN delivery.

## Markup

```html
<ui-filter-builder id="filters" label="Filters"></ui-filter-builder>
```

## Properties and TypeScript

```ts
export interface FilterField { key: string; label?: string; operators?: string[]; }
export interface FilterRule { field: string; operator: string; value: string; }
export class UIFilterBuilder extends HTMLElement {
  fields: FilterField[]; rules: FilterRule[]; matchMode: 'all' | 'any';
  addRule(): boolean; removeRule(index: number): boolean;
  updateRule(index: number, patch: Partial<FilterRule>): boolean;
}
```

## Attributes

`match-mode`, `disabled`, `max-rules`, `label`

The source's `observedAttributes` list is authoritative.

## Events

`ui-change` carries `{ rules, matchMode }`.

Shared Omorphia events bubble and are composed by default. Event details are component-specific.

## Slots

No named slots. Configure fields and operators through the `fields` property.

## Keyboard behavior

Uses native select and input controls internally. Their standard keyboard behavior is retained.

## Accessibility

The rule editor has a programmatic label and uses native controls for field, operator, and value selection. Disabled state prevents editing.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders and respect reduced motion.

See [THEME-TOKENS.md](../../THEME-TOKENS.md) and the styles under [`src/css/`](../../src/css/).

## Example

```html
<ui-filter-builder id="filters" label="Filters"></ui-filter-builder>
```

The component edits structured rules; it does not execute queries, access a dataset, or evaluate filters. Evaluation belongs to the consuming application.

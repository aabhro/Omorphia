# ui-navigation-menu

**Purpose:** Safe links and nested navigation groups.

**Source:** [`src/js/components/navigation.js`](../../src/js/components/navigation.js)  
**Verified inventory:** [guide.MD, component inventory](../../guide.MD#component-inventory)

## Import

```js
import { UINavigationMenu } from 'omorphia/components/navigation';
```

The complete browser bundle also registers this element. Use version-pinned CDN assets for browser delivery.

## Markup

```html
<ui-navigation-menu></ui-navigation-menu>
<script>
document.querySelector("ui-navigation-menu").items = [
  { label: "Overview", href: "/", icon: "home", current: true },
  { label: "Components", icon: "layers", children: [
    { label: "Inputs", href: "/components/inputs", icon: "sliders-horizontal" },
    { label: "Navigation", href: "/components/navigation", icon: "route" }
  ] },
  { label: "Documentation", href: "/docs", icon: "book-open" }
];
</script>
```

## Properties and TypeScript

```ts
export class UINavigationMenu extends HTMLElement { items: NavigationMenuItem[]; }
```

## Attributes

`label`, `orientation`, `items`

The source's `observedAttributes` list is authoritative. Public properties and methods are listed in the TypeScript declaration.

## Events

No direct custom event emission was found in this class body.

Shared component events bubble and are composed by default. Only vetoable actions opt into cancellation. Exact event detail is defined at the source dispatch.

## Slots

No named slot is declared in this component class.

## Keyboard behavior

`Escape`, `ArrowLeft`, `Home`, `End`

## Accessibility

**Internal roles:** `list`

**ARIA attributes:** `aria-label`, `aria-expanded`, `aria-controls`, `aria-current`, `aria-disabled`

Preserve accessible names, status, focus, disabled, and invalid states when composing this element.

## Themes and visual behavior

Inherits Omorphia's semantic `dark`, `light`, `auto`, and scoped theme tokens. Floating surfaces remain opaque and borderless. Controls use restrained, theme-aware borders.

See [theme-tokens.md](../guides/theme-tokens.md) and [`src/css/`](../../src/css/).

## Example

```html
<ui-navigation-menu></ui-navigation-menu>
<script>
document.querySelector("ui-navigation-menu").items = [{ label: "Home", href: "/" }, { label: "Docs", href: "/docs" }];
</script>
```

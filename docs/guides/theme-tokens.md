# Omorphia theme tokens

Omorphia uses semantic CSS custom properties. Components should consume these tokens instead of hard-coding theme colors, typography, radii, elevation, or motion. The source of truth is [src/css/tokens.css](../../src/css/tokens.css).

## Theme selection and scope

Set the theme on the document root or on a component subtree:

```html
<html data-ui-theme="dark">
  <section data-ui-theme="light">
    <ui-calendar></ui-calendar>
  </section>
</html>
```

Supported values are `dark`, `light`, and `auto`. The `auto` mode follows `prefers-color-scheme`. The public `theme` API can read, set, or toggle a theme on a chosen element.

Tokens are inherited, so place an override on the smallest scope that should receive it:

```css
[data-ui-theme="dark"] .workspace {
  --ui-accent: #b58bbf;
  --ui-accent-contrast: #0a0a0a;
}
```

Keep the standard Omorphia palette neutral by default. Accent overrides should remain deliberate and should not turn every action into a filled accent button.

## Semantic token groups

| Group | Tokens | Purpose |
| --- | --- | --- |
| Backgrounds | `--ui-bg`, `--ui-bg-inset`, `--ui-surface`, `--ui-surface-2`, `--ui-surface-3` | Page, inset, and layered component surfaces |
| Text | `--ui-text`, `--ui-text-muted`, `--ui-text-faint` | Primary, secondary, and tertiary text |
| Overlay text | `--ui-overlay-text`, `--ui-overlay-text-muted`, `--ui-overlay-text-faint` | Text on floating surfaces |
| Overlay surfaces | `--ui-overlay`, `--ui-overlay-hover`, `--ui-overlay-selected`, `--ui-overlay-selected-border`, `--ui-overlay-border`, `--ui-overlay-divider`, `--ui-overlay-backdrop` | Menus, popovers, drawers, and their interaction states |
| Accent | `--ui-accent`, `--ui-accent-hover`, `--ui-accent-contrast`, `--ui-accent-soft`, `--ui-focus` | Selected state and keyboard focus |
| Status | `--ui-danger`, `--ui-danger-contrast`, `--ui-danger-soft`, `--ui-success`, `--ui-success-soft`, `--ui-warning`, `--ui-warning-soft`, `--ui-info`, `--ui-info-soft` | Meaningful status and validation |
| Interaction | `--ui-hover`, `--ui-active`, `--ui-border`, `--ui-control-border`, `--ui-control-border-focus` | Hover, pressed, divider, and control boundaries |
| Typography | `--ui-font`, `--ui-font-mono`, `--ui-text-xs`, `--ui-text-sm`, `--ui-text-md`, `--ui-text-lg`, `--ui-text-xl`, `--ui-text-2xl`, `--ui-text-3xl`, `--ui-leading` | Font stacks, type scale, and line height |
| Spacing | `--ui-space-1` through `--ui-space-8` | Consistent component and layout spacing |
| Sizing | `--ui-h-sm`, `--ui-h-md`, `--ui-h-lg`, `--ui-icon-sm`, `--ui-icon`, `--ui-icon-lg`, `--ui-icon-stroke`, `--ui-sidebar-width`, `--ui-sidebar-collapsed-width` | Control, icon, and navigation sizing |
| Shape and elevation | `--ui-radius-sm`, `--ui-radius`, `--ui-radius-lg`, `--ui-shadow-sm`, `--ui-shadow-md`, `--ui-shadow-lg` | Corners and restrained surface separation |
| Motion | `--ui-duration-fast`, `--ui-duration`, `--ui-duration-enter`, `--ui-duration-slow`, `--ui-duration-exit`, `--ui-duration-progress`, `--ui-duration-indeterminate`, `--ui-duration-spin`, `--ui-duration-shimmer`, `--ui-duration-skeleton`, `--ui-duration-pulse`, `--ui-ease`, `--ui-ease-enter`, `--ui-ease-exit` | Timing and easing, with reduced-motion overrides |
| Data visualization | `--ui-chart-series-1` through `--ui-chart-series-6`, `--ui-chart-grid` | Theme-aware chart lines, bars, and grid |

## Sizing and density policy

Standard control heights use `--ui-h-sm` (32px), `--ui-h-md` (40px), and `--ui-h-lg` (44px). Icon sizes, spacing, typography, and radii use their matching shared scales. Components that benefit from a public `size` choice expose the small/medium/large contract; components with different geometry (tables, charts, editors, trees, timelines) keep their own documented layout controls.

Omorphia does not add a universal `density` attribute. A global density switch would conflate unrelated concepts such as table row height, editor line spacing, chart padding, and control height. Use semantic tokens or component-specific documented sizing where the meaning is clear. Defaults remain medium and compact without making the default interface crowded.

## Component token contract

- Navigation, toolbar, menubar, context menu, and shortcut styles use the text, hover, focus, overlay, radius, and shadow tokens.
- Charts use the chart-series and chart-grid tokens. Defaults derive from the current scoped text, status, and border tokens. Additional series cycle through the six available semantic colors.
- Calendar selection and focus use accent, text, hover, and focus tokens.
- Kanban columns and cards use inset/surface, text, radius, and shadow tokens.
- Floating panels use opaque overlay surfaces. Do not introduce gray replacement panels, borders around menus, or glow effects.

## Implementation rules

1. Prefer semantic tokens over literal color values in component styles.
2. Use the same component in dark, light, auto, and nested theme scopes.
3. Add a new token only when a reusable semantic role exists. Avoid component-specific tokens that duplicate an existing role.
4. Ensure text, selected, disabled, invalid, and focus states remain distinguishable.
5. Use semantic duration/easing tokens for normal transitions and animations. The only ordinary literal durations allowed in component CSS are the deliberate near-zero values inside reduced-motion overrides. Motion must not be required to understand state or complete an action.
6. Keep layout values in the existing spacing and sizing scale where it fits. Use component-local constants only for geometry that cannot reasonably be shared.
7. Test custom overrides at the component scope as well as the root scope.

## Verification

Run `npm test` after token or component-style changes. The consistency suite checks that component styles use the shared semantic tokens, and the accessibility and visual suites cover interaction states across supported themes.

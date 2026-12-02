# Accessibility audit and testing

Omorphia uses native custom elements and native interactive controls wherever possible. Components must preserve platform keyboard behavior, expose meaningful names and states, and remain usable without animation.

This document describes the current automated coverage and the manual release checks. It is not a claim of WCAG conformance or a substitute for assistive-technology testing.

## Automated checks

Run from a clean install:

```sh
npm ci
npm run build
npm run test:a11y
npm run test:types
npm run test:visual
npm run test:cross-browser
```

- `tests/accessibility.mjs` checks toolbar, context menu, menubar, navigation menu, shortcut display, chart, calendar, Kanban, authentication input labels, passkey action naming, verification-code grouping, and live status regions.
- `tests/advanced-components.mjs`, `tests/v2-components.mjs`, and `tests/smoke.mjs` cover keyboard interaction, focus movement, disabled states, selection, event behavior, 50,000-item virtual-list windowing, large-tree limits, date range validity, editor selection/paste sanitization, and tour target removal.
- `tests/visual-regression.mjs` checks representative dark and light showcase states, 320px and 390px mobile layouts, touch-operated navigation, no horizontal overflow, and reduced-motion timing. Visual snapshots do not establish accessible contrast, real-device zoom/forced-colors behavior, or screen-reader output.
- `tests/cross-browser.mjs` exercises representative component interactions in Chromium, Firefox, and WebKit.
- `tests/legacy-api-audit.mjs` checks registration-to-catalog and registration-to-type-map parity, cleanup hooks for modules with global listeners, and theme-token usage. It is a structural audit, not a per-platform assistive-technology certification.
- Type declarations are checked separately with the strict TypeScript fixture.

The automated suite is intentionally component-focused. It does not currently run a full axe-core scan, test every component/state combination, or certify a WCAG conformance level.

## Component requirements

- Every interactive control has a programmatic name. Icon-only controls require an accessible label.
- Menus, menubars, toolbars, navigation, charts, grids, and progress indicators expose the appropriate role and state. Do not add redundant roles when native semantics are sufficient.
- Keyboard interactions follow the relevant platform pattern. Focus remains visible, predictable, and within the active interaction.
- Opening a floating surface provides a clear focus destination. Escape closes dismissible surfaces, and focus returns to the invoking element when it remains connected.
- Disabled and unavailable items cannot be activated by pointer or keyboard.
- Charts provide a text alternative through their data table. Calendar dates expose full localized labels and a single tab stop. Kanban cards provide keyboard movement controls in addition to drag and drop.
- Validation errors and asynchronous state changes must be programmatically associated with the affected control.
- Motion is supplementary. Respect `prefers-reduced-motion` and never make animation a prerequisite for an action.

## Manual release checklist

Complete these checks against the release candidate, not only the development branch:

- [ ] Keyboard-only pass for every component, including open, close, selection, cancellation, and focus restoration.
- [ ] NVDA with Firefox or Chrome on Windows.
- [ ] VoiceOver with Safari on macOS and iOS.
- [ ] TalkBack with Chrome on Android.
- [ ] 200% and 400% zoom, narrow viewport, portrait orientation, and touch input.
- [ ] High-contrast/forced-colors mode and visible focus in both themes.
- [ ] Contrast review for text, icons, focus, selected, disabled, and validation states.
- [ ] Form labels, descriptions, required/invalid state, reset, and fieldset-disabled behavior where applicable.
- [ ] Reduced-motion behavior for every animated interaction.

Record browser/OS versions, assistive technology versions, test cases, and any known limitations before declaring the release candidate ready.

## Reporting issues

Include the component tag, browser and version, theme, input method, expected behavior, actual behavior, and a minimal reproduction. Accessibility regressions should be treated as functional bugs.

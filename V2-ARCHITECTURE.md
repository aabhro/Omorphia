# Omorphia 2.0 Architecture

> Status: implemented architecture baseline; v2.0.0-rc.1 validation in progress
> Compatibility target: selective breaking changes
> Core runtime: framework-free native custom elements, browser APIs, and plain CSS

This document defines the technical direction for Omorphia 2.0. It is intended to guide implementation and code review. It does not make a proposed component API public by itself. Public APIs become stable only after implementation, tests, types, catalog documentation, and release review.

## 1. Architectural goals

1. Keep the browser runtime small, dependency-light, and framework-free.
2. Make custom elements predictable to compose and safe to mount, update, and remove.
3. Reuse shared behavior without forcing unrelated components into one abstraction.
4. Keep CSS tokens and component styles theme-aware.
5. Make accessibility, form behavior, and cleanup part of the component contract.
6. Support complete and modular distribution without fragmenting the public API.
7. Make source, types, catalog, showcase, and generated bundles agree.

## 2. Non-goals

- No React, Vue, Svelte, or other framework dependency in the core runtime.
- No server, authentication provider, or application backend bundled into the library.
- No Omorphia Studio.
- No runtime theme editor or mandatory configuration dashboard.
- No replacement of stable components solely to make the internals look uniform.
- No component additions without a distinct use case and verified API.

## 3. Repository boundaries

```text
src/
  css/
    tokens.css
    base.css
    <component-group>.css
    authentication.css
  js/
    core/
      dom.js
      lifecycle.js
      focus.js
      floating.js
      date.js
      time.js
      timing.js
      search.js
      index.js
    components/
      breadcrumbs.js
      data-visualization.js
      workflow-components.js
      <component>.js
    authentication/
      controls.js
      inputs/
      methods/
      security/
      flows/
    icons.js
    icon-data.js
    index.js
types/
  index.d.ts
tests/
  utilities.mjs
  smoke.mjs
  advanced-components.mjs
  browser.mjs
  visual-regression.mjs
  types.fixture.ts
scripts/
  build.mjs
  gen-icons.mjs
showcase/
  component-browser.js
  component-browser.css
AI/
  AGENT-PROMPT.md
  COMPONENT-CATALOG.md
```

The existing repository is already organized around these areas. V2 should strengthen the boundaries rather than perform a wholesale directory rewrite.

### Ownership rules

- `src/js/core/`: small browser-level primitives with no component-specific presentation. `lifecycle.js` owns listener, observer, timer, animation-frame, and abort cleanup. `focus.js` provides focusable discovery, focus entry, and focus restoration. `dom.js` remains the shared source for safe DOM helpers and composed `ui-*` event dispatch.
- `src/js/components/`: custom element implementations and component-level orchestration.
- `src/js/authentication/`: optional browser-side authentication helpers and controls. Backend responsibilities remain outside Omorphia.
- `src/css/tokens.css`: semantic design tokens and theme mappings.
- `src/css/`: component and component-group styles.
- `types/index.d.ts`: public TypeScript contract.
- `AI/COMPONENT-CATALOG.md`: verified human and agent component inventory.
- `index.html` and `showcase/`: documentation and working component reference.
- `dist/`: generated build output only. Never edit it manually.
- `tests/`: behavior, API, browser, visual, accessibility, and consistency checks.

## 4. Runtime layers

### Layer A: browser primitives

Shared utilities should remain small and focused:

| Concern | Responsibility |
| --- | --- |
| DOM | Safe querying, composed-tree traversal, element creation, attribute helpers |
| Events | Consistent CustomEvent creation and dispatch |
| Lifecycle | Listener, observer, timer, and async-task cleanup |
| Focus | Focusable element discovery, focus restoration, focus scopes |
| Keyboard | Reusable key normalization and roving focus helpers |
| Floating | Portal ownership, placement, collision handling, stacking, nested surfaces |
| Timing | Transition completion, cancellation, reduced-motion-aware scheduling |
| Validation | Shared validity and form-value helpers |
| Search | Shared matching and highlighting behavior |
| Theme | Token inheritance and scoped-theme synchronization |

Do not build a generic abstraction until multiple components demonstrate the same need. Utilities must not become a second component framework.

### Layer B: custom elements

Each component owns its semantics, rendering, state, and public API. Shared primitives are dependencies, not hidden owners of component state.

A component should:
- Extend the appropriate native element base.
- Register once through a consistent definition path.
- Observe only attributes that affect behavior.
- Keep property and attribute behavior synchronized where documented.
- Render safely without treating user-provided strings as HTML.
- Avoid unnecessary re-rendering that destroys focus, selection, or editor state.
- Emit documented events for meaningful state changes.
- Clean up listeners, observers, timers, portals, and pending async work when disconnected.
- Reconnect safely when the same element is inserted again.

### Layer C: styles

Component styles consume semantic `--ui-*` tokens. A component must not hard-code a theme color where a token exists.

Styles should be grouped by component domain and included by the build in a documented order. The complete stylesheet remains available. Focused CSS modules must include the dependencies they require or clearly state that `core` must load first.

### Layer D: public entry points

The public API is exposed through:
- Classic global bundle: `Omorphia`.
- Complete ES module bundle.
- Individual or category ES module entry points generated from source modules.
- Complete CSS bundle.
- Focused CSS modules.
- Optional authentication distribution through the typed `omorphia/authentication` ESM entry, without duplicating component registration or the shared runtime.

The build must make the supported entry points explicit. Do not rely on undocumented deep imports as public API.

## 5. Component lifecycle contract

The recommended lifecycle pattern is:

1. **Construction:** initialize internal state only. Avoid reading layout or depending on children that may not exist yet.
2. **Connection:** bind listeners, initialize child-dependent behavior, observe required changes, and render the current state.
3. **Attribute change:** update only the affected state and presentation. Preserve active focus and user input.
4. **Disconnection:** abort pending work and release every owned resource.
5. **Reconnection:** reinitialize cleanly without duplicate listeners, stale timers, or duplicate portal nodes.

### Cleanup ownership

Every resource must have a clear owner:
- Event listeners are removed by the element that registered them.
- Observers are disconnected by their owner.
- Timers and animation frames are cancelled by their owner.
- Async work receives an AbortSignal where possible.
- Portalled surfaces are removed or returned by their owning component.
- Global listeners are shared through a registry only when the registry itself has reference-counted cleanup.

Avoid relying on garbage collection to clean up global listeners that retain component instances.

## 6. Public event contract

Public component events use the `ui-` prefix and kebab-case names.

Recommended defaults:
- Dispatch a `CustomEvent`.
- Set `bubbles: true` and `composed: true` for user-observable component events unless there is a documented reason not to.
- Use `cancelable: true` only for events that intentionally allow a consumer to veto an operation.
- Put structured event data in `detail`.
- Do not emit duplicate change events for one user action.
- Distinguish live input from committed change where both are useful.
- Document exact event timing and payload shape.

Examples of established patterns include `ui-input`, `ui-change`, `ui-open`, `ui-close`, and cancellable pre-action events. V2 should normalize inconsistencies carefully and preserve aliases when compatibility requires them.

## 7. Form-associated behavior

Form controls must provide a predictable browser form contract. Where supported and appropriate, use form-associated custom elements. Otherwise, document and test the chosen hidden-input or form-bridge strategy.

A form control API should consider:
- `name`, `value`, `disabled`, `required`, and documented constraints.
- Label association and accessible naming.
- `checkValidity()`, `reportValidity()`, and `validity` behavior where supported.
- Form submission and reset.
- Disabled fieldset behavior.
- Programmatic value updates.
- Input and change event semantics.
- Empty, invalid, and default values.

Do not claim native form association unless the implementation uses and tests the browser contract.

## 8. Floating surfaces and focus

Menus, popovers, dropdowns, command panels, search panels, tooltips, date/time panels, dialogs, and drawers must use shared placement and stacking primitives where practical.

The shared floating contract should define:
- Portal root and ownership.
- Layer ordering and nested surfaces.
- Anchor measurement and viewport collision handling.
- Scroll and resize updates.
- Outside interaction and Escape dismissal.
- Parent-child dismissal behavior.
- Focus entry, trapping where appropriate, and restoration.
- Cleanup when the trigger, anchor, or component disconnects.
- Scoped theme inheritance.

Visual contract:
- Dark overlays use opaque `#0a0a0a` surfaces through the existing overlay tokens.
- Light overlays use the corresponding opaque light surface.
- Floating surfaces have no visible border or outline.
- Inputs and buttons retain subtle theme-aware control borders.
- No gray overlay panels, glow, frosted glass, directional illumination, gradient-masked edges, or perimeter effects.
- Motion reuses the shared trigger-to-surface transition and respects `prefers-reduced-motion`.

## 9. Design tokens and themes

The current token contract is the foundation. V2 should extend it deliberately rather than rename tokens wholesale.

Token groups:
- Color: background, inset, surface levels, overlay, text levels, accent, semantic status colors, hover, active, focus, and borders.
- Typography: family, mono family, scale, line height, and weights where needed.
- Spacing: a consistent scale.
- Geometry: control heights, radii, icon sizes, and sidebar dimensions.
- Elevation: restrained shadows for layered surfaces.
- Motion: duration and easing tokens.
- Layering: documented z-index roles for floating UI.

Theme modes:
- Dark.
- Light.
- Auto via system preference.
- Custom root overrides.
- Scoped theme overrides on component containers.

All state colors must map through semantic tokens. Components should not assume that accent means a saturated brand color. The default neutral theme remains neutral.

## 10. Component API design

Before adding a public element, record:
1. User need and why existing components cannot satisfy it.
2. Element name and responsibility.
3. Attributes and reflected properties.
4. Methods and return values.
5. Events and payloads.
6. Slots and child constraints.
7. Keyboard interaction model.
8. Form behavior, if applicable.
9. Theme and motion behavior.
10. Tests, types, documentation, and showcase requirements.

Prefer:
- Small explicit APIs over many boolean attributes.
- Properties for structured data such as rows, columns, or step definitions.
- Attributes for serializable configuration.
- AbortSignal for cancellable asynchronous operations.
- Stable identity keys for data-driven rendering.
- Composition over overlapping components.

Do not create a new element when an existing element plus a documented composition provides the same behavior.

## 11. Distribution and build

The build is responsible for:
- Version injection.
- Classic and ES module bundles.
- Modular component and authentication bundles.
- Complete and modular CSS.
- Icon bundling.
- SRI generation.
- Reproducible output from a clean checkout.

Build invariants:
- `src/` is the only implementation source.
- `dist/` is generated and should be clean before each build.
- Package metadata, lockfile, README version references, and generated banner versions must agree at release time.
- CI must build from a clean install and fail on stale or inconsistent generated files.
- Stable CDN tags are immutable. Development consumers may use `@main`; production consumers should pin exact releases.

## 12. TypeScript and package contract

Type declarations describe the same API as runtime source. They are not an independent API definition.

The type suite should verify:
- Every registered custom element appears in `HTMLElementTagNameMap`.
- Public properties and methods have accurate types.
- Event details are typed where possible.
- Exported helpers match runtime exports.
- Optional modules do not leak into the core type surface incorrectly.

Package exports should be explicit and tested. Avoid undocumented deep imports. Keep the package usable from plain browser JavaScript without a bundler.

## 13. Testing architecture

| Test layer | What it verifies |
| --- | --- |
| Utilities | DOM, timing, focus, floating, date/time, and search helpers |
| Component unit tests | State, properties, attributes, events, keyboard, and cleanup |
| Integration tests | Composition, forms, overlays, nested surfaces, and async flows |
| Browser tests | Actual browser APIs and cross-component behavior |
| Visual regression | Dark/light, desktop/mobile, popup geometry, and component previews |
| Accessibility | Automated rules plus manual keyboard and screen-reader review |
| Type tests | Declarations and public exports |
| Consistency tests | Registration, catalog, README, CSS modules, build, and release metadata |
| Performance tests | Bundle size, startup/registration, large data, and mount/unmount |

A passing unit test does not replace a browser test for focus, layout, pointer, clipboard, popover, or form behavior.

## 14. Documentation as a tested contract

For every public component, the catalog and docs should cover:
- Purpose and import path.
- Minimal working markup.
- Attributes and reflected properties.
- Properties, methods, events, and slots.
- Keyboard and accessibility behavior.
- Form behavior and validation.
- Theme and reduced-motion behavior.
- Async behavior and error handling.
- Browser support and known limitations.

The showcase must use the same public API that consumers use. The component catalog must be checked against actual registration and type declarations.

## 15. Authentication and security boundary

Authentication modules are browser-side helpers. They may prepare requests, use WebAuthn browser APIs, generate or verify local TOTP values, hash recovery codes, or manage client-side request state. They do not establish trust by themselves.

The application backend must:
- Verify passwords and credentials.
- Verify WebAuthn challenges, origins, and relying-party IDs.
- Store TOTP secrets securely and enforce replay/rate limits.
- Consume recovery codes atomically and once only.
- Exchange OAuth codes using server-held secrets.
- Validate OAuth state and PKCE.
- Issue, rotate, revoke, and authorize sessions.
- Enforce authorization and rate limits.
- Use secure, HttpOnly, SameSite cookies where appropriate.

Never expose client secrets or imply that client-side checks are security enforcement.

## 16. Migration and compatibility

V2 uses selective breaking changes. For each change:
- Identify the exact affected public surface.
- Explain why compatibility cannot reasonably be retained.
- Provide before/after examples.
- Provide a migration path.
- Add deprecation aliases where feasible.
- Add regression tests for both the new behavior and compatibility window.

Do not change existing APIs simply to make naming more uniform. Public API stability is more important than internal symmetry.

## 17. Architecture decision records

Substantial architectural decisions should be recorded in short ADRs before implementation. An ADR includes:
- Context and problem.
- Considered options.
- Decision.
- Compatibility impact.
- Performance and accessibility impact.
- Test plan.

Initial decisions:
- **ADR-001:** Keep the core framework-free and custom-element based.
- **ADR-002:** Selective breaking changes with explicit migration paths.
- **ADR-003:** Keep the current Omorphia visual language and semantic token contract.
- **ADR-004:** No Omorphia Studio in v2.
- **ADR-005:** Generated distribution files remain build output, never hand-authored.


## 11. Workflow and developer components in the RC

The release candidate adds `workflow-components.js` and its paired `workflow-components.css`. The module groups distinct primitives that do not replace existing controls:

- Date range composition over the existing date picker.
- Fixed-height virtual list for large flat collections.
- Tag input for free-form token sets.
- Structured filter-rule editor, leaving evaluation to the consumer.
- Bounded, cycle-safe JSON inspector.
- Escaped code block that reuses the existing copy action.
- Bounded line-based diff viewer.
- Integer-seconds duration input with typed-draft validity.
- Bounded semantic activity feed.

The stylesheet uses semantic `--ui-*` tokens. The source is exported from the global API and generated modular ESM path. The same component list is represented in the type map, the dedicated modular declaration, the component catalog, the showcase, and the package checks.

Performance contracts are explicit: virtual list item heights are fixed; table page size is bounded; tree depth and visible-node count are capped; JSON traversal and diff calculation have bounded work. These controls avoid promising general-purpose virtualization or background processing that the runtime does not implement.

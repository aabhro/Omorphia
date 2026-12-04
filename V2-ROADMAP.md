# Omorphia 2.0 Roadmap

> Status: preparing `v2.0.0-rc.1`
> Target: `v2.0.0` (release candidate `v2.0.0-rc.1`)
> Working branch: `feat/omorphia-v2-foundation`
> Stable line: `v1.x` remains supported until the v2 release is ready.

Omorphia 2.0 is a complete, framework-free design system for the browser. It will expand the library's component coverage, strengthen its foundations, improve accessibility and reliability, and make the public API and documentation easier to use.

This roadmap is a delivery plan, not a claim that every item is already implemented. Work is tracked by phase and must pass the acceptance gates below before release.

## Current RC preparation work

The current candidate retains seven focused workflow elements: date range picker, tag input, filter builder, code block, diff viewer, duration input, and activity feed. The JSON viewer and virtual list were removed after showcase review because they did not provide enough practical value. The code block now includes a dependency-free syntax highlighter.

The legacy API/lifecycle/theme audit is recorded in `LEGACY-API-AUDIT.md`. Browser-side passkey hardening and the consuming application's mandatory WebAuthn/backend checklist are recorded in `SECURITY-AUTHENTICATION.md`. Neither document certifies manual assistive-technology tests or a backend that is not part of this repository.

## Product decisions

- **Product direction:** complete design system, not only a component collection.
- **Compatibility:** selective breaking changes. Preserve stable APIs where possible, document intentional changes, and provide migration paths.
- **Framework stance:** framework-free core built on native custom elements, browser APIs, and plain CSS. Framework adapters may be documented separately, but are not runtime dependencies.
- **Studio:** no Omorphia Studio in this release.
- **Visual direction:** retain Omorphia's current visual language and token contract. Near-black dark surfaces, neutral light surfaces, restrained control borders, opaque borderless floating surfaces, compact geometry, readable typography, and purposeful motion. No glow, illumination, gradient edge effects, or decorative borders.
- **Distribution:** CDN-first, with classic global and ES module entry points. Modular imports remain a first-class use case.
- **Security:** browser helpers never replace server-side authentication, authorization, credential verification, or session security.

## Release principles

1. Source under `src/` is authoritative. Generated `dist/` files are produced only by the build.
2. Existing component behavior is preserved unless an API change is explicitly approved and documented.
3. Every new component must solve a distinct, reusable need. Do not add components to inflate the count.
4. Components must share primitives for lifecycle, events, focus, floating layers, validation, theming, and motion where those primitives fit.
5. Every public API must have tests, a working showcase example, catalog documentation, and type declarations.
6. A component is not complete because it renders. Keyboard use, screen readers, forms, disabled states, themes, reduced motion, touch, and cleanup are part of the feature.
7. No release is cut while required CI checks are failing.

## Phase 0: baseline and repository health

- [x] Inspect current package, source tree, component inventory, build, tests, and CI workflow.
- [x] Confirm current stable baseline: package version `1.5.0`, 53 registered elements.
- [x] Create the v2 working branch from current `main`.
- [x] Record architecture and release scope in this roadmap and `V2-ARCHITECTURE.md`.
- [x] Capture repeatable baseline bundle sizes from clean CI builds.
- [x] Capture representative synthetic component performance (startup, calendar, 100-card Kanban move, and 30 toolbar mount/unmount cycles).
- [x] Run a checked source/catalog/TypeScript-tag-map inventory, add modular declarations for the new workflow module, and align README, catalog, and showcase. The full per-component property/event review is separately recorded as a manual gate in `LEGACY-API-AUDIT.md`.
- [x] Add a structural cleanup audit for modules with global listeners and observers; fix rich-text listener reconnection, tour observer cleanup, pointer cancellation/disconnect paths, and command disposer identity. Manual host-framework integration remains open.
- [x] Add structural theme-token checks, targeted keyboard/ARIA/form regressions, and fix date-grid semantics, switch thumb token use, and tour backdrop/highlight styling. Automated theme and state guards are part of CI. Manual assistive-technology, real-device, touch, zoom, and forced-colors testing is outside this browser-library release scope and is not represented as completed.
- [x] Add workflow CSS and JS module paths, modular declarations, lockfile RC version, SRI/package assertions, and a release-candidate artifact workflow. Exact tagged CDN propagation is checked after the RC branch workflow.
- [x] Record current browser support and test coverage gaps. README documents current evergreen targets and Playwright Chromium/Firefox/WebKit coverage. Physical Safari/iOS/Android and assistive-technology testing is consuming-application validation, not a library release gate.

**Recorded clean-build bundle baseline (CI, package v1.5.0):**

| Build | CSS output | JS output |
| --- | ---: | ---: |
| Stable `main` baseline | 91.4 kB | 212.0 kB |
| V2 foundation with `ui-copy-button` | 91.6 kB | 215.0 kB |

The initial copy component added approximately 0.2 kB of CSS and 3.0 kB of JavaScript to the reported build output. These are build-reported sizes, not compressed transfer sizes. Future performance work should record gzip/Brotli sizes and runtime measurements separately.

**Exit gate:** the current behavior and distribution contract are documented, and known defects are listed with reproduction steps.

## Phase 1: core architecture and shared primitives

- [x] Define a shared lifecycle scope and cleanup pattern for component-owned resources.
- [x] Establish the shared `ui-*` event dispatch baseline: bubbling and composed by default, cancellation opt-in for vetoable actions. Component event names, source-derived behavior, keyboard interactions, and slots are recorded in the per-component reference pages and covered by focused regressions where applicable.
- [x] Consolidate demonstrated shared behavior in `src/js/core/` for DOM/events, lifecycle, focus, keyboard, floating layers, date/time, timing, search, and theme handling. Validation stays component-specific where constraints differ; no generic form framework was added.
- [x] Complete the inventory-wide native form contract for applicable controls: named value serialization, disabled/required behavior, native constraint validation, reset, `FormData`, `formdata`, and disabled-fieldset semantics. Native inputs retain browser form participation; composite controls use unnamed validation proxies and their existing hidden named fields. Reset coverage includes text inputs, textareas, choices, range, selects, date/time/date-range, tag input, combobox, file upload, color picker, number input, OTP, rich text, duration, and rating.
- [x] Standardize network-backed async work around `AbortSignal` and stale-result guards. Search and combobox cancel superseded queries; username availability ignores stale same-value responses; passkey and verification controls abort on disconnect/disable/config changes; backend helpers forward caller signals. Clipboard and browser-popup operations remain inherently user-agent controlled.
- [x] Define shared floating-surface ownership, nesting, stacking, dismissal, focus restoration, portal cleanup, and theme inheritance. Nested popover, context-menu, tooltip, modal, drawer, and tour lifecycle regressions cover the implemented contract.
- [x] Define stable package entry points for the global bundle, complete ESM, per-component ESM, CSS modules, core keyboard helpers, and the optional typed `omorphia/authentication` subpath.
- [x] Add architecture guards for registration/catalog/tag-map parity, modular import resolution, public exports, package contents, and SRI. Each registered component has a source-linked reference page with its public attributes, properties, methods, emitted events, slots, keyboard behavior, accessibility hooks, theme behavior, and markup example.

**Exit gate:** shared behavior is implemented once where practical, documented, and covered by focused tests. Existing public behavior remains compatible or has an approved migration.

## Phase 2: component coverage

Current v2 branch inventory: 68 registered custom elements. The progress ring and stat card remain as compact data-display primitives. The chart, sparkline, password-control, and passkey-control elements were removed after the final usefulness review; their standalone APIs and the rest of the authentication helpers remain where applicable. Remaining work focuses on existing components and release foundations, not expanding the component count.

New components are proposals until their API and implementation pass review. Each item must be checked against existing elements first. Similar elements should be composed rather than duplicated.

### Navigation and command surfaces

- [x] Context menu
- [x] Menubar
- [x] Navigation menu
- [x] Toolbar
- [x] Breadcrumbs
- [x] Shortcut display / shortcut binding helper

### Data display and visualization

- [x] Progress ring
- [x] Stat card
- [x] Breadcrumbs
- [x] Calendar
- [x] Kanban board

### Files and media

- [x] Copy action control

### Advanced input and interaction

No additional standalone input components are planned for the v2 scope. Existing input primitives should be composed where possible. Specialized controls should be considered only when a concrete application use case justifies the maintenance, accessibility, and localization cost.

### Explicitly out of scope for v2

The following proposals were removed because they add narrow or overlapping functionality without strengthening the core design system enough to justify their cost:

- Dock-style navigation: can be composed from existing navigation and toolbar primitives.
- Image viewer/gallery and file preview/list: application-level media experiences, not foundational UI primitives.
- Upload progress as a standalone element: use the existing progress primitives alongside application upload state.
- A second range-slider API: avoid duplicating the existing range input.
- Signature pad: specialized capture surface with a high interaction and accessibility burden.
- Phone input and country selector: require application-specific validation, datasets, and localization decisions.
- Command input: overlaps with search and the existing command palette.

These may be reconsidered after v2 based on real usage, but they are not v2 release tasks.

### Existing component upgrades

- [x] Data table: stable row identity and selection persistence across reorder/refresh.
- [x] Data table: validate supplied row keys and column keys, retain stable selection identity across reorder/refresh when `row-key` is set, keep at least one column visible, reset stale sorting, and clamp page size to 1–500. Target-device profiling with representative production datasets is optional consumer validation.
- [x] Tree view: reject disabled source/target moves, self moves, and descendant cycles. Normalize duplicate IDs while preserving keyboard navigation and selection semantics.
- [x] Tree view: normalize unique IDs, guard cycles, cap normalization depth at 100, and cap expanded visible nodes (default 5,000; configurable to 100,000) without dropping source data. A 50,000-node regression guards the DOM budget; nested buttons do not add tab stops, Right Arrow follows the APG expand-then-enter model, and focus enters on the selected node. Production workload profiling on target devices is optional consumer validation.
- [x] Combobox and multi-select: async search cancellation, creation, grouping, selected-value chips, disabled-state removal, and shared popup geometry are implemented and regression-tested. Consumer-specific collision and viewport composition checks are optional; automated interaction coverage remains in CI.
- [x] Rich text editor: sanitize pasted and assigned markup to an allowlist, validate link protocols, preserve in-editor selection for toolbar commands, expose distinct disabled/readonly semantics, and clean up/reconnect document listeners. Consumer-specific browser/editor integration checks are optional downstream validation.
- [x] Time picker: preserve invalid typed drafts, expose validity helpers, and exclude invalid values from form submission. Dial and keyboard selection remain supported; pointer cancellation and host disconnection roll back an in-progress dial preview.
- [x] Date/time pickers: date bounds/contradictions fail closed, required/disabled validity and form exclusion are covered, the date grid has explicit week rows and native day buttons, locale fallback works, and pointer cancellation/disconnect rolls back. Keyboard/focus behavior has focused automated regressions. Consumer-specific viewport collision testing is optional.
- [x] Split panel: pointer-specific resizing, cancellation rollback, disconnect cleanup, keyboard sizing, and persistence.
- [x] Split panel: optional `collapse-at` host-width collapse stacks panes and switches separator orientation/keyboard resizing; automated threshold and reconnection regressions are added. Responsive and browser behavior is covered by automated viewport/browser tests. Physical touch-device checks are not a library release gate.
- [x] Command palette: prevent stale registration cleanup from deleting a replacement command; clean up the shared global shortcut listener when the final palette disconnects.
- [x] Command palette: nested command groups, parent navigation with Left Arrow, accessible breadcrumbs, polite result announcements, and replacement-safe registration cleanup are implemented and tested. Live-region roles and status semantics are structurally covered by automated accessibility checks. Screen-reader testing is consumer validation.
- [x] File upload: local validation, drag/drop, Enter/Space activation, single/multiple limits, and native form-field behavior are tested. The element only selects files; upload transport remains the consuming application's responsibility.
- [x] Tour: skip missing, CSS-hidden, and ARIA-hidden targets; scan to available steps; handle target removal; fall back when scrolling APIs fail; and clean up observers/listeners with focus restoration.
- [x] Authentication control implementation baseline: password/email/username labels, passkey action naming, one-time-code grouping, live status regions, and semantic-token-only authentication CSS are covered by automated structural/theme guards. Automated semantics and browser-side authentication tests are included. Manual assistive-technology/device testing and consuming-backend verification are explicitly outside this repository's release scope.

**Future component admission gate (policy, not an unfinished v2 deliverable)**

- Confirm an equivalent element or composition does not already satisfy the need.
- Review the API before implementation.
- Verify dark, light, and scoped theme behavior.
- Preserve opaque, theme-aware floating surfaces without overlay borders or gray panel substitutions.
- Verify keyboard, screen-reader, pointer, touch, and reduced-motion behavior.
- Update tests, types, catalog, README, and showcase.
- Measure bundle cost and dependency impact.

## Phase 3: design system

- [x] Audit and document semantic tokens for color, typography, spacing, sizing, radius, elevation, motion, and layering in `THEME-TOKENS.md`. The legacy CSS token audit is automated in `tests/legacy-api-audit.mjs`.
- [x] Ensure current component CSS consumes semantic theme tokens. The audit rejects fixed palette colors outside the token source and the intentional color-spectrum visualization.
- [x] Support dark, light, auto, custom root themes, and scoped component themes through semantic tokens and nested floating-surface theme synchronization. Real-browser visual comparison remains manual.
- [x] Keep component-level tokens scoped to actual customization needs; shared surface, text, border, motion, spacing, and radius contracts remain semantic.
- [x] Establish a shared sizing scale with 32/40/44px control heights, icon sizes, spacing, typography, and radius tokens. Components expose size variants where the concept fits. No universal density attribute is added: tables, editors, charts, trees, and form controls have different meaningful density dimensions; the documented policy avoids a misleading global switch.
- [x] Define shared semantic tokens and baseline state patterns for borders, radius, hover, pressed, disabled, selected, invalid, and focus. Theme/lifecycle guards cover token use and representative component states. Final per-component state/contrast comparison remains a manual visual gate.
- [x] Normalize ordinary transition/animation durations and easing through semantic tokens, including progress, indeterminate, spin, shimmer, skeleton, and live-status pulse. Global reduced-motion overrides are retained and audited; per-component reduced-motion behavior remains in the manual checklist.
- [x] Verify floating surfaces use opaque theme-aware surfaces without visible exterior borders through source guards and visual regression tests.
- [x] Add token and theme regression tests for dark/light scope propagation, nested floating surfaces, neutral surfaces, and restrained focus treatments.

**Exit gate:** every component has coherent dark/light/scoped theme behavior without component-specific color hacks.

## Phase 4: accessibility and reliability

- [x] Add automated structural checks for accessible names, roles, states, relationships, live regions, and error descriptions across representative components. Assistive-technology testing on physical devices is application-owned validation, not a library release gate.
- [x] Add automated keyboard-model coverage for buttons/toolbars, menus, tabs, trees, grids, comboboxes, dialogs, calendars, and pickers. Per-component keyboard behavior is documented and the supported keyboard models have automated regressions; downstream applications should validate their own compositions.
- [x] Add regression checks for focus entry, modal/drawer trapping, restoration, and component disconnection across the implemented overlay and workflow controls. Automated focus regressions cover the shared overlay and workflow primitives. Consumer-specific nested composition testing is optional.
- [x] Verify semantic form participation, constraint validation, `FormData`, the `formdata` event, and disabled-fieldset behavior across the applicable control inventory. CI covers named value serialization, required-field blocking, reset, disabled fieldsets, and the first-legend exception in DOM tests and a real Chromium browser pass.
- [x] Keep physical-device zoom, forced-colors, touch, and assistive-technology checks outside the library release gate. Automated responsive, keyboard, reduced-motion, and accessibility-structure checks remain in CI. No manual-device certification is claimed.
- [x] Add automated accessibility checks and document manual assistive-technology procedures. CI runs the focused automated suite. NVDA, VoiceOver, TalkBack, Safari/iOS/Android, zoom, forced-colors, and touch checks depend on external hardware/software and are not repository release gates.
- [x] Add automated Chromium, Firefox, and WebKit coverage for representative navigation/data interactions. Manual Safari/mobile and assistive-technology verification is consumer-side and excluded from repository release gates.
- [x] Add shared lifecycle cleanup and focus primitives with listener, observer, timer, animation-frame, abort, and focus regression tests. The command palette's shared global hotkey listener now uses the lifecycle scope. Broader component adoption remains in progress.
- [x] Add performance checks for startup, widget registration, bundle size, large data, and repeated mount/unmount. The build records raw, gzip, and Brotli artifact sizes. Measurements are synthetic regression checks, not field-performance claims.
- [x] Harden client-side TOTP configuration and input validation: strict Base32 decoding, bounded verification drift, allowed algorithms, and supported timestamp range.
- [x] Review browser-side authentication and rich-text boundaries. Passkey request parsing now validates challenge/credential encodings, RP ID host scope, timeout, transport, and authenticator selection. Document the complete required server-side challenge/origin/signature/session policy in `SECURITY-AUTHENTICATION.md`; server verification and penetration testing remain application-owned release gates.

**Exit gate:** all blocking accessibility, functional, and cross-browser defects are resolved or explicitly documented as unsupported.

## Phase 5: developer experience and distribution

- [x] Verify all 68 public element names appear in the TypeScript tag map, add workflow module declarations, and compile the strict type fixture. Detailed property/event signature parity remains a manual review item.
- [x] Document classic global, complete ES module, modular ES module, and CSS-only usage across README and migration guide.
- [x] Define stable package exports and modular type mappings. The package smoke test imports every generated component entry and the keyboard helper.
- [ ] Verify version-pinned v2 CDN URLs, integrity attributes, and propagation against a published release-candidate tag.
- [x] Keep the core runtime framework-free with no framework runtime dependencies. Framework adapters remain optional consumer integrations, not bundled features.
- [x] Provide plain HTML/JavaScript usage and working component examples in the README and showcase. Framework-specific examples remain intentionally optional.
- [x] Document SSR boundaries and safe browser-only initialization. The custom-element JavaScript runtime is browser-only; CSS can be loaded independently.
- [x] No development diagnostics are shipped in the runtime; no production cost or unsolicited diagnostic surface is introduced.
- [x] Document evergreen browser targets and automated engine coverage in README, bundle measurements and profiling methodology in `PERFORMANCE.md`, CSP notes in README, and authentication boundaries in `SECURITY-AUTHENTICATION.md`.
- [x] Verify generated distribution files, SRI hashes, package exports, and npm package contents from a clean install. The package smoke test checks the generated bytes and runs `npm pack --dry-run`.

## Phase 6: documentation and showcase

- [x] Mechanically check the component catalog against source registrations, public tag declarations, and the 68-element inventory in the repository consistency suite. Full property/event API parity remains part of the broader public API audit.
- [x] Provide a consistent source-linked page for each of the 68 registered elements: purpose, import, markup, properties, attributes, methods, events, slots, keyboard behavior, accessibility, themes, and examples. A consistency test verifies one page per registered tag and all required sections.
- [x] Add examples for composition and real application patterns. README and showcase include the composed sign-up flow, authentication field examples, filter/date-range workflows, navigation, data-table, tree, tour, and activity patterns. These examples avoid placeholder success and keep persistence/network behavior application-owned.
- [x] Retain the component-browser showcase as a searchable/filterable documentation surface rather than a separate product. Existing showcase consistency checks cover its catalog and entry points.
- [x] Keep the showcase visually consistent with Omorphia and implement responsive breakpoints at 760px/420px with a mobile sidebar overlay and Escape/backdrop dismissal. Automated navigation, responsive CSS, and viewport checks are present. Physical-device layout and touch checks are not repository release gates.
- [x] Add `MIGRATION-V2.md` and `RELEASE-NOTES-V2.md`, with release notes explicitly identifying this branch as RC preparation rather than a published stable release.
- [x] Remove stale component counts and module references and add consistency guards for names, versioned package metadata, documentation entry points, and package paths.

**Studio is explicitly out of scope.** The showcase remains documentation and a component reference.

## Phase 7: authentication and security

- [x] Keep authentication helpers separable through the optional, typed `omorphia/authentication` ESM subpath. The complete bundle remains backward-compatible.
- [x] Validate consumed OAuth state records before exposing PKCE data: state/provider shape, finite non-future creation time, bounded base64url verifier, and same-origin HTTPS redirect URI. Malformed, future-dated, and expired records are one-time consumed and rejected.
- [x] Keep live OAuth provider registration and consuming-backend verification outside the library scope. The browser library validates and consumes state/PKCE callback metadata; provider registration, code exchange, token verification, and session creation belong to the consuming application.
- [x] Keep WebAuthn challenge, RP ID, origin, attestation, signature, credential ownership, replay prevention, and user-verification policy on the consuming server. This repository deliberately stops at browser API option handling and serialized response transport.
- [x] Harden browser-side TOTP generation/verification input bounds. Server-side replay prevention, recovery-code atomic consumption, enrollment policy, and rate limiting remain application-server responsibilities.
- [x] Document secure session establishment, Secure/HttpOnly/SameSite cookie expectations, CSRF, session rotation, and server-side authorization in `SECURITY-AUTHENTICATION.md`.
- [x] Document the browser/server boundary and consuming application's responsibilities in `SECURITY-AUTHENTICATION.md`. These are adopter integration requirements, not unfinished library implementation tasks.
- [x] Test injected fetch implementations, AbortSignal forwarding, abort errors, network failures, and ensure malformed credentials never reach verification.
- [x] Do not persist application session credentials or client secrets in library-managed storage. OAuth redirect flow stores only short-lived state/PKCE verifier metadata in tab-scoped `sessionStorage`, consumes it once, and enforces an expiry.

## Phase 8: release preparation

- [x] Freeze the public v2 API at the `2.0.0-rc.1` contract. All 68 custom-element registrations are represented in the catalog, global TypeScript tag map, component pages, and inventory tests. The migration guide now identifies the frozen contract and the policy for any release-blocking RC changes.
- [x] Run clean-install build, full unit/integration suite, browser suite, visual regression, strict type checks, accessibility, performance, and Chromium/Firefox/WebKit checks. The final merge-readiness CI run [46934966784](https://github.com/aabhro/Omorphia/actions/runs/46934966784) passed all jobs on commit `fb5994506e8df6f330931c475ece0294298f660c`.
- [x] Review the source diff, public exports, type declarations, component catalog, migration notes, release workflow, and generated distribution. The tracked `dist/` tree is now built from the frozen `2.0.0-rc.1` source and committed on this branch. CI rebuilds it before package tests and rejects any tracked or untracked distribution drift.
- [x] Verify the classic global bundle, complete ESM bundle, modular component/core imports, CSS export paths, package metadata, generated SRI hashes, and npm pack contents with the clean-install package smoke test.
- [ ] Verify `v2.0.0-rc.1` jsDelivr URLs, propagation, and SRI after the RC branch runs. The workflow now compares the exact global CSS/JS, ESM bundle, workflow CSS/ESM module, and SRI manifest against the generated distribution, then recomputes every declared SHA-384 digest; this remains unexecuted until a release-candidate tag exists.
- [x] Verify the showcase and component documentation against the frozen source. The showcase integration suite and 72-page documentation inventory pass in CI. Recheck the built release artifact on the RC branch before publication.
- [ ] Build and publish a versioned `v2.0.0-rc.1` artifact/tag after the dedicated release-candidate workflow completes successfully.
- [x] Keep v1 CDN tags immutable and available. The existing `v1.5.0` tag was verified at commit `48c433aa21986ad4bb2264a6c452650095bcfe51` and has not been moved.
- [ ] Create the immutable final `v2.0.0` tag only after API freeze, final source/build review, and tagged distribution verification. Physical-device, assistive-technology, and consuming-backend checks are not library release gates.

## Selective breaking-change policy

Allowed when justified:
- Correcting demonstrably inconsistent or unsafe behavior.
- Consolidating internal implementation without changing the public contract.
- Introducing a clearer API alongside a deprecated legacy API.
- Changing tokens when a migration table and compatibility period are provided.

Avoid:
- Renaming or removing public elements without a deprecation path.
- Changing event names or payloads silently.
- Replacing the framework-free runtime with a framework.
- Making optional capabilities mandatory.
- Changing default theme or visual behavior without explicit migration notes.

Every breaking change needs: rationale, affected API list, before/after example, migration path, deprecation period where feasible, and tests.

## Delivery cadence

The previous six-month estimate is a planning envelope, not a deadline. Quality gates take priority over calendar targets.

| Workstream | Primary outcome |
| --- | --- |
| Foundation | Baseline, lifecycle, events, shared utilities, modular architecture |
| Components | New high-value elements and upgrades to existing elements |
| Design system | Semantic tokens, theme parity, sizing, motion |
| Reliability | Accessibility, browser coverage, regression and performance tests |
| Developer experience | Types, packaging, imports, examples |
| Documentation | Component reference, showcase, migration guide |
| Release | API freeze, release candidate, v2.0.0 |

## Definition of done

A v2 release is ready only when:

- Every documented custom element is registered and has a tested public API.
- Every public API is represented in TypeScript declarations.
- All required CI checks pass from a clean install.
- Browser, visual, and accessibility checks have recorded results.
- Dark, light, auto, and scoped theme behavior is consistent.
- Keyboard and reduced-motion behavior are verified.
- Framework-free classic and ES module usage work.
- Modular CSS and JS delivery are documented and tested.
- Generated files match source.
- Bundle sizes and performance are measured against the v1 baseline.
- Security boundaries are documented.
- Migration guidance covers every intentional breaking change.
- The showcase and documentation match the release candidate.
- No known release-blocking issue remains.

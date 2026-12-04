# Legacy component API, lifecycle, and theme audit

> Scope: the complete 68-element browser component inventory in the v2 development branch. This is the repeatable source/API audit and targeted behavior review. It does not claim manual WCAG certification or replace downstream application security testing.

## Audit result

The inventory is internally consistent at 68 registered elements. The v2 candidate also removed the former JSON viewer, fixed-row virtual list, password and passkey control wrappers, chart, and sparkline after usefulness review. The independent password-strength and WebAuthn helper APIs remain available. The repository check compares registrations against the component catalog and the global TypeScript `HTMLElementTagNameMap`; it also requires a type declaration entry for every source component module. The generated-package check imports the complete ESM package and each modular component entry, checks CSS subpath exports, recomputes SRI, and inspects the npm pack manifest.

The audit is designed to fail when a component is registered but missing from the catalog, type map, modular declaration path, or generated package. New component work cannot silently drift from the published surface.

## API and contract checks

- Custom-element names are unique and are listed once in the checked 68-element catalog.
- All public element names appear in `types/index.d.ts`.
- Every source component module has a matching `types/components/*.d.ts` entry and is importable through the package's component wildcard.
- Public modular CSS is built from the source modules; `workflow-components` has its own export.
- Form-facing controls preserve native names and values, expose disabled/required state where applicable, and provide native constraint validation through internal controls or unnamed validation proxies.
- The filter builder is a rule editor, not a query executor. The activity feed is a bounded in-memory view, not persistence. File upload remains local selection, not network transfer.

Type declarations guarantee the public tag map and module-resolution shape. They do not infer a complete strongly typed property/event interface for every existing component. Review any component-specific declaration before relying on undocumented members.

## Lifecycle review

Components that attach listeners to `document`, `window`, observers, or pointer streams require a disconnect cleanup path. The static audit checks these modules and the regressions exercise targeted cleanup:

- Rich text editor removes its document-level `selectionchange` listener and restores it on reconnection.
- Date/time picker pointer gestures roll back on cancellation and disconnect.
- Split panel resizing is pointer-specific, rolls back on cancellation/disconnect, and emits/persists only completed changes.
- Range slider pointer listeners are bound to the initiating pointer, removed on pointerup/cancel/disconnect, and restore the starting value on cancellation.
- Toast timer listeners are released by the manager's dismiss cleanup path.
- Tour disconnects its MutationObserver, skips unavailable targets, and restores focus when it ends.
- Command-palette registration cleanup is identity-safe when a replacement command reuses an identifier.

This is a source-level lifecycle check plus regression tests for the identified global resources. It is not a substitute for profiling every consumer-defined callback or every host-framework mount/unmount sequence.

## Theme review

The theme guard scans the CSS modules for fixed hex/RGB colors outside the token source and explicitly visual color-spectrum styles. The new workflow module uses Omorphia semantic variables for text, surface, control, border, validation, spacing, radius, and motion.

Two legacy inconsistencies were removed:
- Switch thumb uses `--ui-text` instead of a hard-coded white.
- Tour scrim uses `--ui-overlay-backdrop`; the extra glow ring was removed from the target highlight.

The color picker retains its color spectrum and user-selected swatches by design. Those values represent the control's data, not its application chrome.

## Targeted API and behavior corrections

| Area | Audit outcome |
| --- | --- |
| Date picker | Six explicit week rows, gridcell/native button semantics, locale fallback, fail-closed min/max bounds, disabled/required validity, and invalid form exclusion |
| Rich text | Safe tag allowlist, safe URL protocols, clipboard sanitization, selection save/restore, listener cleanup, and reconnect behavior |
| Data table | When `row-key` is supplied, row keys must be non-empty and unique; selection survives reorder/refresh. Without it, selection is positional. Column keys are unique, page size is bounded to 500, and at least one column stays visible |
| Tree view | Unique normalized IDs, cycle/depth guard, disabled move guard, one roving tab stop, APG Left/Right behavior, configurable visible-node budget with retained source data |
| Range slider | Pointer-specific drag ownership, global-listener cleanup, and rollback on cancel/disconnect |
| Tour | Missing/hidden target handling, forward/back step scanning, target-removal observation, viewport fallback, listener/observer cleanup, and focus restoration |
| Date-range picker | Ordered ISO date endpoints, bounds, required/disabled state, form exclusion while invalid |
| Select | Preserves pre-connection property values, restores its initial value on reset, enforces required selection through native validity, and obeys disabled-fieldset participation |
| File upload | Resets the native FileList, in-memory file list, hidden status, and validation error with the owning form. File transfer remains application-owned |
| Form reset | Text input, textarea, checkbox/radio/switch, range, select/multi-select, date/time/date-range, tag input, combobox, file upload, color picker, number input, OTP, rich text, duration, and rating restore initial values. Composite controls use the shared reset helper, defer until native reset, ignore cancelled resets where applicable, and remove/rebind listeners across connection lifecycle |
| Native form boundaries | Automated `FormData` coverage exercises named values across applicable controls, `formdata` event mutation in Chromium, disabled-fieldset exclusion, and the first-legend exception. Required composites participate in native constraint validation through unnamed proxies; submitted names and values remain unchanged |
| Async work | Search/combobox cancel superseded queries; username availability rejects stale same-value results; passkey and verification controls pass AbortSignal and abort on disconnect/disable/config changes; OAuth/backend helpers support caller signals where transport-based |
| Passkeys | Strict option decoding, RP ID host-bound check, transport and timeout validation, canonical `id`/`rawId` consistency, bounded binary serialization, and byte-safe credential payloads |

## Automated commands

```sh
npm ci
npm test
npm run test:types
npm run test:a11y
npm run test:performance
npm run test:visual
npm run test:cross-browser
```

The main test suite runs:
- inventory/catalog/type parity checks
- lifecycle and theme guard checks
- targeted complex-component regressions
- package self-reference, modular import, CSS resolution, SRI, and `npm pack --dry-run` checks

## Remaining review recommendations

- Keep per-component properties, attributes, methods, event names, slots, and keyboard behavior aligned with source. The 72 individual reference pages are guarded by an inventory-completeness test.
- Consumer applications should validate the library inside their own page compositions, host framework, target browser set, and assistive-technology configurations.
- Application-specific visual review in dark, light, auto, and scoped themes is recommended when adopting components.
- Profile tree expansion with representative production data when the component is used at scale.

Manual NVDA/VoiceOver/TalkBack, physical Safari/iOS/Android, touch-device, 200%/400% zoom, and forced-colors execution is outside this repository's release gate. No results for those external environments are claimed.

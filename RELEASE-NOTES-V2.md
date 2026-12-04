# Omorphia 2.0.0 release notes

> Status: frozen release-candidate notes for Omorphia 2.0.0-rc.1 preparation. This document describes the candidate source contract, not a published release.

## Highlights

- 68 registered custom elements with matching catalog and global TypeScript tag declarations.
- The sign-up form showcase composition was also removed because it duplicated the lower-level controls and implied a complete account flow. Four custom elements were removed after usefulness review: `ui-auth-password`, `ui-auth-passkey`, `ui-chart`, and `ui-sparkline`. Password-strength and passkey helper APIs remain available.
- Seven focused workflow additions: date-range picker, tag input, filter builder, syntax-highlighted code block, diff viewer, duration input, and activity feed. The virtual list and JSON viewer were removed after reviewing their practical value in the showcase.
- Expanded data and workflow controls, including a bounded data table, large-tree visible-node budget, responsive split panel, guided tour, and nested command palette.
- Optional authentication import at `omorphia/authentication`, alongside the complete package entry. The generic OTP input remains in the core component entry, avoiding a duplicate constructor in the optional auth module.
- Explicit classic global, full ESM, per-component ESM, core helper, CSS module, and authentication subpath exports.
- Browser-side OAuth/PKCE and WebAuthn input hardening, with backend security responsibilities documented separately.
- Theme token checks, component behavior tests, type fixtures, package import checks, SRI validation, accessibility checks, performance checks, visual regression, and Chromium/Firefox/WebKit CI.

## Reliability and accessibility changes

- Calendar grids expose explicit week rows and gridcell semantics. Invalid date bounds fail closed.
- Time-picker invalid drafts remain visible and do not enter form submission. Active dial gestures roll back on cancellation or disconnect.
- Tree views normalize IDs, reject invalid reparenting, cap rendered nodes, use one roving tab stop, and follow parent/child keyboard focus behavior.
- Data tables validate supplied row keys, bound page size, retain one visible column, and clear obsolete sort state.
- Rich-text input sanitizes assigned and pasted markup, checks link protocols, and cleans up selection listeners.
- File upload validates locally selected files and supports keyboard-triggered selection and drag/drop. It does not send files to a server.
- Split-panel resizing supports cancellation, reconnection, persistence, and an optional host-width collapse threshold.
- Command palettes support nested command groups, keyboard return to parent commands, and polite result announcements.
- Multi-select chip removal follows the parent disabled state.
- Filter builder properties can be assigned before connection.
- Workflow APIs preserve native DOM methods: tag data uses `removeTag()`, activity feed entries use `removeItem()`, and diff content uses `beforeText`/`afterText`. Elements retain native `remove()`, `before()`, and `after()` for DOM operations.

## Authentication boundaries

The optional auth entry exposes browser controls and transport helpers without adding an authentication server. Passkey and OAuth request parsing/serialization checks are hardened in the browser. The consuming server remains responsible for provider/token verification, WebAuthn challenge and signature validation, replay controls, account binding, rate limiting, and secure session creation.

The full checklist is in [SECURITY-AUTHENTICATION.md](SECURITY-AUTHENTICATION.md).

## Compatibility and migration

V2 keeps the framework-free custom-element runtime and current design system. Compatibility changes and supported imports are documented in [MIGRATION-V2.md](MIGRATION-V2.md). The public API remains in release-candidate review until the API freeze, final diff/generated-output review, showcase and component-reference review, and tagged CDN/SRI verification are complete. Physical-device, assistive-technology, and consuming-backend verification belongs to downstream applications.

## Release gates

This branch is not a stable v2 release. Do not use the version-pinned `v2.0.0-rc.1` CDN URL until the dedicated release workflow has created the tag and completed byte-for-byte CDN/SRI validation.

Remaining release preparation is tracked in [V2-ROADMAP.md](V2-ROADMAP.md). Repository automation checks accessibility structure, responsive layouts, reduced motion, and Chromium/Firefox/WebKit interactions. Downstream applications should separately validate their target assistive technologies, physical devices, and authentication backend.

# Omorphia 2.0 migration guide

> Status: development guide for the v2 branch. The published package remains 1.5.0. This document does not announce a v2 release.

## Compatibility direction

Omorphia 2.0 remains framework-free and uses native custom elements. The new navigation and data widgets are additive. They do not replace the existing ui-dropdown, ui-popover, ui-tabs, ui-sidebar, ui-data-table, or ui-date-picker APIs.

Stable v1 APIs are preserved where possible. Any intentional breaking change before the release must list its rationale, affected API, before/after example, and migration path. Final release notes will supersede this working guide.

## Navigation components

- ui-toolbar groups related actions and implements orientation-aware roving focus.
- ui-context-menu attaches to a target through the for selector. It opens on the contextmenu event, Context Menu key, or Shift+F10. Use openAt(x, y, origin) for programmatic invocation. It emits ui-open, ui-close, and cancellable ui-select.
- ui-menubar coordinates top-level menu triggers and arrow-key movement.
- ui-navigation-menu accepts an items property or JSON items attribute. Nested groups use disclosure buttons. Links are restricted to relative, HTTP, and HTTPS URLs.
- ui-shortcut displays platform-aware key names.

Keyboard helpers:

```js
import { bindShortcut, formatShortcut, parseShortcut } from 'omorphia/core/keyboard';

const unbind = bindShortcut(window, 'mod+shift+k', () => palette.open());
console.log(formatShortcut('mod+shift+k'));
console.log(parseShortcut('ctrl+shift+k'));
```

bindShortcut returns a cleanup function and accepts an AbortSignal. It ignores key repeat and IME composition by default. Editable controls are ignored unless allowInEditable is enabled.

## Data components

### Chart

ui-chart accepts data and series properties. Supported types are line, area, and bar. SVG output is accompanied by a visually hidden semantic table. Null and empty values are treated as missing, not as zero. Series colors cycle through the six semantic chart tokens.

```js
const chart = document.querySelector('ui-chart');
chart.series = [{ key: 'users', label: 'Users' }];
chart.data = [{ label: 'Mon', users: 12 }, { label: 'Tue', users: 18 }];
chart.type = 'area';
```

### Calendar

ui-calendar accepts an ISO local date string through value. Configure min, max, week-start, locale, and show-outside-days. The disabledDates property accepts an array of ISO local dates. Keyboard navigation covers day/week movement, week boundaries, month and year changes, and selection. Date values represent local calendar days, not UTC timestamps.

```js
const calendar = document.querySelector('ui-calendar');
calendar.value = '2026-12-10';
calendar.disabledDates = ['2026-12-12'];
calendar.changeMonth(1);
```

### Kanban

ui-kanban accepts columns with stable IDs and items arrays. Column IDs must be non-empty and unique. Card IDs must be non-empty and unique across the board. Use moveCard(cardId, columnId, index) for programmatic movement. Successful moves emit ui-move. Keyboard move controls are provided alongside drag and drop.

```js
const board = document.querySelector('ui-kanban');
board.data = [
  { id: 'todo', title: 'To do', items: [{ id: 'review', title: 'Review UI' }] },
  { id: 'done', title: 'Done', items: [] }
];
board.moveCard('review', 'done');
```

## Typed modular package paths

The v2 package defines these public JavaScript entry points:

- `omorphia`: the complete ES module API. The browser condition selects the classic global bundle.
- `omorphia/components/*`: one typed ES module per file in src/js/components. For example, `omorphia/components/button` or `omorphia/components/data-widgets`.
- `omorphia/core/keyboard`: the keyboard shortcut helpers.
- `omorphia/style`: the complete stylesheet.
- `omorphia/css/*`: individual CSS modules.

Import examples:

```js
import { UIButton } from 'omorphia/components/button';
import { UIChart, UICalendar, UIKanban } from 'omorphia/components/data-widgets';
import { bindShortcut } from 'omorphia/core/keyboard';
import 'omorphia/style';
import 'omorphia/css/nav-components';
```

Component entry points export their component classes. Shared runtime utilities remain internal unless they have an explicit public package path. The full package entry registers the complete component set.

The build writes dist/metrics.json with raw, gzip, and Brotli sizes for the full CSS, classic browser bundle, and complete ES module. These are generated artifact measurements, not field-performance scores.

CDN URLs remain version-pinned. Do not use an @v1.5.0 CDN URL expecting v2-only components.

## Reliability behavior refinements

- Split-panel pointer resizing tracks one pointer. Pointer cancellation and host disconnection roll back to the last committed size. Only a completed gesture is persisted and emits `ui-change`.
- Time-picker invalid drafts remain visible and are excluded from form submission. Pointer cancellation and host disconnection restore the time and validity state from before a dial drag.
- Tree nodes receive unique IDs when input data contains duplicates. Programmatic moves reject missing nodes, self/descendant moves, disabled sources, and disabled targets.
- Client-side TOTP helpers validate Base32 encoding, supported digest algorithms, digit/period ranges, timestamp bounds, and a capped verification drift window. The application server remains responsible for one-time challenge consumption, replay prevention, rate limiting, and atomic recovery-code use.

## TOTP API constraints and trust boundary

The browser-side TOTP helpers accept RFC 4648 Base32 secrets with valid optional padding. `createTotpSecret(bytes)` accepts 10–64 random bytes. `generateTotp()` and `verifyTotp()` support 6–8 digits, periods from 1 to 3600 seconds, and SHA-1, SHA-256, or SHA-512. The timestamp option is Unix time in milliseconds. Verification accepts a bounded drift window of 0–10 adjacent time steps.

These helpers generate or compare codes in the browser. They do not authenticate a user or prevent a code from being reused. The application server must verify the code, rate-limit attempts, prevent replay, and handle enrollment and recovery-code consumption. Do not treat a successful client-side comparison as an authenticated session.

For PKCE redirects, the browser validates and consumes the matching state record, rejects malformed or future-dated records, checks the verifier format, and requires a same-origin HTTPS callback URI. It still cannot validate provider token claims or establish an authenticated session. Verify code exchange, issuer, nonce, redirect registration, replay protection, and session creation on the application server.

## Browser runtime and server rendering

The JavaScript runtime is browser-only. It extends `HTMLElement`, registers custom elements during module evaluation, and uses browser document APIs. Do not import the full runtime in a server-rendering process. In SSR applications, keep the JavaScript import in a client-only entry or load it after the browser mounts. CSS can be included independently. Do not rely on server-rendered custom-element internals or assume Omorphia hydrates pre-rendered component DOM.

## Before adopting the v2 release

1. Use the final v2 release tag, not the development branch.
2. Run the complete test matrix against the exact release tag.
3. Review ACCESSIBILITY.md, THEME-TOKENS.md, and PERFORMANCE.md.
4. Keep application-owned authentication, authorization, uploads, persistence, and server validation in the application backend.
5. Review the final release notes for every intentional change from v1.

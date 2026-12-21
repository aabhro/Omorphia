# Test suite

Run `npm test` locally. It builds the distribution and runs the complete fast unit, integration, and repository-quality suite. CI runs the same checks after its single build so generated output is not rebuilt twice.

## Groups

| Directory | Coverage | Default CI |
| --- | --- | --- |
| `unit/` | Core utilities, component behavior, OAuth, and authentication | Yes |
| `integration/` | Showcase behavior and actual package exports/tarball contents | Yes |
| `quality/` | Legacy API compatibility, source/catalog consistency, and component documentation | Yes |
| `browser.mjs` | Real-browser interaction smoke checks | Yes |
| `browser/` | Accessibility, performance, visual regression, and cross-browser behavior | Accessibility only |
| `types/` | TypeScript consumer fixture | Yes |

## Optional specialist checks

These remain available when working on the relevant area, but are not run on every push:

- `npm run test:performance` — bundle-size and runtime regression guard.
- `npm run test:visual` — Playwright screenshots and responsive layout checks.
- `npm run test:cross-browser` — Chromium, Firefox, and WebKit behavior.
Accessibility checks remain part of default CI through `npm run test:a11y`.

Visual and cross-browser checks require Playwright and the corresponding browser engines. Type checks require TypeScript.

The root `browser.mjs` is the CI browser-interaction runner; `browser.html` is its fixture. Keep these entry points stable because the runner serves the fixture from the repository root.

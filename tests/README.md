# Test suite

Run the main suite with `npm test`. It builds the distribution once and then runs unit, integration, and repository-quality checks.

## Groups

| Directory | Coverage | Command |
| --- | --- | --- |
| `unit/` | Core utilities, component behavior, OAuth, and authentication | Included in `npm test` |
| `integration/` | Showcase behavior and actual package exports/tarball contents | Included in `npm test` |
| `quality/` | Legacy API guards, source/catalog consistency, and component docs | Included in `npm test` |
| `browser/` | Accessibility, performance, visual regression, and cross-browser behavior | `npm run test:a11y`, `test:performance`, `test:visual`, `test:cross-browser` |
| `types/` | TypeScript consumer fixture | `npm run test:types` |

The root `browser.mjs` is the CI browser-interaction runner; `browser.html` is its fixture. These stay at the test root because the runner and fixture are served from the repository root.

Do not add a second test for an assertion already covered by another group unless it exercises a distinct public behavior or environment. Keep test names descriptive and avoid date/version suffixes.

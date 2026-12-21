# Repository structure

This is the directory map and naming reference for Omorphia. Keep source, generated output, documentation, tests, and showcase assets in separate, predictable homes.

## Top level

| Path | Responsibility |
| --- | --- |
| `.github/workflows/` | CI, GitHub Pages, and release-candidate workflows |
| `assets/` | Project identity and static visual assets |
| `dist/` | Generated browser bundles, CSS, ESM modules, metrics, and integrity data; build output only |
| `docs/` | Component API references and cross-cutting guides |
| `scripts/` | Build-time and asset-generation scripts |
| `showcase/` | Source for the live component-browser experience |
| `src/` | Canonical library implementation |
| `tests/` | Automated checks grouped by test purpose |
| `types/` | Published TypeScript declarations |

Root files such as `README.md`, `guide.md`, `CONTRIBUTING.md`, `SECURITY.md`, `LICENSE`, `package.json`, `index.html`, and `favicon.svg` remain at the root as repository entry points, package metadata, or GitHub Pages assets.

## Source layout

```text
src/
├── css/                  # Source stylesheets, tokens, and component styles
└── js/
    ├── authentication/   # Auth controls, flows, inputs, methods, and security helpers
    ├── components/       # Registered UI components and component groups
    ├── core/             # Shared DOM, focus, keyboard, timing, and utility primitives
    ├── config.js         # Runtime configuration
    ├── icon-data.js      # Icon metadata
    ├── icons.js          # Icon registry and loading API
    └── index.js          # Main public entry point
```

Keep implementation in the closest existing domain. Put reusable cross-component primitives in `core/`; do not create a new top-level source folder for a single file. Keep CSS modules aligned with existing build inputs and public CSS entry points.

## Documentation layout

```text
docs/
├── README.md             # This directory map
├── components/           # One API page per registered custom element
└── guides/               # Cross-cutting engineering and usage guides
```

The root `guide.md` is the canonical agent/contributor entry point. `docs/components/README.md` indexes component API pages; each page uses the exact custom-element tag as its filename, such as `ui-button.md`.

## Test layout

```text
tests/
├── README.md
├── browser.mjs           # Browser interaction runner used by CI
├── browser.html          # Browser fixture
├── unit/                 # Fast component, utility, OAuth, and auth behavior tests
├── integration/          # Package-consumer and live-showcase integration tests
├── quality/              # API compatibility, repository consistency, and docs checks
├── browser/              # Accessibility, performance, visual, and cross-browser checks
└── types/
    └── fixture.ts        # TypeScript consumer fixture compiled by test:types
```

- `unit/` tests isolated runtime behavior and component contracts.
- `integration/` tests the built package as a consumer and the full showcase.
- `quality/` checks public API compatibility, source/catalog consistency, and documentation coverage.
- `browser/` contains checks that need browser tooling or evaluate browser-facing quality attributes.
- Keep `browser.mjs` and `browser.html` at the test root: the runner is a stable CI entry point and the fixture is served from the repository root.

The former `tests/types.mjs` duplicated the component inventory/type-symbol checks already performed by the consistency test and the compiler-backed `test:types` fixture. It is removed; the compiler fixture remains the source of truth for consumer typing.

## Naming conventions

- Directories: lowercase kebab-case; use established domain names such as `components`, `authentication`, and `core`.
- JavaScript and build/test scripts: lowercase kebab-case with `.js` for runtime modules and `.mjs` for Node scripts and tests.
- CSS source: lowercase kebab-case `.css`; generated CSS uses the existing `.min.css` suffix in `dist/`.
- Component API pages: exact registered tag name in lowercase, including the `ui-` prefix, followed by `.md`.
- Guides: concise lowercase kebab-case names ending in `.md`.
- Type declarations: mirror the matching source domain and module name, ending in `.d.ts`.
- Assets: lowercase kebab-case and a truthful extension matching the actual format. Preserve existing asset URLs until all consumers are updated.

## Safe organization rules

1. Do not move or rename files without searching and updating every consumer in the same change.
2. Preserve public package exports, CDN paths, showcase routes, and compatibility entry points.
3. Keep generated files in `dist/`; never edit them by hand.
4. Keep tests and fixtures in `tests/`, grouped by purpose rather than mixed with production modules.
5. Keep one canonical source for each API or instruction set; link to it instead of maintaining competing copies.
6. Add a directory only when it represents a meaningful boundary or groups related files.

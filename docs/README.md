# Repository structure

This document is the directory map and naming convention reference for Omorphia. Keep the layout predictable: source, generated output, documentation, tests, and public-site assets have distinct homes.

## Top level

| Path | Responsibility | Change policy |
| --- | --- | --- |
| `.github/workflows/` | CI, GitHub Pages, and release-candidate workflows | Keep workflow files named after the action they run. |
| `assets/` | Project identity and static visual assets | Use lowercase kebab-case names with descriptive extensions for new files. |
| `dist/` | Generated browser bundles, CSS, ESM modules, metrics, and integrity data | Build output only; never edit by hand. |
| `docs/` | User-facing documentation and API references | Group by documentation type; link between pages with relative paths. |
| `scripts/` | Build-time and asset-generation scripts | Use descriptive kebab-case names and the `.mjs` extension. |
| `showcase/` | Source for the live component-browser experience | Keep showcase implementation separate from library source. |
| `src/` | Canonical library implementation | All product code changes start here. |
| `tests/` | Automated checks, browser fixtures, and type fixtures | Name tests after the behavior or subsystem they cover. |
| `types/` | Published TypeScript declarations | Mirror the public module structure in `src/js/`. |

Root files such as `README.md`, `guide.md`, `CONTRIBUTING.md`, `SECURITY.md`, `LICENSE`, `package.json`, `index.html`, and `favicon.svg` stay at the root because they are repository entry points, package metadata, or GitHub Pages entry assets.

## Source layout

```text
src/
├── css/                  # Source stylesheets, tokens, and component styles
└── js/
    ├── authentication/   # Auth controls, flows, inputs, methods, and security helpers
    ├── components/       # Registered UI components and component groups
    ├── core/             # Shared DOM, focus, keyboard, timing, and utility primitives
    ├── config.js         # Runtime configuration
    ├── icon-data.js      # Generated/curated icon metadata
    ├── icons.js          # Icon registry and loading API
    └── index.js          # Main public entry point
```

Keep JavaScript implementation in the closest existing domain directory. Put reusable cross-component primitives in `core/`; do not create a new top-level source folder for a single file. Keep CSS modules aligned with the existing build inputs and public CSS entry points.

## Documentation layout

```text
docs/
├── README.md             # This directory map and documentation index
├── components/           # One API page per registered custom element
└── guides/               # Cross-cutting engineering and usage guides
    ├── README.md         # Guide index
    ├── accessibility.md
    ├── component-notes.md
    ├── design-rules.md
    ├── migration-v2.md
    ├── security-authentication.md
    └── theme-tokens.md
```

The root `guide.md` remains the canonical agent/contributor entry point. `docs/components/README.md` indexes component API pages; each page uses the exact custom-element tag as its filename, for example `ui-button.md`. Keep cross-cutting guidance in `docs/guides/`, not mixed into individual component pages.

## Naming conventions

- Directories: lowercase kebab-case; use established domain names such as `components`, `authentication`, and `core`.
- JavaScript and build/test scripts: lowercase kebab-case with `.js` for runtime modules and `.mjs` for Node scripts and tests.
- CSS source: lowercase kebab-case `.css`; generated CSS adds the existing `.min.css` suffix in `dist/`.
- Component API pages: exact registered tag name in lowercase, including the `ui-` prefix, followed by `.md`.
- Guides: concise lowercase kebab-case names ending in `.md`.
- Type declarations: mirror the matching source domain and module name, ending in `.d.ts`.
- Assets: lowercase kebab-case and a truthful file extension that matches the actual format. Preserve existing asset URLs until all consumers are updated.
- Tests: describe the behavior or subsystem under test; use the existing `.mjs` convention.

## Safe organization rules

1. Do not move or rename files just to make the tree look different. A path may be referenced by package exports, build scripts, workflows, CDN consumers, GitHub Pages, tests, or documentation.
2. Before a move, search all references and update every consumer in the same change. Preserve compatibility paths when they are public.
3. Keep generated files in `dist/`; do not duplicate generated output under `src/`.
4. Keep tests and fixtures in `tests/`, not beside production modules.
5. Keep one canonical source for each API or instruction set. Link to it instead of maintaining competing copies.
6. When adding a file, choose the narrowest existing directory that matches its responsibility. Create a new directory only when it groups multiple related files or represents a meaningful boundary.

This layout intentionally preserves the repository's existing package, build, and GitHub Pages paths while making ownership and naming explicit.

<div align="center">
  <img src="assets/omorphia-mark-preview.webp" width="64" height="64" alt="Omorphia mark">

  <h1>Omorphia</h1>
  <p><strong>A framework-free UI library built with native custom elements and plain CSS.</strong></p>
  <p>Load the stylesheet and browser bundle from a CDN, then use the elements directly in your HTML.</p>
  <p>
    <img src="https://img.shields.io/static/v1?label=version&message=2.0.0-rc.1&color=111111&style=flat-square" alt="Development version 2.0.0-rc.1">
    <img src="https://img.shields.io/badge/license-MIT-111111?style=flat-square" alt="MIT license">
    <a href="https://github.com/aabhro/Omorphia/actions/workflows/ci.yml"><img src="https://github.com/aabhro/Omorphia/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
  </p>
  <p><a href="https://aabhro.github.io/Omorphia/"><strong>Browse the component showcase</strong></a></p>
</div>

<h2 id="ai-agent-instructions">Working with this repository</h2>

Read [guide.md](guide.md) before planning or editing. It is the single reference for the project’s design rules, evidence requirements, contribution workflows, and verified component inventory. Keep agent guidance in that file rather than creating separate prompts or tool-specific instruction files.

<h2 id="overview">Overview</h2>

Omorphia provides browser-native components for forms, navigation, menus, dialogs, pickers, search, and data workflows. The library ships as a classic browser bundle and an ES module, with a complete stylesheet or focused CSS modules.

Components use browser APIs and native custom elements. The library does not require a frontend framework or runtime dependency. Shared theme tokens, bundled Lucide icons, keyboard behavior, and reduced-motion support are included.

## Quick start

The published stable release is **v1.5.0**. Pin the stylesheet and script to the same release tag so both files come from the same version.

### Classic browser bundle

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/aabhro/Omorphia@v1.5.0/dist/omorphia.min.css"
>

<script src="https://cdn.jsdelivr.net/gh/aabhro/Omorphia@v1.5.0/dist/omorphia.min.js"></script>

<ui-button variant="primary">Save changes</ui-button>
```

### ES module

Load the stylesheet separately and import the browser module:

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/aabhro/Omorphia@v1.5.0/dist/omorphia.min.css"
>

<script type="module">
  import * as Omorphia from 'https://cdn.jsdelivr.net/gh/aabhro/Omorphia@v1.5.0/dist/omorphia.esm.min.js';

  Omorphia.toast({
    title: 'Changes saved',
    description: 'Your workspace is up to date.',
    variant: 'success'
  });
</script>

<ui-button variant="primary">Save changes</ui-button>
```

The classic bundle exposes the `Omorphia` global. The ES module exports the same public API for browser imports.

## Version channels

**Stable release — `v1.5.0`.** Use this tag for production CDN URLs. Its API is the stable v1 contract.

**Development branch — `main`.** The default branch contains the unreleased `2.0.0-rc.1` development line. It adds components and typed module entry points that are not part of v1.5.0. To preview it, replace `@v1.5.0` with `@main` in the CDN URLs. Do not use the moving branch as a production version.

The component reference and migration guide in this repository describe the current development API. Check the version your project loads before using an element or export from those documents.

## Modular stylesheets

The complete stylesheet, `dist/omorphia.min.css`, is the simplest option. For a smaller install, load `core.min.css` first, then the modules your interface needs.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/aabhro/Omorphia@v1.5.0/dist/css/core.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/aabhro/Omorphia@v1.5.0/dist/css/button.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/aabhro/Omorphia@v1.5.0/dist/css/forms.min.css">
```

Available modules: <code>core</code>, <code>button</code>, <code>forms</code>, <code>nav</code>, <code>feedback</code>, <code>containers</code>, <code>advanced</code>, <code>advanced-components</code>, <code>authentication</code>, <code>overlays</code>, and <code>oauth</code>. These are the v1.5.0 module names; each file is available under `dist/css/`. The complete bundle and its integrity hashes are available in [dist/](dist/) and [dist/sri.json](dist/sri.json).

## Components and documentation

Use the [component showcase](https://aabhro.github.io/Omorphia/) to explore the library. The current development branch also includes a source-linked [component API reference](docs/components/README.md), with a page for each registered element.

The supporting guides cover:

- [Migration to v2](docs/guides/migration-v2.md), including the release-candidate API and compatibility notes.
- [Accessibility](docs/guides/accessibility.md), including automated coverage and component requirements.
- [Theme tokens](docs/guides/theme-tokens.md), including theme scopes and semantic CSS variables.
- [Authentication security](docs/guides/security-authentication.md), including the boundary between browser helpers and server verification.
- [Contributing](CONTRIBUTING.md) and the [security policy](SECURITY.md).

These development-branch documents do not change the API available from the stable v1.5.0 CDN tag.

## Theming

Dark is the default theme. Set `data-ui-theme` to `dark`, `light`, or `auto` on the document or a component subtree:

```html
<section data-ui-theme="light">
  <ui-button variant="primary">Continue</ui-button>
</section>
```

The JavaScript API can also switch the document theme:

```js
Omorphia.theme.set('light'); // dark, light, or auto
```

Components consume semantic `--ui-*` tokens. Override them on the smallest scope that needs a change; see the [theme token reference](docs/guides/theme-tokens.md) before introducing new values.

## Accessibility and security

Components provide labeled controls, keyboard interaction, focus management, and reduced-motion behavior. The automated accessibility checks cover selected component semantics and interactions; they are not a WCAG certification or a substitute for testing the consuming application with its target browsers and assistive technologies. See the [accessibility guide](docs/guides/accessibility.md).

Omorphia includes browser-side authentication helpers, but it does not provide an authentication server, issue sessions, or authorize requests. Your backend must verify OAuth and WebAuthn responses, validate one-time codes, enforce authorization, and establish application sessions. Browser-side validation is not a replacement for server verification. See the [authentication security guide](docs/guides/security-authentication.md).

## Development

```sh
git clone https://github.com/aabhro/Omorphia.git
cd Omorphia
npm ci
npm test
```

`npm test` runs the build first, then the Node-based test suites. To build the CDN files without running the tests, use `npm run build`.

The optional browser and tooling checks are also run in CI. Install their tools locally before running them:

```sh
npm install --no-save --package-lock=false playwright@1.56.1 typescript@5.9.3
npx playwright install chromium firefox webkit

node tests/browser.mjs
npm run test:types
npm run test:a11y
npm run test:performance
npm run test:visual
npm run test:cross-browser
```

Source files live in `src/js/` and `src/css/`. The build scripts generate `dist/`; do not edit generated bundles by hand. CI verifies the generated output and refreshes committed distribution files when needed.

CI exercises Chromium, Firefox, and WebKit. Automated browser results are compatibility checks for the tested interactions and environments, not a guarantee for every device or assistive technology.

## License

Omorphia is released under the [MIT License](LICENSE).

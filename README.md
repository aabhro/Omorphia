<div align="center">
  <img src="assets/Omorphia_Badge" width="260" alt="Omorphia">
  <p><strong>Native UI components. No framework. No runtime dependencies.</strong></p>
  <p>A lightweight, CDN-first component library built with Web Components and plain CSS.</p>
  <p align="center">
    <a href="https://github.com/aabhro/Omorphia/actions/workflows/ci.yml" title="View continuous integration"><img src="https://cdn.jsdelivr.net/gh/JMcrafter26/badges@main/src/assets/built-with/github-workflows/compact.svg" alt="CI status" height="28"></a>&nbsp;&nbsp;
    <a href="docs/components/README.md" title="Read the component documentation"><img src="https://cdn.jsdelivr.net/gh/JMcrafter26/badges@main/src/assets/documentation/read-the-docs/compact.svg" alt="Read Documentation" height="28"></a>&nbsp;&nbsp;
    <a href="https://aabhro.github.io/Omorphia/" title="Open the live Omorphia showcase"><img src="https://cdn.jsdelivr.net/gh/JMcrafter26/badges@main/src/assets/built-with/github-pages/compact.svg" alt="GitHub Pages" height="28"></a>
  </p>
</div>

---

<p align="center">
  <a href="#-features">Features</a> ·
  <a href="#-quick-start">Quick start</a> ·
  <a href="#-documentation">Documentation</a> ·
  <a href="#-theming">Theming</a> ·
  <a href="#-development">Development</a>
</p>

<h2 id="ai-agent-instructions">Working with this repository</h2>

Read [guide.md](guide.md) before planning or editing. It is the project reference for design rules, evidence requirements, contribution workflows, and the verified component inventory.

<h2 id="overview">Overview</h2>

Omorphia is a framework-free UI library for building polished interfaces with native browser technologies. It combines reusable Web Components, modular stylesheets, and theme-aware design tokens.

## ✨ Features

- **Framework-free:** use native custom elements in plain HTML, without a framework runtime.
- **CDN-first:** load the complete library or individual CSS modules directly from jsDelivr.
- **Composable:** classic browser bundle, ES module, and focused module entry points.
- **Theme-aware:** semantic design tokens with dark, light, and automatic theme modes.
- **Accessible foundations:** keyboard interaction, focus management, labeled controls, and reduced-motion support.
- **Broad component set:** forms, navigation, menus, dialogs, pickers, feedback, search, and data widgets.

## 🚀 Quick start

The latest stable release is **v1.5.0**. Pin both assets to the same version:

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/aabhro/Omorphia@v1.5.0/dist/omorphia.min.css"
  integrity="sha384-+Qb3veFKa+3A4kFXGrh6qqLlZqHpPJAWFkvFl93PF4GRoXNhwCl0TffcGsDHJjOt"
  crossorigin="anonymous"
>
<script src="https://cdn.jsdelivr.net/gh/aabhro/Omorphia@v1.5.0/dist/omorphia.min.js"
  integrity="sha384-dlC50X6DPY0jGV+VreVWzEAzrz2dxJQ7LiOQGiaC9j85CBkuak6ylO/g7t3kjWK7"
  crossorigin="anonymous"></script>

<ui-button variant="primary">Save changes</ui-button>
```

The classic bundle registers the custom elements and exposes the `Omorphia` global.

### Content Security Policy

Allow the CDN origin in `script-src` and `style-src`, and permit icon loading plus any configured OAuth exchange backend in `connect-src`. Omorphia's confirmation footer uses a stylesheet class rather than an inline `style` attribute.

For example, adapt the backend origin to your deployment:

```http
Content-Security-Policy: default-src 'self'; script-src 'self' https://cdn.jsdelivr.net https://accounts.google.com; style-src 'self' https://cdn.jsdelivr.net; img-src 'self' data: https://cdn.simpleicons.org; connect-src 'self' https://cdn.jsdelivr.net https://auth.example.com
```

Keep the `connect-src` allow-list as narrow as possible. The icon loader fetches SVG files from `https://cdn.jsdelivr.net`; OAuth exchanges use a same-origin endpoint by default or the explicitly configured exchange origin.

### ES module

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/aabhro/Omorphia@v1.5.0/dist/omorphia.min.css"
  integrity="sha384-+Qb3veFKa+3A4kFXGrh6qqLlZqHpPJAWFkvFl93PF4GRoXNhwCl0TffcGsDHJjOt"
  crossorigin="anonymous"
>
<link rel="modulepreload"
  href="https://cdn.jsdelivr.net/gh/aabhro/Omorphia@v1.5.0/dist/omorphia.esm.min.js"
  integrity="sha384-OAJXvgCSg7H4ckJmOlLTS8vu9lE8vJw4ROo+wERXNq4MRj5RRQcGsN463CyfClx9"
  crossorigin="anonymous"
>

<script type="module">
  import * as Omorphia from 'https://cdn.jsdelivr.net/gh/aabhro/Omorphia@v1.5.0/dist/omorphia.esm.min.js';

  Omorphia.toast({
    title: 'Changes saved',
    description: 'Your workspace is up to date.',
    variant: 'success'
  });
</script>
```

## 📦 Version channels

| Channel | Version | Use |
| --- | --- | --- |
| **Stable** | `v1.5.0` | Recommended for production CDN usage |
| **Development** | `main` · `2.0.0-rc.1` | Preview the unreleased v2 component and module APIs |

The default branch contains the v2 release-candidate line. Any `@main` CDN URL is **development-only** and must not be used in production. To preview it, replace `@v1.5.0` with `@main`; because `main` moves, pin a commit for a reproducible preview. The current component reference and migration guide describe the development API; check your loaded version before using those APIs.

## 🎨 Modular stylesheets

For the simplest setup, use the SRI-protected full stylesheet shown above. To load selected styles, include `core.min.css` first, followed by the modules you need. Every generated module stylesheet has its own `sha384` value in [dist/sri.json](dist/sri.json); use that matching value as the `integrity` attribute and set `crossorigin="anonymous"` on each CDN link. Do not reuse the full-bundle hash for a module file.

Available modules: <code>core</code>, <code>button</code>, <code>forms</code>, <code>nav</code>, <code>feedback</code>, <code>containers</code>, <code>advanced</code>, <code>advanced-components</code>, <code>authentication</code>, <code>overlays</code>, and <code>oauth</code>. These are the v1.5.0 module names; each file is available under `dist/css/`. See [dist/](dist/) and [dist/sri.json](dist/sri.json) for published files and integrity hashes.

## Event contracts

Text and authentication controls use `ui-input` for live value changes and `ui-change` when a value is committed (for example, on blur). Event detail values are component-specific and are documented in the component reference.

Most public component events bubble and are composed across the component boundary. Cancelable events are identified in their API documentation. Security-sensitive authentication events are deliberately scoped: OAuth code/success and OTP verification events do not bubble or expose authorization codes, PKCE verifiers, OTP values, or backend session payloads.

## 📚 Documentation

| Resource | What it covers |
| --- | --- |
| [Live showcase](https://aabhro.github.io/Omorphia/) | Interactive component demos |
| [Component API reference](docs/components/README.md) | Registered elements and source-linked API details |
| [Project guide](guide.md) | Design rules, component inventory, and contribution workflow |
| [Migration to v2](docs/guides/migration-v2.md) | Release-candidate APIs and compatibility notes |
| [Accessibility](docs/guides/accessibility.md) | Accessibility behavior and testing |
| [Theme tokens](docs/guides/theme-tokens.md) | Theme scopes and semantic CSS variables |
| [Authentication security](docs/guides/security-authentication.md) | Browser helpers and server-side verification |
| [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) | Project policies |

## 🎨 Theming

Dark is the default theme. Set `data-ui-theme` to `dark`, `light`, or `auto` on the document or any component subtree:

```html
<section data-ui-theme="light">
  <ui-button variant="primary">Continue</ui-button>
</section>
```

You can also switch the document theme through the JavaScript API:

```js
Omorphia.theme.set('light'); // dark, light, or auto
```

Components use semantic `--ui-*` tokens. Override them at the smallest scope that needs customization; see the [theme token guide](docs/guides/theme-tokens.md).

## ♿ Accessibility & security

Omorphia includes keyboard interaction, focus management, labeled controls, and reduced-motion behavior. Automated checks cover selected component semantics and interactions; they are not a WCAG certification. Test your application with its target browsers and assistive technologies. Read the [accessibility guide](docs/guides/accessibility.md).

Authentication helpers run in the browser; Omorphia does not provide an authentication server, issue sessions, or authorize requests. Your backend must verify OAuth and WebAuthn responses, validate one-time codes, enforce authorization, and establish application sessions. See the [authentication security guide](docs/guides/security-authentication.md).

## 🛠 Development

```sh
git clone https://github.com/aabhro/Omorphia.git
cd Omorphia
npm ci
npm test
```

`npm test` builds the distribution files and runs the Node-based test suites. Run `npm run build` to build without running tests.

Optional browser and tooling checks:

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

Source files are in `src/js/` and `src/css/`. Build scripts generate `dist/`; do not edit generated bundles by hand. CI checks the build and tests browser behavior in Chromium, Firefox, and WebKit.

## 📄 License

Released under the [MIT License](LICENSE).

---

<p align="center">
  <sub>Built with native web technologies · <a href="#omorphia">Back to top ↑</a></sub>
</p>

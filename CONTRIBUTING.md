# Contributing to Omorphia

Thanks for taking the time to improve Omorphia.

## Before you start

For significant behavior or API changes, open an issue first so the scope and compatibility impact can be discussed. Keep pull requests focused. Avoid unrelated refactors and generated files that the build can produce.

## Local development

```sh
git clone https://github.com/aabhro/Omorphia.git
cd Omorphia
npm ci
npm test
```

The build reads source from `src/` and regenerates the committed distribution in `dist/`. Do not edit generated bundles by hand.

## Component changes

When changing a public component, update the implementation, relevant styles, TypeScript declarations, tests, showcase example, and component reference. Update [the verified component inventory in `guide.MD`](guide.MD#component-inventory) when the public inventory or API changes.

Preserve Omorphia's framework-free browser architecture, CDN delivery, keyboard behavior, reduced-motion support, and dark/light theme contract. Document compatibility changes in the [migration guide](docs/guides/migration-v2.md).

## Verification

Run `npm test` before opening a pull request. For changes that affect browser behavior, also run the relevant available checks:

```sh
npm run test:types
npm run test:a11y
npm run test:performance
npm run test:visual
npm run test:cross-browser
```

Playwright and TypeScript are CI tooling. Follow the setup described in the README when running those checks locally.

## AI-assisted contributions

If you use an AI coding agent, point it at [`guide.MD`](guide.MD) first. Review its output yourself: check it against the design rules in that guide, confirm every custom element and API against its [component inventory](guide.MD#component-inventory) and the source, and run the verification commands above rather than trusting a report that they passed.

## Pull requests

Describe the problem, the approach, and any compatibility impact. Include the tests you ran and link relevant issues. Update docs when the change affects public behavior.

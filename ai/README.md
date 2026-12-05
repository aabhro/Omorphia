# AI and coding-agent references

Start with the root [AGENTS.md](../AGENTS.md). It is the shared entry point: evidence and anti-hallucination rules, reading order, component-first gate, task workflows, verification, and a verified repository map.

## Using these files without the repository

You do not need a checkout, an account, or a token. Every file here is public and login-free:

- Read them through the routes in [`AGENTS.md`](../AGENTS.md) section 0.3 (raw GitHub, jsDelivr, the project site, or a clone). All routes serve the same git tree.
- [`llms.txt`](../llms.txt) is a plain index of the URLs worth fetching, for agents that can only open web pages.
- Pin one git ref (tag or commit) and verify facts against that ref. The published `v1.5.0` tag has fewer elements than `main`; see `AGENTS.md` section 0.2.
- The [agent prompt](agent-prompt.md) is self-contained, so you can paste it into an agent that cannot fetch anything. Its `capability_tiers` section tells that agent what it may claim.

## What is in this folder

- [Agent prompt](agent-prompt.md) is the full reusable workflow prompt (valid JSON block plus lifecycle notes).
- [Component catalog](component-catalog.md) is the verified inventory of registered elements and their public APIs. For a single element's API, use the source-linked pages in [`../docs/components/`](../docs/components/README.md).

## Which file does which tool read

| File | Read by |
|---|---|
| [`AGENTS.md`](../AGENTS.md) | Tools that support the AGENTS.md convention |
| [`CLAUDE.md`](../CLAUDE.md) | Claude Code (imports AGENTS.md, the agent prompt, and the catalog) |
| [`.github/copilot-instructions.md`](../.github/copilot-instructions.md) | GitHub Copilot |
| [`.cursor/rules/omorphia.mdc`](../.cursor/rules/omorphia.mdc) | Cursor |

The tool-specific files are short entry points. Put rules in `AGENTS.md` first and restate only the essentials elsewhere.

## Keeping these files accurate

- Paths, element names, counts, and script names must match the repository. Verify them against source and `package.json` rather than copying them from another document.
- Tests read these files. `tests/consistency.mjs` checks that `AGENTS.md` contains the phrase `68 registered custom elements`, and `tests/smoke.mjs` checks that every entry point links `ai/component-catalog.md`. Run `npm test` after editing any of them.
- Every location these files name must be reachable without an account. Check that a new public route returns the file before documenting it.
- When the public element inventory changes, update the catalog, `docs/components/`, `types/`, and the hard-coded counts in the tests together. [`CONTRIBUTING.md`](../CONTRIBUTING.md) lists the full set.

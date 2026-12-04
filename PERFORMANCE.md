# Performance and bundle measurements

The production build writes dist/metrics.json. It records raw bytes plus gzip and Brotli sizes for the full CSS bundle, classic JavaScript bundle, and ES module bundle.

These values are reproducible artifact-size measurements, not field-performance scores.

## Runtime checks

npm run test:performance exercises production bundle startup in a browser-like DOM, chart rendering with a large data set and bounded SVG point count, calendar rendering, Kanban rendering/movement, and metrics schema/compression consistency.

Thresholds are intentionally broad to catch accidental algorithmic regressions without treating shared CI timing as a stable benchmark.

## Interpreting results

Compare metrics from the same Node version, operating system, esbuild version, and lockfile. Use browser performance tooling for startup, interaction latency, layout, and memory profiling. Passing synthetic checks does not establish performance for a consuming application.


## Large collection behavior

- `ui-virtual-list` renders only the viewport plus its configured overscan. The component regression suite mounts 50,000 fixed-height rows and verifies the DOM remains bounded while programmatically scrolling to a distant item.
- `ui-data-table` clamps its rendered page size to 500. Use application-side pagination or server queries for larger datasets rather than treating that cap as a data-access policy.
- `ui-tree-view` caps normalization depth at 100 and defaults to 5,000 visible expanded nodes. Its `max-visible-nodes` attribute can be raised to 100,000, but real-world memory and interaction performance should be measured before increasing it.
- `ui-json-viewer` caps traversal depth, visible child entries, and total rendered nodes (`max-nodes`, default 2,500, hard maximum 20,000). `ui-diff-viewer` limits line count and dynamic-programming work so exceptionally large comparisons fail with a visible limit state rather than a long main-thread block.

These are deterministic safety bounds, not promises of a particular frame rate. Validate with representative data and target devices.

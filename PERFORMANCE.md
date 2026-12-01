# Performance and bundle measurements

The production build writes dist/metrics.json. It records raw bytes plus gzip and Brotli sizes for the full CSS bundle, classic JavaScript bundle, and ES module bundle.

These values are reproducible artifact-size measurements, not field-performance scores.

## Runtime checks

npm run test:performance exercises production bundle startup in a browser-like DOM, chart rendering with a large data set and bounded SVG point count, calendar rendering, Kanban rendering/movement, and metrics schema/compression consistency.

Thresholds are intentionally broad to catch accidental algorithmic regressions without treating shared CI timing as a stable benchmark.

## Interpreting results

Compare metrics from the same Node version, operating system, esbuild version, and lockfile. Use browser performance tooling for startup, interaction latency, layout, and memory profiling. Passing synthetic checks does not establish performance for a consuming application.

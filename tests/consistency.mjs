import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const read = (path) => readFileSync(path, 'utf8');

function sourceFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? sourceFiles(path) : path.endsWith('.js') ? [path] : [];
  });
}

const source = sourceFiles('src/js').map(read).join('\n');
const registered = new Set(
  [...source.matchAll(/define\(\s*['"]((?:ui-)[a-z-]+)['"]/g)].map((match) => match[1])
);

const catalog = read('guide.md');
const sectionStart = catalog.indexOf('## Component inventory');
const sectionEnd = catalog.indexOf('### Buttons and icons', sectionStart);
assert.ok(sectionStart >= 0 && sectionEnd > sectionStart, 'component inventory section exists');

const inventory = catalog.slice(sectionStart, sectionEnd);
const documented = new Set(
  [...inventory.matchAll(/&lt;(ui-[a-z-]+)&gt;/g)].map((match) => match[1])
);

assert.equal(documented.size, 68, 'catalog declares the expected number of custom elements');
assert.deepEqual(
  [...documented].filter((name) => !registered.has(name)).sort(),
  [],
  'every catalogued element is registered by source'
);
assert.deepEqual(
  [...registered].filter((name) => !documented.has(name)).sort(),
  [],
  'every registered element is documented in the catalog'
);

const declarations = read('types/index.d.ts');
for (const name of documented) {
  assert.ok(declarations.includes(`'${name}':`), `TypeScript tag map includes ${name}`);
}

const packageJson = JSON.parse(read('package.json'));
const readme = read('README.md');
assert.ok(readme.includes('**Development**') && readme.includes(packageJson.version), 'README version channels match package.json');
assert.match(readme, /Available modules:[^\n]*<code>authentication<\/code>/, 'README lists the generated authentication stylesheet module');

const agents = read('guide.md');
assert.ok(agents.includes('68 registered custom elements'), 'agent instructions match the component inventory');
assert.ok(!agents.includes('47 registered custom elements'), 'stale component count is removed');
assert.ok(!existsSync('LEGACY-API-AUDIT.md'), 'temporary legacy audit document is not retained in the repository root');
const migration = read('docs/guides/migration-v2.md');
assert.ok(migration.includes('seven focused workflow elements'), 'migration guide matches the retained workflow component count');
assert.doesNotMatch(migration, /nine standalone elements|ui-virtual-list|ui-json-viewer/, 'migration guide contains no retired workflow components');
assert.ok(!existsSync('V2-ARCHITECTURE.md'), 'temporary architecture planning is not retained in the repository root');
const accessibility = read('docs/guides/accessibility.md');
assert.doesNotMatch(accessibility, /virtual-list|50,000-item virtual/i, 'accessibility guide contains no retired component tests');
assert.ok(existsSync('tests/performance.mjs'), 'automated performance tests remain in the test suite');
assert.equal(packageJson.scripts['test:performance'], 'node tests/performance.mjs', 'performance checks remain runnable');
assert.doesNotMatch(source, /define\(\s*['"]ui-(?:json-viewer|virtual-list)['"]/, 'retired components are not registered');
assert.doesNotMatch(read('src/js/index.js'), /UIJsonViewer|UIVirtualList/, 'retired components are not exported');
assert.doesNotMatch(read('src/css/workflow-components.css'), /ui-json-viewer|ui-virtual-list/, 'retired component styles are removed');
for (const retired of ['ui-auth-password', 'ui-auth-passkey', 'ui-chart', 'ui-sparkline']) {
  assert.ok(!registered.has(retired), retired + ' is no longer registered');
  assert.ok(!documented.has(retired), retired + ' is removed from the component catalog');
  assert.ok(!declarations.includes(retired), retired + ' is removed from the public tag map');
}
for (const retiredClass of ['UIAuthPassword', 'UIAuthPasskey', 'UIChart', 'UISparkline']) {
  assert.ok(!declarations.includes(retiredClass), retiredClass + ' is removed from public TypeScript declarations');
}
assert.doesNotMatch(read('showcase/component-browser.js'), /ui-auth-password|ui-auth-passkey|ui-chart|ui-sparkline|Sign-up form/, 'retired controls and the sign-up example are removed from the showcase');
assert.doesNotMatch(read('src/js/authentication/index.js'), /UIAuthPassword|UIAuthPasskey/, 'authentication subpath does not re-export removed controls');
assert.doesNotMatch(read('src/js/authentication/controls.js'), /define\(\s*['"]ui-auth-(?:password|passkey)['"]/, 'authentication controls do not register removed wrappers');
assert.equal(existsSync('src/js/authentication/inputs/password-input.js'), false, 'legacy password component entry is removed');

const themeTokens = read('src/css/tokens.css');
const lightShadowTokens = [
  '--ui-shadow-sm:0 1px 2px rgb(38 38 38 / .06),0 1px 1px rgb(38 38 38 / .035);',
  '--ui-shadow-md:0 2px 5px rgb(38 38 38 / .06),0 10px 24px rgb(38 38 38 / .075);',
  '--ui-shadow-lg:0 4px 10px rgb(38 38 38 / .055),0 18px 42px rgb(38 38 38 / .09);'
];
for (const token of lightShadowTokens) {
  assert.equal(themeTokens.split(token).length - 1, 2, 'explicit light and auto-light themes share the soft neutral shadow token: ' + token);
}
const workflowCSS = read('src/css/workflow-components.css');
assert.match(workflowCSS, /ui-date-range__fields[^}]*grid-template-columns:minmax\(0,1fr\)/, 'date range endpoints use shrink-safe grid tracks');
assert.match(workflowCSS, /ui-code-block__token--keyword/, 'code block syntax token styles are bundled');
const dateCSS = read('src/css/advanced.css');
assert.match(dateCSS, /\.ui-date-trigger\{min-width:0\}/, 'date triggers can shrink within narrow containers');
assert.match(dateCSS, /ui-date-picker>ui-popover\{display:block;width:100%\}/, 'date picker popover fills its responsive host');
assert.match(dateCSS, /ui-select>ui-popover,ui-date-picker>ui-popover\{display:block;width:100%\}/, 'custom select and date picker popovers fill their hosts');
assert.match(dateCSS, /\.ui-date-calendar\{/);
assert.match(dateCSS, /\.ui-time-panel\{/);
assert.match(dateCSS, /\.ui-date-calendar\{box-sizing:border-box;width:320px;max-width:calc\(100vw - 16px\);padding:14px/, 'date calendar uses a stable fixed width with a viewport-safe maximum');
assert.match(dateCSS, /\.ui-time-panel\{box-sizing:border-box;width:260px;max-width:calc\(100vw - 16px\);padding:14px/, 'time panel retains its own stable width and viewport-safe maximum');
assert.doesNotMatch(dateCSS, /\.ui-popover-panel:has\(> \.ui-date-calendar\)/, 'date picker relies on shared floating placement rather than nested panel sizing');
assert.match(dateCSS, /\.ui-calendar-weekdays\{display:grid;grid-template-columns:repeat\(7,minmax\(0,1fr\)\);gap:5px\}/, 'calendar weekday columns have comfortable separation');
assert.match(dateCSS, /\.ui-calendar-week\{display:grid;grid-template-columns:repeat\(7,minmax\(0,1fr\)\);gap:5px\}/, 'calendar date columns have comfortable separation');
assert.match(dateCSS, /\.ui-calendar-days\{display:flex;flex-direction:column;gap:5px\}/, 'calendar weeks have comfortable vertical separation');
assert.match(dateCSS, /\.ui-calendar-day\{[^}]*min-height:36px/, 'calendar date targets retain a comfortable minimum size');
const kanbanCSS = read('src/css/data-components.css');
assert.match(kanbanCSS, /\.ui-kanban__column\{[^}]*background:transparent/, 'Kanban columns have transparent surfaces');
assert.match(kanbanCSS, /\.ui-kanban__card\{[^}]*background:transparent/, 'Kanban cards have transparent surfaces');
const ringCSS = read('src/css/advanced-components.css');
assert.match(ringCSS, /\.ui-progress-ring__value\{[^}]*max-width:calc\(var\(--ui-progress-size/, 'progress text is constrained to the ring interior');
assert.match(ringCSS, /\.ui-progress-ring__value\{[^}]*white-space:nowrap/, 'progress text cannot wrap into the ring track');
const codeSource = read('src/js/components/workflow-components.js');
assert.match(codeSource, /function highlightCode\(/, 'code block includes the built-in highlighter');
assert.match(codeSource, /escapeCodeHTML\(value\)/, 'syntax tokens are escaped before rendering');


assert.ok(read('src/js/core/index.js').includes("from './dom.js'"), 'shared utilities use the core directory entry point');
assert.ok(!existsSync('src/js/core.js'), 'the ambiguous root core barrel is removed');
assert.ok(existsSync('src/css/authentication.css'), 'authentication styles live with the CSS source');
assert.ok(!existsSync('src/js/authentication/styles/authentication.css'), 'the JavaScript tree contains no stylesheet');
assert.ok(existsSync('showcase/component-browser.js') && existsSync('showcase/component-browser.css'), 'component browser assets use explicit names');

assert.doesNotMatch(source, /from ['"](?:\.\.\/|\.\/)core\.js['"]/, 'source modules use the core directory entry point');
assert.ok(!existsSync('showcase/browser.js') && !existsSync('showcase/browser.css'), 'old component-browser filenames are removed');
const showcasePage = read('index.html');
assert.ok(showcasePage.includes('showcase/component-browser.js') && showcasePage.includes('showcase/component-browser.css'), 'the showcase loads the renamed browser assets');
assert.ok(!showcasePage.includes('showcase/browser.'), 'the showcase has no references to the old browser filenames');
assert.ok(existsSync('showcase/component-browser.js') && existsSync('showcase/component-browser.css'), 'the active component browser assets exist');
for (const retired of ['showcase/showcase.js', 'showcase/showcase.css', 'showcase/main-reference-3d.js']) {
  assert.equal(existsSync(retired), false, retired + ' is retired and no longer part of the active component browser');
}
assert.doesNotMatch(showcasePage, /showcase\/(?:showcase\.(?:js|css)|main-reference-3d\.js)/, 'the live showcase has no legacy asset references');
const smokeTests = read('tests/smoke.mjs');
assert.ok(smokeTests.includes('showcase/component-browser.css'), 'smoke tests use the renamed browser stylesheet');
assert.ok(!smokeTests.includes('showcase/browser.'), 'smoke tests have no stale browser paths');

const dateTimePickerSource = read('src/js/components/date-time-picker.js');
assert.equal((dateTimePickerSource.match(/get required\(\)/g) || []).length, 2, 'date and time pickers each declare one required getter');
assert.equal((dateTimePickerSource.match(/set required\(value\)/g) || []).length, 2, 'date and time pickers each declare one required setter');

const buildScript = read('scripts/build.mjs');
for (const match of buildScript.matchAll(/['"](src\/js\/[^'"]+\.js)['"]/g)) {
  assert.ok(existsSync(match[1]), 'build script entry exists: ' + match[1]);
}
assert.ok(buildScript.includes("sourceModules('src/js/components')"), 'component entry points are discovered recursively');
assert.ok(buildScript.includes("sourceModules('src/js/core')"), 'shared core modules are emitted as modular imports');
assert.ok(buildScript.includes("'nav-components'") && buildScript.includes("'data-components'") && buildScript.includes("'workflow-components'"), 'navigation and data CSS modules are part of the build');
assert.ok(buildScript.includes("sourceModules('src/js/authentication')"), 'authentication entry points are discovered recursively');
assert.ok(buildScript.includes("src/css/authentication.css"), 'the build reads authentication styles from the CSS source tree');

assert.ok(packageJson.exports['./components/navigation'] && packageJson.exports['./components/data-widgets'] && packageJson.exports['./core/keyboard'], 'package exports expose explicit typed module entry points');
assert.deepEqual(packageJson.exports['./authentication'], {
  types: './types/authentication.d.ts',
  import: './dist/esm/authentication/index.js'
}, 'authentication has an optional typed module entry');
assert.ok(packageJson.exports['./components/*']?.types === './types/components/*.d.ts', 'component wildcard imports resolve matching declaration files');
assert.ok(packageJson.exports['./components/*']?.import === './dist/esm/components/*.js', 'component wildcard imports resolve the matching ESM module');
assert.ok(!packageJson.exports['./core/*'], 'unsupported internal core modules are not exposed through a wildcard');
assert.ok(existsSync('types/core/keyboard.d.ts') && existsSync('types/components/navigation.d.ts') && existsSync('types/components/data-widgets.d.ts') && existsSync('types/components/workflow-components.d.ts'), 'modular type declarations exist');
for (const entry of readdirSync('src/js/components').filter((name) => name.endsWith('.js'))) {
  assert.ok(existsSync('types/components/' + entry.replace(/\.js$/, '.d.ts')), 'typed component entry exists for ' + entry);
}
assert.ok(packageJson.exports['./components/navigation'] && packageJson.exports['./components/data-widgets'] && packageJson.exports['./core/keyboard'], 'public modular entry points have explicit type-aware exports');
assert.ok(existsSync('types/core/keyboard.d.ts') && existsSync('types/components/navigation.d.ts') && existsSync('types/components/data-widgets.d.ts') && existsSync('types/components/workflow-components.d.ts'), 'modular type declarations exist');
assert.ok(packageJson.exports['./css/*'] && packageJson.exports['./style'], 'package exports expose modular and full CSS entry points');
assert.equal(packageJson.exports['./css/*'].types, './types/css.d.ts', 'CSS imports have a declaration file');
assert.ok(existsSync('types/css.d.ts'), 'CSS declaration file exists');
for (const script of ['test:a11y','test:performance','test:cross-browser']) assert.ok(packageJson.scripts[script], script + ' is declared');
const build = read('scripts/build.mjs');
assert.ok(build.includes('brotliCompressSync') && build.includes('gzipSync'), 'build records compressed bundle metrics');
assert.ok(build.includes('JSON.stringify(metrics, null, 2)'), 'bundle metrics are valid deterministic JSON');
for (const path of ['dist/omorphia.css', 'dist/omorphia.js', 'dist/omorphia.esm.js']) {
  assert.equal(existsSync(path), false, path + ' is not emitted; only optimized runtime artifacts are distributed');
}
assert.ok(read('dist/omorphia.min.js').startsWith(`/*! Omorphia v${packageJson.version} `), 'classic distribution banner matches package version');
assert.ok(read('dist/omorphia.min.css').startsWith(`/*! Omorphia v${packageJson.version} `), 'CSS distribution banner matches package version');
assert.ok(existsSync('dist/metrics.json') && existsSync('dist/sri.json'), 'versioned build metrics and SRI manifest are committed');
const metrics = JSON.parse(read('dist/metrics.json'));
assert.equal(metrics.version, packageJson.version, 'metrics version matches package metadata');
for (const path of ['dist/esm/core/keyboard.js','dist/esm/components/navigation.js','dist/esm/components/data-widgets.js','dist/css/nav-components.min.css','dist/css/data-components.min.css','dist/css/workflow-components.min.css']) assert.ok(existsSync(path), path + ' is generated by the modular build');
const workflow = read('.github/workflows/ci.yml');
assert.ok(workflow.includes('Commit generated distribution on development branches'), 'CI commits generated distribution files only in the dedicated same-repository PR sync job');
assert.ok(workflow.includes('cancel-in-progress: false') && workflow.includes('omorphia-ci-'), 'CI does not cancel runs while generated files may be committed');
assert.ok(!workflow.includes('|| github.ref == \'refs/heads/main\''), 'CI never bot-pushes generated distribution directly to main');
assert.match(workflow, /actions\\/(?:checkout|setup-node|upload-artifact)@[0-9a-f]{40}/, 'CI actions are pinned to full commit SHAs');
assert.ok(workflow.includes('npm ci --prefix .github/ci-tools') && !workflow.includes('npm install --no-save'), 'CI browser and type-check tools are installed from a committed lockfile');
assert.ok(workflow.includes('contents: read') && workflow.includes('contents: write'), 'write permission is scoped to the dedicated distribution-sync job');
assert.equal((workflow.match(/npm run build/g) || []).length, 1, 'CI rebuilds the reviewed distribution in a separate job after the read-only test job succeeds');
assert.ok(!workflow.includes('name: Create the matching version tag'), 'main CI must not create release tags before the RC verification workflow');
assert.ok(packageJson.files.includes('docs'), 'consumer-facing component documentation is included in the npm package');
assert.ok(!packageJson.files.includes('src'), 'raw source files are excluded from the published npm package');
assert.ok(packageJson.files.includes('dist/omorphia.min.js') && !packageJson.files.includes('dist'), 'the npm package ships optimized bundles rather than the entire build directory');
assert.ok(packageJson.engines?.node === '>=20', 'the supported Node.js runtime is declared');
assert.ok(packageJson.sideEffects.includes('./dist/esm/components/**/*.js'), 'modular component entries that register custom elements are marked side-effectful');
assert.ok(packageJson.sideEffects.includes('./dist/esm/icons.js'), 'the icon registry entry is marked side-effectful');
assert.ok(packageJson.sideEffects.includes('./src/js/icons.js'), 'the source icon registration module is retained while building the full browser bundle');
assert.ok(packageJson.sideEffects.every((path) => path === './src/js/icons.js' || path.startsWith('./dist/') || path === '**/*.css'), 'only published output modules and the required local icon entry are marked side-effectful');
assert.ok(packageJson.scripts.test.includes('tests/component-docs.mjs'), 'the full test suite runs the component documentation inventory check');
const releaseWorkflow = read('.github/workflows/release-candidate.yml');
assert.ok(releaseWorkflow.includes('  workflow_dispatch:'), 'release-candidate verification is started deliberately');
assert.ok(releaseWorkflow.includes("github.ref == 'refs/heads/main'"), 'the release workflow targets the current default branch');
assert.ok(releaseWorkflow.includes('          ref: main'), 'the release workflow checks out main');
assert.ok(releaseWorkflow.includes('git diff --exit-code -- dist'), 'release verification requires reviewed distribution to be current');
assert.ok(!releaseWorkflow.includes('git push origin HEAD:refs/heads/main'), 'release verification never pushes generated code directly to main');
assert.ok(!releaseWorkflow.includes('refs/heads/v2.0.0-rc.1'), 'the removed RC branch is not referenced');
assert.ok(releaseWorkflow.includes('EXPECTED_VERSION="${{ inputs.version }}"') && releaseWorkflow.includes('test "$VERSION" = "$EXPECTED_VERSION"'), 'release version is taken from the dispatch input and checked against package.json');
assert.ok(releaseWorkflow.includes('npm test') && releaseWorkflow.includes('npm run test:cross-browser'), 'the release workflow reruns the full quality gates');
assert.ok(releaseWorkflow.includes('git tag -a') && releaseWorkflow.includes('refs/tags/$TAG'), 'the RC tag is created only by the dedicated release workflow');
assert.ok(releaseWorkflow.includes('CDN_BASE="https://cdn.jsdelivr.net/gh/aabhro/Omorphia@v$RELEASE_VERSION/dist"'), 'the release workflow verifies version-pinned CDN assets for its chosen version');
assert.ok(releaseWorkflow.includes('cmp --silent "dist/$asset"'), 'the CDN check compares exact generated bytes');
assert.ok(releaseWorkflow.includes("createHash('sha384')"), 'the CDN check recomputes SRI digests');
assert.ok(!releaseWorkflow.includes('v2.0.0"'), 'the RC workflow does not create the stable v2.0.0 tag');

const license = read('LICENSE');
assert.ok(!license.includes('Edgelit'), 'license attribution uses the current project identity');

console.log(`Repository consistency checks passed (${registered.size} registered elements).`);

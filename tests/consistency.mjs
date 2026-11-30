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

const catalog = read('AI/COMPONENT-CATALOG.md');
const sectionStart = catalog.indexOf('## 2. Actual custom elements');
const sectionEnd = catalog.indexOf('### Buttons and icons', sectionStart);
assert.ok(sectionStart >= 0 && sectionEnd > sectionStart, 'component inventory section exists');

const inventory = catalog.slice(sectionStart, sectionEnd);
const documented = new Set(
  [...inventory.matchAll(/&lt;(ui-[a-z-]+)&gt;/g)].map((match) => match[1])
);

assert.equal(documented.size, 52, 'catalog declares the expected number of custom elements');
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
assert.ok(readme.includes(`version-${packageJson.version}-`), 'README version badge matches package.json');

const agents = read('AGENTS.md');
assert.ok(agents.includes('52 registered custom elements'), 'agent instructions match the component inventory');
assert.ok(!agents.includes('47 registered custom elements'), 'stale component count is removed');

assert.ok(read('src/js/core/index.js').includes("from './dom.js'"), 'shared utilities use the core directory entry point');\nassert.ok(!existsSync('src/js/core.js'), 'the ambiguous root core barrel is removed');\nassert.ok(existsSync('src/css/authentication.css'), 'authentication styles live with the CSS source');\nassert.ok(!existsSync('src/js/authentication/styles/authentication.css'), 'the JavaScript tree contains no stylesheet');\nassert.ok(existsSync('showcase/component-browser.js') && existsSync('showcase/component-browser.css'), 'component browser assets use explicit names');\n\nconst buildScript = read('scripts/build.mjs');
assert.ok(buildScript.includes("sourceModules('src/js/components')"), 'component entry points are discovered recursively');
assert.ok(buildScript.includes("sourceModules('src/js/authentication')"), 'authentication entry points are discovered recursively');\nassert.ok(buildScript.includes("src/css/authentication.css"), 'the build reads authentication styles from the CSS source tree');

const workflow = read('.github/workflows/ci.yml');
assert.ok(workflow.includes('Commit current CDN files'), 'main-branch CI publishes regenerated distribution files');
assert.ok(workflow.includes('if: github.event_name == \'push\' && github.ref == \'refs/heads/main\''), 'distribution publishing is restricted to main');
assert.equal((workflow.match(/npm run build/g) || []).length, 0, 'CI does not invoke the build twice');

const license = read('LICENSE');
assert.ok(!license.includes('Edgelit'), 'license attribution uses the current project identity');

console.log(`Repository consistency checks passed (${registered.size} registered elements).`);

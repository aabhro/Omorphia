import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const read = (path) => readFileSync(path, 'utf8');
const catalog = read('AI/COMPONENT-CATALOG.md');
const start = catalog.indexOf('## 2. Actual custom elements');
const end = catalog.indexOf('### Buttons and icons', start);
assert.ok(start >= 0 && end > start, 'canonical component inventory exists');

const tags = [...catalog.slice(start, end).matchAll(/&lt;(ui-[a-z-]+)&gt;/g)].map((match) => match[1]);
assert.equal(tags.length, 72, 'catalog contains exactly 72 registered component tags');
assert.equal(new Set(tags).size, tags.length, 'catalog component tags are unique');

const directory = 'docs/components';
const pages = readdirSync(directory).filter((name) => /^ui-[a-z-]+\.md$/.test(name));
assert.equal(pages.length, tags.length, 'there is exactly one individual API page per catalogued component');
assert.deepEqual(pages.map((name) => name.replace(/\.md$/, '')).sort(), [...tags].sort(),
  'individual API page filenames exactly match the component inventory');

const index = read(join(directory, 'README.md'));
for (const tag of tags) {
  const path = join(directory, tag + '.md');
  assert.ok(existsSync(path), tag + ' has a reference page');
  const page = read(path);
  assert.ok(page.startsWith('# ' + tag + '\n'), tag + ' page title matches its custom element name');
  assert.ok(page.includes('**Purpose:**'), tag + ' page explains the component purpose');
  for (const heading of ['## Import','## Markup','## Properties and TypeScript','## Attributes','## Events','## Slots','## Keyboard behavior','## Accessibility','## Themes and visual behavior','## Example']) {
    assert.ok(page.includes(heading), tag + ' page includes ' + heading);
  }
  const source = page.match(/\*\*Source:\*\* \[[^\]]+\]\(\.\.\/\.\.\/([^\)]+)\)/);
  assert.ok(source, tag + ' page links to its source file');
  assert.ok(existsSync(source[1]), tag + ' source link resolves');
  assert.ok(index.includes('./' + tag + '.md'), tag + ' is listed in the central component index');
}
assert.ok(index.includes('all 72 registered custom elements'), 'central index states the complete inventory');
console.log('Component API documentation coverage passed (72/72 pages).');

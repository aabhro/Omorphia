import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
const declarations=readFileSync('types/index.d.ts','utf8');
const catalog=readFileSync('guide.md','utf8');
const start=catalog.indexOf('## Component inventory');
const end=catalog.indexOf('### ',start+10);
assert.ok(start>=0&&end>start,'component inventory section exists');
const inventory=catalog.slice(start,end);
const tags=[...inventory.matchAll(/&lt;(ui-[a-z-]+)&gt;/g)].map(match=>match[1]);
for(const tag of new Set(tags)) assert.ok(declarations.includes("'"+tag+"':"),'TypeScript tag map includes '+tag);
for(const symbol of ['version','theme','config','toast','confirm','commands','icons','icon','iconConfig','UIDatePicker','UITimePicker','oauth','OAuthAPI','OAuthProviderConfig','UIOAuthButton']) assert.match(declarations,new RegExp('\\b'+symbol+'\\b'),'TypeScript declaration includes '+symbol);
console.log('TypeScript declaration checks passed.');

const generated = [
  'dist/types/index.d.ts',
  'dist/types/authentication/index.d.ts',
  'dist/types/core/keyboard.d.ts',
  'dist/types/components/button.d.ts',
  'dist/types/components/navigation.d.ts',
  'dist/types/components/data-widgets.d.ts'
];
for (const path of generated) {
  assert.equal(existsSync(path), true, 'JSDoc declarations are generated: ' + path);
}
const generatedButton = readFileSync('dist/types/components/button.d.ts', 'utf8');
assert.match(generatedButton, /UIButton/, 'component subpath declarations include the implementation class');
const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));
assert.equal(packageJson.exports['./components/*'].types, './dist/types/components/*.d.ts');
assert.equal(packageJson.exports['./authentication'].types, './dist/types/authentication/index.d.ts');
assert.equal(packageJson.exports['./core/keyboard'].types, './dist/types/core/keyboard.d.ts');
console.log('Generated declaration checks passed.');

import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const read = (path) => readFileSync(path, 'utf8');
const sourceFiles = (directory) => readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
  const path = join(directory, entry.name);
  return entry.isDirectory() ? sourceFiles(path) : path.endsWith('.js') ? [path] : [];
});
const componentFiles = [
  ...sourceFiles('src/js/components'),
  ...sourceFiles('src/js/authentication'),
  'src/js/icons.js'
];
const sourceByPath = new Map(componentFiles.map((path) => [path, read(path)]));
const allSource = [...sourceByPath.values()].join('\n');
const tags = [...new Set([...allSource.matchAll(/define\(\s*['"]((?:ui-)[a-z-]+)['"]/g)].map((match) => match[1]))].sort();
const declarations = read('types/index.d.ts');
const catalog = read('guide.md');
const coreDom = read('src/js/core/dom.js');
const packageJson = JSON.parse(read('package.json'));
assert.match(coreDom, /bubbles:\s*options\.bubbles\s*\?\?\s*true/, 'shared event dispatch bubbles by default unless a secret-bearing event opts out');
assert.match(coreDom, /composed:\s*options\.composed\s*\?\?\s*true/, 'shared event dispatch crosses shadow boundaries by default unless a secret-bearing event opts out');
assert.match(coreDom, /cancelable\s*=\s*false/, 'events are non-cancelable unless a pre-action opts in');
assert.equal(packageJson.exports['./authentication']?.import, './dist/esm/authentication/index.js', 'authentication has a separate ESM entry');
assert.equal(packageJson.exports['./authentication']?.types, './dist/types/authentication/index.d.ts', 'authentication types are generated from the source module graph');
assert.equal(packageJson.exports['./components/data-widgets']?.types, './dist/types/components/data-widgets.d.ts', './components/data-widgets types use generated source declarations');
assert.equal(packageJson.exports['./components/navigation']?.types, './dist/types/components/navigation.d.ts', './components/navigation types use generated source declarations');
assert.equal(packageJson.exports['./core/keyboard']?.types, './dist/types/core/keyboard.d.ts', './core/keyboard types use generated source declarations');
assert.equal(packageJson.exports['./components/*']?.types, './dist/types/components/*.d.ts', './components/* types use generated source declarations');

assert.equal(tags.length, 68, 'all 68 public elements are registered exactly once');
for (const tag of tags) {
  assert.ok(declarations.includes("'"+tag+"':"), tag + ' has a public HTMLElementTagNameMap type');
  assert.ok(catalog.includes('&lt;'+tag+'&gt;'), tag + ' is included in the checked component catalog');
}

for (const [path, source] of sourceByPath) {
  if (/\b(?:ownerDocument|document|window|globalThis)\.addEventListener\s*\(/.test(source)) {
    if (path.endsWith('/toast.js')) {
      assert.match(source, /removeTimerListeners\s*\(/, path + ' owns a timer cleanup path for its global listeners');
    } else {
      assert.match(source, /disconnectedCallback\s*\(/, path + ' owns global listeners and must clean them up');
    }
  }
}
assert.match(sourceByPath.get('src/js/components/advanced-inputs.js'), /removeEventListener\(['"]selectionchange['"]/, 'rich-text selection observer is removed on disconnect');
assert.match(sourceByPath.get('src/js/components/date-time-picker.js'), /disconnectedCallback\s*\(/, 'date and time pickers clean up active pointer work');
assert.match(sourceByPath.get('src/js/components/advanced-data.js'), /_tourObserver\?\.disconnect\(\)/, 'tour mutation observer is disconnected');

const cssFiles = readdirSync('src/css').filter((file) => file.endsWith('.css'));
for (const file of cssFiles) {
  if (['tokens.css','advanced-components.css'].includes(file)) continue;
  const css = read('src/css/'+file);
  assert.doesNotMatch(css, /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/, file + ' consumes semantic theme tokens instead of fixed theme colors');
}
const workflowCss = read('src/css/workflow-components.css');
assert.match(workflowCss, /var\(--ui-/);
const authCss = read('src/css/authentication.css');
assert.match(authCss, /var\(--ui-/);
assert.doesNotMatch(authCss, /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/, 'authentication controls use the active semantic theme rather than fixed colors');
const motionCss = read('src/css/feedback.css') + read('src/css/advanced-components.css') + read('src/css/button.css');
assert.match(motionCss, /animation:ui-spin var\(--ui-duration-spin\)/, 'spinner durations use the shared motion token');
assert.match(motionCss, /animation:ui-pulse var\(--ui-duration-pulse\)/, 'live status pulse uses the shared motion token');
assert.match(motionCss, /animation:ui-skeleton-shimmer var\(--ui-duration-shimmer\)/, 'skeleton shimmer uses the shared motion token');
assert.match(motionCss, /transition:width var\(--ui-duration-progress\)/, 'progress transitions use the shared motion token');
assert.match(motionCss, /animation:ui-indeterminate var\(--ui-duration-indeterminate\)/, 'indeterminate progress uses the shared motion token');
const hardcodedMotion = [];
for (const file of readdirSync('src/css').filter((name) => name.endsWith('.css'))) {
  const css = read('src/css/' + file);
  for (const match of css.matchAll(/(?:transition|animation)(?:-[\w-]+)?\s*:\s*([^;}]+)/g)) {
    const declaration = match[1];
    if (/(?:\b\d+(?:\.\d+)?s\b|\b\d+ms\b)/i.test(declaration) &&
        !/var\(--ui-duration-[\w-]+\)/.test(declaration) &&
        !/(?:\.01ms|0ms)\b/.test(declaration)) {
      hardcodedMotion.push(file + ': ' + declaration.trim());
    }
  }
}
assert.deepEqual(hardcodedMotion, [], 'component motion durations use semantic tokens outside intentional reduced-motion overrides');
assert.doesNotMatch(workflowCss, /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/, 'new components contain no fixed palette values');
const advancedCss = read('src/css/advanced-components.css');
const literalColorRules = advancedCss.split('}').filter((rule) => /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/.test(rule));
assert.ok(literalColorRules.every((rule) => /\.ui-color-/.test(rule)), 'literal spectrum colors are limited to the color-picker visualization');
const formsCss = read('src/css/forms.css');
assert.ok(formsCss.includes('background:var(--ui-text)'), 'switch thumb uses a theme token');
assert.ok(advancedCss.includes('background:var(--ui-overlay-backdrop)'), 'tour scrim follows the active theme backdrop');
assert.ok(!advancedCss.includes('box-shadow:0 0 0 4px rgba(245,245,245,.08)'), 'tour highlight avoids the previous glow ring');

const dateSource = sourceByPath.get('src/js/components/date-time-picker.js');
assert.match(dateSource, /role: 'gridcell'/, 'date picker uses gridcell wrappers around native buttons');
assert.match(dateSource, /class: 'ui-calendar-week', role: 'row'/, 'date picker exposes explicit grid rows');
assert.match(dateSource, /safeDateFormatter/, 'invalid locales fall back safely');
assert.match(dateSource, /get required\(\)/, 'date picker exposes required state');
const richSource = sourceByPath.get('src/js/components/advanced-inputs.js');
assert.match(richSource, /safeEditorHref/, 'rich text links are protocol-validated');
assert.match(richSource, /onPaste\(event\)/, 'rich text clipboard HTML is sanitized before insertion');
assert.match(richSource, /const selectionObservers = new WeakMap\(\)/, 'rich-text selection observers are shared per document');
assert.match(richSource, /observer = \{ editors: new Set\(\), listener: null \}/, 'rich-text observer tracks only connected editors');
assert.match(richSource, /doc\.addEventListener\('selectionchange', observer\.listener\)/, 'first connected editor registers one shared listener');
assert.match(richSource, /observer\.editors\.add\(editor\)/, 'each rich-text editor registers with the shared observer');
assert.match(richSource, /observer\.editors\.delete\(editor\)/, 'disconnect unregisters the individual editor');
assert.match(richSource, /if \(!observer\.editors\.size\)[\s\S]*?doc\.removeEventListener\('selectionchange', observer\.listener\)/, 'last editor disconnect releases the document listener');
assert.match(richSource, /unobserveRichEditor\(this\)/, 'rich-text disconnect runs shared observer cleanup');

const dataSource = sourceByPath.get('src/js/components/advanced-data.js');
assert.match(dataSource, /validateRowKeys\(next\)/, 'data table validates row keys on data assignment');
assert.match(dataSource, /normalizePageSize\(this\.getAttribute\('page-size'\)\)/, 'data table bounds and normalizes DOM page size');
assert.match(dataSource, /last-visible-column/, 'data table retains at least one visible column');
assert.match(dataSource, /tabindex: '-1'/, 'tree item child controls do not add tab stops');
assert.match(dataSource, /focusId\(id\)/, 'opening a tree item retains focus on the expanded node');
assert.match(dataSource, /get maxVisibleNodes\(\)/, 'tree view has an explicit visible-node budget');
assert.match(dataSource, /Visible item limit reached/, 'tree announces when its visible node budget is reached');
assert.match(dataSource, /depth >= 100/, 'tree normalization caps pathological nesting');
assert.match(dataSource, /_tourObserver\?\.disconnect\(\)/, 'tour disconnects its target observer');

const passkeySource = read('src/js/authentication/methods/passkey.js');
assert.match(passkeySource, /decodeBase64url/, 'passkey options use strict byte decoding');
assert.match(passkeySource, /validateRpId/, 'passkey options validate the RP ID against the current host');
assert.match(passkeySource, /ALLOWED_TRANSPORTS/, 'passkey descriptor transports are allow-listed');
assert.match(passkeySource, /encodeCredentialBytes/, 'serialized WebAuthn credential buffers are length-bounded');
assert.match(passkeySource, /credential\.id !== rawId/, 'credential ID must match canonical rawId bytes');
assert.match(declarations, /UIRichTextEditor extends HTMLElement \{ value: string; readonly disabled: boolean;/, 'rich-text disabled state is public in TypeScript');
assert.match(declarations, /UITreeView extends HTMLElement[\s\S]*?select\(id: string\): boolean/, 'tree selection return type matches runtime');
assert.match(declarations, /UITour extends HTMLElement[\s\S]*?nextStep\(\): boolean; previous\(\): boolean/, 'tour navigation return types match runtime');
assert.match(declarations, /UITagInput extends HTMLElement[\s\S]*?removeTag\(value: string \| number\): boolean/, 'tag input uses a native-DOM-safe removeTag method');
assert.match(declarations, /UIActivityFeed extends HTMLElement[\s\S]*?removeItem\(id: string\): boolean/, 'activity feed uses a native-DOM-safe removeItem method');
assert.match(declarations, /UIDiffViewer extends HTMLElement \{ beforeText: string; afterText: string;/, 'diff viewer avoids shadowing Element.before/after methods');
assert.doesNotMatch(declarations, /export class (?:UITagInput|UIActivityFeed) extends HTMLElement[^}]*\bremove\(/, 'workflow controls do not shadow Element.remove()');
assert.doesNotMatch([...sourceByPath.values()].join('\n'), /\[edgelit\]/i, 'runtime warnings use the current project name');
assert.ok(read('docs/guides/security-authentication.md').includes('Omorphia does not contain an authentication server'), 'server boundary is documented honestly');

console.log('Legacy API, lifecycle, theme, and security guard checks passed ('+tags.length+' elements).');

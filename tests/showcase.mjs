// Integration checks for the fullscreen component browser.
import { JSDOM, VirtualConsole } from 'jsdom';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const errors = [];
const clipboardWrites = [];
const virtualConsole = new VirtualConsole();
virtualConsole.on('jsdomError', (error) => {
  if (!/stylesheet|fonts\.g|Could not load link/i.test(error.message)) errors.push(error.message);
});
virtualConsole.on('error', (error) => errors.push(String(error)));
virtualConsole.on('warn', (error) => errors.push(String(error)));

const dom = await JSDOM.fromFile('index.html', {
  runScripts: 'dangerously',
  resources: 'usable',
  pretendToBeVisual: true,
  virtualConsole,
  beforeParse(window) {
    window.Element.prototype.scrollIntoView = () => {};
    window.fetch = async () => ({ ok: false });
    window.matchMedia = window.matchMedia || (() => ({
      matches: false,
      addEventListener() {},
      removeEventListener() {}
    }));
    window.navigator.clipboard = {
      writeText: async (value) => { clipboardWrites.push(value); }
    };
  }
});
await new Promise((resolve) => dom.window.addEventListener('load', resolve));
await new Promise((resolve) => setTimeout(resolve, 80));

const window = dom.window;
const document = window.document;
const source = readFileSync('index.html', 'utf8');
const browserScript = readFileSync('showcase/component-browser.js', 'utf8');
const browserStyles = readFileSync('showcase/component-browser.css', 'utf8');

assert.match(document.title, /Omorphia/);
assert.ok(document.querySelector('.browser-shell'), 'the fullscreen shell renders');
assert.ok(document.querySelector('#sidebar'), 'the component navigation renders');
assert.ok(document.querySelector('#stage'), 'the main stage renders');
assert.equal(document.querySelectorAll('ui-split-panel').length, 0, 'the page layout has no adjustable divider');
assert.doesNotMatch(source, /<ui-split-panel\b/i, 'the page shell does not use a split panel');
assert.match(browserStyles, /height:\s*100dvh/, 'the browser fills the viewport');
assert.match(browserStyles, /grid-template-columns:\s*var\(--browser-sidebar\)\s+minmax\(0,\s*1fr\)/, 'the page uses a fixed sidebar and flexible main stage');
assert.match(source, /assets\/logo\.svg/, 'the repository logo is used');
assert.ok(document.querySelector('.brand img[src="./assets/logo.svg"]'), 'the sidebar shows the Omorphia logo');

const welcome = document.querySelector('.landing');
assert.ok(welcome, 'the welcome page is the initial view');
assert.match(welcome.textContent, /Omorphia/);
assert.match(welcome.textContent, /dependency-free UI library/i);
assert.ok(welcome.querySelector('ui-button#browse'), 'the welcome page links to the component index');
assert.match(welcome.querySelector('#browse').textContent, /view components/i);
assert.equal(document.querySelectorAll('.component-page').length, 0, 'no component is selected on first load');

const index = document.querySelector('#idx');
assert.ok(index.data.length >= 5, 'component categories are loaded');
assert.ok(index.visibleNodes().length >= 35, 'the component tree is populated');
assert.equal(index.value.length, 0, 'the component tree starts without a selection');
assert.ok(index.data.some(group => group.label === 'Authentication'), 'authentication examples are discoverable');
assert.doesNotMatch(index.root.textContent, /\b(?:null|undefined)\b/i, 'the navigation tree contains no null labels');

const sourceTags = ['ui-input', 'ui-textarea', 'ui-checkbox', 'ui-radio', 'ui-switch', 'ui-range',
  'ui-number-input', 'ui-otp-input', 'ui-rating', 'ui-rich-text-editor', 'ui-file-upload',
  'ui-color-picker', 'ui-select', 'ui-multi-select', 'ui-combobox', 'ui-date-picker',
  'ui-time-picker', 'ui-button', 'ui-icon', 'ui-tooltip', 'ui-modal', 'ui-popover',
  'ui-dropdown', 'ui-menu-item', 'ui-drawer', 'ui-tabs', 'ui-tab', 'ui-pagination',
  'ui-accordion', 'ui-accordion-item', 'ui-sidebar', 'ui-sidebar-item', 'ui-search',
  'ui-command-palette', 'ui-command', 'ui-tour', 'ui-data-table', 'ui-tree-view',
  'ui-split-panel', 'ui-stepper', 'ui-step', 'ui-timeline', 'ui-timeline-item',
  'ui-skeleton', 'ui-empty-state', 'ui-auth-password', 'ui-auth-email', 'ui-auth-username', 'ui-auth-passkey', 'ui-auth-verification'];
for (const tag of sourceTags) assert.ok(window.customElements.get(tag), tag + ' is registered');

assert.doesNotMatch(source, /<(?:button|input|textarea|select|option|details)\b/i, 'the page uses Omorphia controls');
assert.match(source, /showcase\/component-browser\.js/);
assert.match(source, /showcase\/component-browser\.css/);
assert.doesNotMatch(browserScript, /id=["']split["']/, 'the app shell contains no draggable split divider');

document.querySelector('#browse').click();
assert.equal(document.querySelector('.component-page h1')?.textContent, 'ui-input', 'the landing CTA opens the first component preview');
assert.equal(index.value[0], 'ui-input', 'the component tree tracks the CTA destination');

index.select('ui-input');
assert.equal(document.querySelector('.component-page h1')?.textContent, 'ui-input');
assert.ok(document.querySelector('.component-page ui-input'), 'the selected component preview mounts');
assert.ok(document.querySelector('.component-page pre')?.textContent.includes('<ui-input'), 'its markup is shown');
assert.ok(document.querySelector('#copy'), 'the markup copy action renders');
document.querySelector('#copy').click();
await new Promise((resolve) => setTimeout(resolve, 0));
assert.ok(clipboardWrites.at(-1)?.includes('<ui-input'), 'copy writes the component markup');

assert.ok(!index.data.flatMap(group => group.children || []).some(node => node.id === 'authentication-toolkit'), 'the redundant authentication toolkit page is removed');

index.select('ui-auth-password');
const authPassword = document.querySelector('.component-page ui-auth-password');
authPassword.value = 'sample-password';
assert.equal(authPassword.value, 'sample-password');
authPassword.setVisible(true);
assert.equal(authPassword.input.type, 'text');
authPassword.setVisible(false);
index.select('ui-auth-email');
const authEmail = document.querySelector('.component-page ui-auth-email');
authEmail.value = 'user@example.test';
assert.equal(authEmail.value, 'user@example.test');
index.select('sign-up-form');
const signupDemo = document.querySelector('#auth-signup-form');
assert.ok(signupDemo, 'the composed sign-up form renders in the demo');
const signupEmail = signupDemo.querySelector('#auth-signup-email');
const signupUsername = signupDemo.querySelector('#auth-signup-username');
const signupPassword = signupDemo.querySelector('#auth-signup-password');
assert.ok(signupEmail && signupUsername && signupPassword, 'the sign-up form uses all three authentication controls');
signupEmail.value = 'person@example.test';
signupUsername.value = 'sample_user';
signupPassword.value = 'A-secure-demo-password-42!';
signupDemo.querySelector('#auth-signup-validate').click();
assert.match(signupDemo.querySelector('#auth-signup-status').textContent, /local validation.*signup endpoint/i, 'valid fields produce an honest backend integration message');
signupEmail.value = 'invalid-email';
signupDemo.querySelector('#auth-signup-validate').click();
assert.match(signupDemo.querySelector('#auth-signup-status').textContent, /check the email/i, 'invalid fields are rejected locally');
assert.match(signupDemo.textContent, /does not create an account or send your details/i, 'the demo clearly states that it does not submit credentials');
const signupStyleBlock = browserStyles.split('.auth-signup-demo {')[1]?.split('}')[0] || '';
assert.match(signupStyleBlock, /background:\s*transparent/, 'the sign-up example uses the page background');
assert.doesNotMatch(signupStyleBlock, /background:\s*var\(--ui-bg-inset\)/, 'the sign-up example has no gray inset panel');
assert.match(signupStyleBlock, /padding:\s*0/, 'the sign-up example is an unboxed composition');
index.select('ui-combobox');
assert.equal(document.querySelector('#combo').data.length, 3, 'combobox receives example options');
index.select('ui-search');
assert.equal(document.querySelector('#search').data.length, 5, 'search receives local suggestions');

index.select('ui-date-picker');
const datePicker = document.querySelector('.component-page ui-date-picker');
assert.equal(datePicker.value, '2026-11-30');
const advancedStyles = readFileSync('src/css/advanced.css', 'utf8');
const workflowStyles = readFileSync('src/css/workflow-components.css', 'utf8');
const visualizationStyles = readFileSync('src/css/advanced-components.css', 'utf8');
assert.match(advancedStyles, /ui-date-picker\{display:block[^}]*width:min\(100%,280px\)/, 'date picker host has a responsive width');
assert.match(advancedStyles, /\.ui-date-trigger\{min-width:0\}/, 'date trigger does not force its host to overflow');
assert.match(advancedStyles, /ui-date-picker>ui-popover\{display:block;width:100%\}/, 'date picker popover fills its host');

datePicker.show();
assert.equal(datePicker.open, true, 'date picker opens from its trigger');
datePicker.hide();
assert.equal(datePicker.open, false, 'date picker closes on request');

index.select('ui-date-range-picker');
const dateRange = document.querySelector('.component-page ui-date-range-picker');
assert.equal(dateRange.start, '2026-12-05');
assert.equal(dateRange.end, '2026-12-12');
assert.match(workflowStyles, /ui-date-range__fields\{display:grid;grid-template-columns:minmax\(0,1fr\) auto minmax\(0,1fr\)/, 'date range endpoints use equal shrink-safe columns');
assert.match(workflowStyles, /@media\(max-width:560px\)[\s\S]*?grid-template-columns:minmax\(0,1fr\)/, 'date range endpoints stack on narrow screens');

index.select('ui-filter-builder');
const filterBuilder = document.querySelector('.component-page ui-filter-builder');
assert.equal(filterBuilder.querySelectorAll('ui-select').length, 3, 'filter builder uses Omorphia custom dropdowns for all choices');
assert.equal(filterBuilder.querySelector('select'), null, 'filter builder has no native select elements');

index.select('ui-code-block');
const codeBlock = document.querySelector('.component-page ui-code-block');
assert.ok(codeBlock.code.querySelector('.ui-code-block__token--keyword'), 'showcase code has syntax highlighting');
assert.ok(codeBlock.code.querySelector('.ui-code-block__token--string'), 'showcase strings are highlighted');

index.select('ui-progress-ring');
const ring = document.querySelector('.component-page ui-progress-ring');
assert.equal(ring.valueNode.textContent, '68%');
assert.equal(ring.caption.textContent, 'Upload progress');
assert.match(visualizationStyles, /\.ui-progress-ring__value\{[^}]*max-width:calc\(var\(--ui-progress-size/, 'progress value is constrained within its ring');

index.select('ui-time-picker');
const timePicker = document.querySelector('.component-page ui-time-picker');
assert.equal(timePicker.value, '14:30');
assert.equal(timePicker.input.value, '2:30 PM');
timePicker.input.value = '3:45 PM';
timePicker.input.dispatchEvent(new window.Event('input', { bubbles: true }));
timePicker.input.dispatchEvent(new window.Event('change', { bubbles: true }));
assert.equal(timePicker.value, '15:45', 'time picker accepts typed values');
timePicker.value = '14:30';
timePicker.show();
assert.equal(timePicker.open, true, 'time picker opens its analog dial');
timePicker.hide();

index.select('ui-data-table');
const table = document.querySelector('.component-page ui-data-table');
assert.equal(table.data.length, 5, 'data table receives sample rows');
assert.equal(table.columns.length, 3, 'data table receives column definitions');

index.select('ui-tree-view');
const tree = document.querySelector('.component-page ui-tree-view');
assert.equal(tree.visibleNodes().length, 5, 'the tree preview renders a hierarchy');
assert.doesNotMatch(tree.root.textContent, /\b(?:null|undefined)\b/i, 'the tree preview has no null text');

index.select('ui-split-panel');
assert.equal(document.querySelectorAll('.component-page ui-split-panel').length, 1, 'the resizable component remains in the catalogue');
assert.equal(document.querySelectorAll('.browser-shell > ui-split-panel').length, 0, 'the page layout stays fixed');

index.select('ui-tour');
const tour = document.querySelector('.component-page ui-tour');
assert.equal(tour.steps.length, 2, 'tour receives both walkthrough steps');
assert.ok(document.querySelector('#t1') && document.querySelector('#t2'), 'tour targets exist');

index.select('omorphia-toast');
const toastDemo = document.querySelector('.component-page .toast-demo-actions');
assert.ok(toastDemo, 'the toast page shows grouped examples');
assert.equal(toastDemo.querySelectorAll('ui-button').length, 4, 'the toast examples stay compact and grouped');
const toastRegion = document.querySelector('.ui-toast-region');
const existingToasts = toastRegion?.querySelectorAll('.ui-toast').length || 0;
toastDemo.querySelector('#toast-success').click();
const successToasts = [...(toastRegion?.querySelectorAll('.ui-toast--success') || [])];
const successToast = successToasts.at(-1);
assert.ok(successToast && toastRegion.querySelectorAll('.ui-toast').length > existingToasts, 'the success example opens a new toast');
assert.match(successToast.textContent, /Changes saved/);
successToast.querySelector('.ui-toast-close').click();
await new Promise((resolve) => setTimeout(resolve, 190));
toastDemo.querySelector('#toast-action').click();
const actionToast = [...(toastRegion?.querySelectorAll('.ui-toast') || [])].at(-1);
assert.ok(actionToast?.querySelector('.ui-toast-action'), 'the action example renders its Undo action');
actionToast.querySelector('.ui-toast-action').click();
await new Promise((resolve) => setTimeout(resolve, 190));

const missingIcons = [...document.querySelectorAll('ui-icon')]
  .filter((icon) => !icon.querySelector('svg'))
  .map((icon) => icon.getAttribute('name'));
assert.deepEqual(missingIcons, [], 'all rendered icons exist in the bundle');

const sidebar = document.querySelector('#sidebar');
const mobileMenu = document.querySelector('#mobile-menu');
mobileMenu.click();
assert.ok(sidebar.classList.contains('is-open'), 'mobile navigation opens');
assert.equal(mobileMenu.getAttribute('aria-expanded'), 'true');
document.querySelector('#mobile-overlay').click();
assert.ok(!sidebar.classList.contains('is-open'), 'mobile navigation closes from the backdrop');
assert.equal(mobileMenu.getAttribute('aria-expanded'), 'false');

const palette = document.querySelector('ui-command-palette');
assert.ok(palette, 'the command palette remains available');
palette.open();
assert.ok(palette.isOpen, 'the command palette opens');

assert.deepEqual(errors, [], 'the page reports no console or runtime errors');
console.log('Showcase checks passed: fullscreen layout, welcome page, component browser, tree data, and navigation.');
window.close();

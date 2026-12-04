import { JSDOM } from 'jsdom';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const dom = new JSDOM('<!doctype html><html data-ui-theme="dark"><body></body></html>', {
  runScripts: 'outside-only', pretendToBeVisual: true, url: 'https://app.example.test/'
});
const w = dom.window, d = w.document;
w.Element.prototype.scrollIntoView = () => {};
w.eval(readFileSync('dist/omorphia.min.js', 'utf8'));
const O = w.Omorphia;
const tick = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));
const mount = (element) => { d.body.append(element); return element; };
let passed = 0;
const test = async (name, fn) => {
  try {
    await fn();
    passed++;
    console.log('  ✓ ' + name);
  } catch (error) {
    console.error('  ✗ ' + name);
    console.error(error?.stack || error);
    throw error;
  }
};

await test('registers and exports the seven retained workflow additions', () => {
  const classes = ['UIDateRangePicker','UITagInput','UIFilterBuilder','UICodeBlock','UIDiffViewer','UIDurationInput','UIActivityFeed'];
  const tags = ['ui-date-range-picker','ui-tag-input','ui-filter-builder','ui-code-block','ui-diff-viewer','ui-duration-input','ui-activity-feed'];
  for (const name of classes) assert.equal(typeof O[name], 'function', name);
  for (const name of tags) assert.ok(w.customElements.get(name), name);
});

await test('date range validates ordered, complete and bounded local dates', () => {
  const range = new O.UIDateRangePicker();
  range.setAttribute('name', 'period');
  range.setAttribute('required', '');
  range.setAttribute('min', '2026-01-01');
  range.setAttribute('max', '2026-12-31');
  range.value = { start: '2026-03-10', end: '2026-03-18' };
  mount(range);
  assert.equal(range.start, '2026-03-10');
  assert.equal(range.end, '2026-03-18');
  assert.equal(range.checkValidity(), true);
  assert.equal(range.hiddenStart.name, 'period[start]');
  assert.equal(range.hiddenEnd.name, 'period[end]');
  assert.equal(range.hiddenStart.value, '2026-03-10');
  assert.equal(range.hiddenEnd.value, '2026-03-18');
  assert.equal(range.setRange('2026-03-20', '2026-03-18'), false, 'end cannot precede start');
  assert.equal(range.setRange('2027-01-01', '2027-01-02'), false, 'range cannot exceed maximum');
  assert.equal(range.setRange('2026-03-12', ''), true);
  assert.equal(range.checkValidity(), false, 'required ranges must include both endpoints');
  assert.equal(range.reportValidity(), false);
  range.remove();
});

await test('date range skips required validation when disabled and rejects invalid bounds', () => {
  const range = new O.UIDateRangePicker();
  range.setAttribute('name', 'period');
  range.setAttribute('required', '');
  mount(range);
  assert.equal(range.checkValidity(), false);
  range.disabled = true;
  assert.equal(range.checkValidity(), true, 'disabled controls are valid');
  assert.equal(range.reportValidity(), true, 'disabled controls do not report an error');
  assert.equal(range.hiddenStart.name, '');
  assert.equal(range.hiddenEnd.name, '');
  range.disabled = false;
  range.setAttribute('min', 'not-a-date');
  assert.equal(range.checkValidity(), false, 'malformed bounds fail closed');
  assert.equal(range.setRange('', ''), false);
  range.setAttribute('min', '2026-12-31');
  range.setAttribute('max', '2026-01-01');
  assert.equal(range.checkValidity(), false, 'contradictory bounds are invalid');
  range.remove();
});

await test('legacy range pointer listeners are pointer-scoped and roll back on cancel/disconnect', () => {
  const range = new O.UIRange();
  range.setAttribute('value', '40');
  mount(range);
  range.track.getBoundingClientRect = () => ({ left: 0, width: 100 });
  const pointer = (type, clientX, pointerId = 7) => {
    const event = new w.Event(type, { bubbles: true, cancelable: true });
    Object.defineProperties(event, {
      button: { value: 0 }, clientX: { value: clientX }, pointerId: { value: pointerId }
    });
    return event;
  };
  range.track.dispatchEvent(pointer('pointerdown', 80));
  assert.equal(range.value, 80);
  d.dispatchEvent(pointer('pointermove', 90));
  assert.equal(range.value, 90);
  d.dispatchEvent(pointer('pointercancel', 90));
  assert.equal(range.value, 40, 'pointer cancellation restores the drag-start value');
  assert.equal(range._dragCleanup, null);
  range.track.dispatchEvent(pointer('pointerdown', 70, 8));
  assert.equal(range.value, 70);
  range.remove();
  assert.equal(range.value, 40, 'disconnection restores the previous value');
  assert.equal(range._dragCleanup, null);
});

await test('date picker has grid-cell semantics and tolerates an unavailable locale', () => {
  const picker = mount(new O.UIDatePicker());
  picker.setAttribute('locale', 'not_a_real_locale');
  picker.renderCalendar();
  const cells = picker.days.querySelectorAll('[role="gridcell"]');
  assert.equal(cells.length, 42);
  const weeks = picker.days.querySelectorAll(':scope > .ui-calendar-week[role="row"]');
  assert.equal(weeks.length, 6, 'the grid exposes six explicit week rows');
  assert.ok(Array.from(weeks).every((week) => week.querySelectorAll('[role="gridcell"]').length === 7));
  assert.equal(cells[0].parentElement.getAttribute('role'), 'row');
  assert.equal(cells[0].querySelector('button[data-date]') != null, true);
  assert.equal(cells[0].querySelector('button').getAttribute('role'), null, 'the native button retains its native role');
  picker.setAttribute('required', '');
  picker.value = '';
  assert.equal(picker.checkValidity(), false);
  assert.equal(picker.reportValidity(), false);
  picker.removeAttribute('required');
  picker.value = '2026-05-14';
  picker.setAttribute('min', 'not-a-date');
  assert.equal(picker.value, '', 'a malformed bound cannot leave a stale selected date');
  assert.equal(picker.checkValidity(), false);
  assert.equal(picker.prev.disabled, true);
  assert.equal(picker.next.disabled, true);
  picker.removeAttribute('min');
  picker.setAttribute('min', '2026-12-31');
  picker.setAttribute('max', '2026-01-01');
  assert.equal(picker.checkValidity(), false);
  assert.equal(picker.checkValidity(), false);
  picker.remove();
});

await test('date picker restores its initial value on form reset and reconnect', async () => {
  const form = d.createElement('form');
  form.innerHTML = '<ui-date-picker name="release" value="2026-11-20"></ui-date-picker>';
  mount(form);
  const picker = form.querySelector('ui-date-picker');
  picker.value = '2026-11-22';
  assert.equal(picker.hiddenValue.value, '2026-11-22');
  form.reset();
  await Promise.resolve();
  assert.equal(picker.value, '2026-11-20');
  assert.equal(picker.hiddenValue.value, '2026-11-20');
  form.remove();
  d.body.append(form);
  picker.value = '2026-11-23';
  form.reset();
  await Promise.resolve();
  assert.equal(picker.value, '2026-11-20', 'reconnected date pickers rebind their form reset listener');
  form.remove();
});

await test('date range restores both endpoints on form reset', async () => {
  const form = d.createElement('form');
  form.innerHTML = '<ui-date-range-picker name="period" start="2026-03-10" end="2026-03-18"></ui-date-range-picker>';
  mount(form);
  const range = form.querySelector('ui-date-range-picker');
  range.value = { start: '2026-04-01', end: '2026-04-08' };
  assert.equal(range.hiddenStart.value, '2026-04-01');
  form.reset();
  await Promise.resolve();
  assert.deepEqual({ ...range.value }, { start: '2026-03-10', end: '2026-03-18' });
  assert.equal(range.hiddenStart.value, '2026-03-10');
  assert.equal(range.hiddenEnd.value, '2026-03-18');
  form.remove();
});

await test('tag input restores its pre-connection value on form reset', async () => {
  const form = d.createElement('form'), tags = new O.UITagInput();
  tags.setAttribute('name', 'topics');
  tags.value = ['design', 'systems'];
  form.append(tags);
  mount(form);
  tags.value = ['release'];
  assert.deepEqual(Array.from(tags.value), ['release']);
  form.reset();
  await Promise.resolve();
  assert.deepEqual(Array.from(tags.value), ['design', 'systems']);
  assert.deepEqual(Array.from(tags.values.querySelectorAll('input'), input => input.value), ['design', 'systems']);
  form.remove();
});

await test('duration input restores its initial seconds value on form reset', async () => {
  const form = d.createElement('form');
  form.innerHTML = '<ui-duration-input name="duration" value="90"></ui-duration-input>';
  mount(form);
  const duration = form.querySelector('ui-duration-input');
  duration.value = 120;
  assert.equal(duration.hiddenValue.value, '120');
  form.reset();
  await Promise.resolve();
  assert.equal(duration.value, 90);
  assert.equal(duration.hiddenValue.value, '90');
  form.remove();
});

await test('tag input handles paste splitting, deduplication, limits and required validity', () => {
  const tags = new O.UITagInput();
  tags.setAttribute('required', '');
  tags.setAttribute('max-tags', '3');
  tags.value = ['Alpha'];
  mount(tags);
  assert.equal(tags.checkValidity(), true);
  tags.input.value = 'Beta';
  tags.input.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
  assert.deepEqual(Array.from(tags.value), ['Alpha', 'Beta']);
  assert.equal(tags.add('alpha'), false, 'duplicate values are ignored case-insensitively');
  tags.input.dispatchEvent(new w.Event('paste', { bubbles: true, cancelable: true }));
  const paste = new w.Event('paste', { bubbles: true, cancelable: true });
  Object.defineProperty(paste, 'clipboardData', { value: { getData: () => 'Gamma,Delta,Echo' } });
  tags.input.dispatchEvent(paste);
  assert.deepEqual(Array.from(tags.value), ['Alpha', 'Beta', 'Gamma']);
  assert.equal(tags.add('Delta'), false, 'maxTags is enforced');
  assert.equal(typeof tags.remove, 'function', 'tag input preserves native Element.remove()');
  assert.equal(tags.removeTag('Gamma'), true, 'tag data removal uses removeTag()');
  assert.deepEqual(Array.from(tags.value), ['Alpha', 'Beta']);
  tags.clear();
  assert.equal(tags.checkValidity(), false);
  assert.equal(tags.reportValidity(), false);
  tags.remove();
});

await test('filter builder validates fields and emits structured changes', () => {
  const preconfigured = new O.UIFilterBuilder();
  preconfigured.rules = [{ field: 'status', operator: 'unknown', value: 'Queued' }];
  preconfigured.fields = [{ key: 'status', label: 'Status', operators: ['equals','contains'] }];
  assert.equal(preconfigured.rules[0].operator, 'equals', 'pre-connection rules are normalized when their field arrives');
  mount(preconfigured);
  assert.equal(preconfigured.addRule(), true);
  preconfigured.remove();

  const builder = new O.UIFilterBuilder();
  builder.fields = [{ key: 'status', label: 'Status', operators: ['equals','contains'] }, { key: 'owner', label: 'Owner' }];
  mount(builder);
  assert.equal(builder.addRule(), true);
  assert.deepEqual(JSON.parse(JSON.stringify(builder.rules)), [{ field: 'status', operator: 'equals', value: '' }]);
  assert.equal(builder.updateRule(0, { value: 'Active' }), true);
  builder.matchMode = 'any';
  assert.equal(builder.matchMode, 'any');
  assert.equal(builder.querySelectorAll('ui-select').length, 3, 'match mode, field, and operator use Omorphia custom selects');
  assert.equal(builder.querySelector('select'), null, 'the filter builder contains no native dropdowns');
  assert.ok(builder.querySelector('ui-input.ui-filter-builder__value'), 'filter values use the Omorphia input');
  const fieldSelect = builder.querySelectorAll('ui-select')[1];
  fieldSelect.choose(fieldSelect.options.find(option => option.value === 'owner'));
  assert.equal(builder.rules[0].field, 'owner', 'custom field selection updates the rule');
  assert.equal(d.activeElement, builder.querySelectorAll('ui-select')[1].trigger, 'focus remains on the field selector after its row rerenders');
  const operatorSelect = builder.querySelectorAll('ui-select')[2];
  operatorSelect.choose(operatorSelect.options.find(option => option.value === 'contains'));
  assert.equal(builder.rules[0].operator, 'contains', 'custom operator selection updates the rule');
  assert.equal(d.activeElement, builder.querySelectorAll('ui-select')[2].trigger, 'focus remains on the operator selector after its row rerenders');

  assert.equal(builder.removeRule(0), true);
  assert.throws(() => { builder.fields = [{ key: 'x' }, { key: 'x' }]; }, /unique/);
  builder.remove();
});

await test('code block escapes markup and delegates copy behavior', () => {
  const block = new O.UICodeBlock();
  block.setAttribute('line-numbers', '');
  block.language = 'js';
  block.value = 'const safe = "text"; // comment\nconst count = 42;';
  mount(block);
  assert.equal(block.code.querySelector('script'), null);
  assert.ok(block.code.querySelector('.ui-code-block__token--keyword'), 'JavaScript keywords are highlighted');
  assert.ok(block.code.querySelector('.ui-code-block__token--string'), 'strings are highlighted');
  assert.ok(block.code.querySelector('.ui-code-block__token--number'), 'numbers are highlighted');
  assert.ok(block.code.querySelector('.ui-code-block__token--comment'), 'comments are highlighted');
  assert.equal(block.code.querySelectorAll('.ui-code-block__line').length, 2);
  block.language = 'html';
  block.value = '<!-- comment starts\ncontinues -->\n<section data-value="safe">Content</section>';
  assert.equal(block.code.querySelectorAll('.ui-code-block__token--comment').length, 2, 'HTML comments remain highlighted across lines');
  assert.ok(block.code.querySelector('.ui-code-block__token--tag'), 'HTML tags are highlighted as escaped text');
  assert.equal(block.code.querySelector('section'), null, 'highlighting never creates executable markup');
  block.language = 'json';
  block.value = '{"return": true, "count": 42}';
  assert.ok(block.code.querySelector('.ui-code-block__token--property'), 'JSON keys are highlighted as properties');
  assert.ok(block.code.querySelector('.ui-code-block__token--literal'), 'JSON literals are highlighted');
  assert.equal(block.code.querySelector('.ui-code-block__token--keyword'), null, 'JSON is not parsed with JavaScript keyword rules');

  block.language = 'html';
  block.value = '<button data-state="ready" aria-label="Save">Save</button>';
  assert.ok(block.code.querySelector('.ui-code-block__token--tag'), 'HTML tag names are highlighted');
  assert.ok(block.code.querySelector('.ui-code-block__token--property'), 'HTML attributes are highlighted separately');
  assert.ok(block.code.querySelector('.ui-code-block__token--string'), 'HTML attribute values are highlighted as strings');
  assert.equal(block.code.querySelector('button'), null, 'HTML markup is still escaped');

  block.language = 'python';
  block.value = 'message = """first line\\nsecond line"""\\nreturn True';
  assert.ok(block.code.querySelectorAll('.ui-code-block__token--string').length >= 2, 'Python triple-quoted strings retain state across lines');
  assert.ok(block.code.querySelector('.ui-code-block__token--keyword'), 'Python keywords use the Python keyword set');

  block.language = 'rust';
  block.value = 'fn main() { let ready = true; }';
  assert.ok(block.code.querySelector('.ui-code-block__token--keyword'), 'additional language keyword sets are supported');

  block.language = 'unknown-language';
  block.value = 'const value = true;';
  assert.equal(block.code.querySelector('.ui-code-block__token--keyword'), null, 'unknown languages render as plain escaped text instead of JavaScript');

  block.language = 'js';
  block.value = 'const total = value - 1;';
  assert.ok(block.code.querySelector('.ui-code-block__token--operator'), 'operators receive their own syntax token');
  assert.equal(block.header.hidden, false);
  block.remove();
});

await test('diff viewer computes a bounded line-based diff', () => {
  const diff = new O.UIDiffViewer();
  diff.beforeText = 'first\nremove me\nlast';
  assert.equal(typeof diff.before, 'function', 'diff viewer preserves native Element.before()');
  diff.afterText = 'first\nadd me\nlast';
  assert.equal(typeof diff.after, 'function', 'diff viewer preserves native Element.after()');
  mount(diff);
  assert.equal(diff.root.querySelectorAll('.is-remove').length, 1);
  assert.equal(diff.root.querySelectorAll('.is-add').length, 1);
  assert.ok(diff.summary.textContent.includes('1 additions'));
  diff.setAttribute('max-lines', '1');
  diff.refresh();
  assert.ok(diff.root.textContent.includes('exceeds'));
  diff.remove();
});

await test('duration input accepts raw seconds and keeps invalid drafts out of forms', () => {
  const form = d.createElement('form');
  const duration = new O.UIDurationInput();
  form.append(duration);
  mount(form);
  assert.equal(duration.parseSeconds('90'), 90);
  assert.equal(duration.parseSeconds('01:30'), 90);
  assert.equal(duration.parseSeconds('1:02:03'), 3723);
  assert.equal(duration.parseSeconds('1:90'), null);
  duration.setAttribute('name', 'timeout');
  duration.input.value = 'broken';
  duration.onInput();
  assert.equal(duration.checkValidity(), false);
  assert.equal(duration.hiddenValue.name, '');
  assert.equal(duration.commit(), false);
  duration.input.value = '90';
  assert.equal(duration.commit(), true);
  assert.equal(duration.value, 90);
  assert.equal(duration.hiddenValue.name, 'timeout');

  duration.required = true;
  duration.value = 0;
  assert.equal(duration.checkValidity(), false, 'zero seconds remains invalid for a required duration');
  assert.equal(duration.commit(), false, 'committing zero cannot bypass required-duration validation');
  assert.equal(duration.reportValidity(), false);
  assert.equal(form.checkValidity(), false, 'required zero-duration values block native form submission');

  duration.required = false;
  duration.setAttribute('min', '30');
  duration.setAttribute('max', '120');
  duration.input.value = '10';
  duration.onInput();
  assert.equal(duration.checkValidity(), false, 'out-of-range drafts fail validation');
  assert.equal(duration.input.getAttribute('aria-invalid'), 'true');
  assert.equal(duration.hiddenValue.name, '', 'out-of-range drafts are never submitted');
  assert.equal(form.checkValidity(), false, 'out-of-range drafts fail native form validation');
  assert.equal(new w.FormData(form).has('timeout'), false, 'out-of-range drafts are excluded from FormData');
  assert.equal(duration.commit(), true, 'committing a syntactically valid duration clamps it to configured bounds');
  assert.equal(duration.value, 30);
  assert.equal(duration.hiddenValue.name, 'timeout');
  assert.deepEqual(new w.FormData(form).getAll('timeout'), ['30']);

  duration.setAttribute('min', '90');
  duration.setAttribute('max', '20');
  assert.equal(duration.checkValidity(), false, 'contradictory duration bounds are invalid');
  assert.throws(() => { duration.value = 60; }, /min and max/);
  form.remove();
});

await test('activity feed is bounded and rejects duplicate IDs', () => {
  const feed = new O.UIActivityFeed();
  feed.setAttribute('max-items', '2');
  mount(feed);
  assert.equal(feed.add({ id: 'a', title: 'Created', time: '09:00' }), true);
  assert.ok(feed.list.querySelector('.ui-activity-feed__marker ui-icon svg'), 'the default marker uses a bundled icon without a network request');
  assert.equal(feed.add({ id: 'a', title: 'Duplicate' }), false);
  feed.add({ id: 'b', title: 'Updated' });
  feed.add({ id: 'c', title: 'Published' });
  assert.deepEqual(Array.from(feed.items, (item) => item.id), ['b','c']);
  assert.equal(feed.removeItem('b'), true);
  assert.equal(typeof feed.remove, 'function', 'activity feed preserves native Element.remove()');
  assert.equal(feed.clear(), true);
  feed.remove();
});

await test('data table rejects duplicate and missing stable row keys before mutating data', () => {
  const table = new O.UIDataTable();
  table.setAttribute('row-key', 'id');
  table.columns = [{ key: 'name', label: 'Name' }];
  table.data = [{ id: 'one', name: 'One' }];
  assert.throws(() => { table.data = [{ id: 'dup' }, { id: 'dup' }]; }, /unique/);
  assert.equal(table.data.length, 1);
  assert.throws(() => { table.data = [{ name: 'missing' }]; }, /non-empty/);
  assert.equal(table.data.length, 1);
  assert.throws(() => { table.columns = [{ key: 'x' }, { key: 'x' }]; }, /unique/);
  table.setAttribute('page-size', '10000');
  mount(table);
  assert.equal(table.pageSize, 500, 'large page-size requests have a bounded DOM page');
  table.remove();
});

await test('tree normalization is cycle-safe and caps adversarial depth', () => {
  const tree = new O.UITreeView();
  let root = { id: 'n0', label: 'Node 0' }, node = root;
  for (let index = 1; index < 180; index++) { node.children = [{ id: 'n' + index, label: 'Node ' + index }]; node = node.children[0]; }
  tree.data = [root];
  assert.ok(tree.data[0]);
  assert.equal(tree.find('n179'), null, 'deep input is capped at the documented maximum depth');
  const cyclic = { id: 'cycle', label: 'Cycle' }; cyclic.children = [cyclic];
  assert.doesNotThrow(() => { tree.data = [cyclic]; });
  const wide = new O.UITreeView();
  wide.setAttribute('max-visible-nodes', '200');
  wide.data = Array.from({ length: 3000 }, (_, index) => ({ id: 'wide-' + index, label: 'Wide ' + index }));
  mount(wide);
  assert.equal(wide.visibleNodes().length, 200);
  assert.equal(wide.root.querySelectorAll('.ui-tree-row').length, 200);
  assert.ok(wide.root.textContent.includes('Visible item limit reached'));
  assert.equal(wide.data.length, 3000, 'the render limit does not discard source data');
  wide.remove();
});

await test('tour skips missing steps and ends when the active target is removed', async () => {
  const first = d.createElement('button'); first.id = 'tour-first'; d.body.append(first);
  const target = d.createElement('button'); target.id = 'tour-target'; d.body.append(target);
  const tour = mount(new O.UITour());
  tour.steps = [
    { selector: '#tour-does-not-exist', title: 'Skipped' },
    { selector: '#tour-target', title: 'Target' },
    { selector: '#tour-first', title: 'Last' }
  ];
  assert.equal(tour.start(), true);
  assert.equal(tour._index, 1);
  assert.equal(tour.target, target);
  target.remove();
  await tick(5);
  assert.equal(tour.open, false);
  first.remove();
  tour.remove();
});

await test('rich text sanitizer strips executable markup and preserves saved selection', () => {
  const editor = new O.UIRichTextEditor();
  editor.value = '<p onclick="alert(1)">safe <strong>text</strong></p><script>alert(1)</script><a href="javascript:alert(2)">bad link</a><a href="https://user:pass@example.test/">bad credentials</a>';
  mount(editor);
  assert.equal(editor.editor.querySelector('script'), null);
  assert.equal(editor.editor.querySelector('p').hasAttribute('onclick'), false);
  assert.equal(editor.editor.querySelectorAll('a').length, 0);
  assert.equal(editor.setLink('javascript:alert(1)'), false);
  const strongText = editor.editor.querySelector('strong').firstChild;
  const range = d.createRange(); range.selectNodeContents(strongText);
  const selection = d.getSelection(); selection.removeAllRanges(); selection.addRange(range);
  assert.equal(editor.saveSelection(), true);
  selection.removeAllRanges();
  const outside = d.createRange(); outside.selectNodeContents(d.body); selection.addRange(outside);
  const originalExec = d.execCommand;
  let restored = false;
  d.execCommand = () => { restored = editor.editor.contains(d.getSelection().anchorNode); return true; };
  assert.equal(editor.exec('bold'), true);
  assert.equal(restored, true, 'toolbar actions restore the selection saved inside the editor');
  d.execCommand = originalExec;
  const paste = new w.Event('paste', { bubbles: true, cancelable: true });
  Object.defineProperty(paste, 'clipboardData', { value: {
    getData(type) { return type === 'text/html' ? '<p>paste</p><img src=x onerror=alert(1)><script>bad()</script><a href="javascript:bad()">bad</a>' : 'paste'; }
  }});
  editor.editor.dispatchEvent(paste);
  assert.equal(editor.editor.querySelector('script'), null);
  assert.equal(editor.editor.querySelector('img'), null);
  assert.equal(editor.editor.querySelector('a[href^="javascript:"]'), null);
  editor.remove();
  assert.equal(editor._onSelectionChange, null);
  mount(editor);
  assert.equal(typeof editor._onSelectionChange, 'function', 'reconnecting restores the document selection observer');
  editor.remove();
});

console.log('\n' + passed + ' v2 component checks passed.');
dom.window.close();

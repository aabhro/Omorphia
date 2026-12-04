import { JSDOM } from 'jsdom';
import { readFileSync } from 'node:fs';
import { performance } from 'node:perf_hooks';
import assert from 'node:assert/strict';

const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));
const metrics = JSON.parse(readFileSync('dist/metrics.json', 'utf8'));
assert.equal(metrics.version, packageJson.version, 'bundle metrics use the current package version');
for (const entry of Object.values(metrics.files)) {
  assert.ok(entry.bytes > 0 && entry.gzip > 0 && entry.brotli > 0, 'bundle metrics contain compressed sizes');
  assert.ok(entry.gzip < entry.bytes && entry.brotli < entry.bytes, 'compressed assets are smaller than raw assets');
}

const dom = new JSDOM('<!doctype html><html data-ui-theme="dark"><body></body></html>', {
  runScripts: 'outside-only', pretendToBeVisual: true, url: 'http://localhost/'
});
const { window } = dom;
window.Element.prototype.scrollIntoView = () => {};
const start = performance.now();
window.eval(readFileSync('dist/omorphia.min.js', 'utf8'));
const startup = performance.now() - start;
assert.ok(window.Omorphia.UIChart && window.Omorphia.UICalendar && window.Omorphia.UIKanban, 'data widgets register in the production bundle');

const measure = (name, callback, ceiling = 5000) => {
  const before = performance.now();
  callback();
  const elapsed = performance.now() - before;
  assert.ok(elapsed < ceiling, name + ' exceeded its generous regression ceiling (' + elapsed.toFixed(1) + 'ms)');
  return Number(elapsed.toFixed(1));
};

const chartTime = measure('chart render', () => {
  const chart = window.document.createElement('ui-chart');
  chart.series = [{ key: 'first', label: 'First' }, { key: 'second', label: 'Second' }];
  chart.data = Array.from({ length: 1200 }, (_, index) => ({
    label: 'Point ' + index, first: Math.sin(index / 20) * 50 + 50, second: Math.cos(index / 23) * 30 + 30
  }));
  window.document.body.append(chart);
  assert.equal(chart.querySelectorAll('.ui-chart__series').length, 2);
  assert.equal(chart.querySelectorAll('.ui-chart__data tbody tr').length, 1200);
  assert.ok(chart.querySelector('.ui-chart__svg'));
  chart.remove();
});
const calendarTime = measure('calendar render', () => {
  const calendar = window.document.createElement('ui-calendar');
  calendar.value = '2027-01-15';
  window.document.body.append(calendar);
  assert.equal(calendar.querySelectorAll('[role="gridcell"]').length, 42);
  calendar.remove();
});
const kanbanTime = measure('Kanban render and move', () => {
  const board = window.document.createElement('ui-kanban');
  board.data = [
    { id: 'backlog', title: 'Backlog', items: Array.from({ length: 100 }, (_, index) => ({ id: 'card-' + index, title: 'Card ' + index })) },
    { id: 'done', title: 'Done', items: [] }
  ];
  window.document.body.append(board);
  assert.equal(board.querySelectorAll('[data-card-id]').length, 100);
  assert.equal(board.moveCard('card-0', 'done'), true);
  assert.equal(board.data[1].items[0].id, 'card-0');
  board.remove();
});
const reconnectTime = measure('repeated component mount/unmount', () => {
  const toolbar = window.document.createElement('ui-toolbar');
  toolbar.innerHTML = '<ui-button>One</ui-button><ui-button>Two</ui-button>';
  for (let index = 0; index < 30; index++) {
    window.document.body.append(toolbar);
    toolbar.remove();
  }
});

console.log(JSON.stringify({
  startupMs: Number(startup.toFixed(1)),
  chart1200RowsMs: chartTime,
  calendarRenderMs: calendarTime,
  kanban100CardsAndMoveMs: kanbanTime,
  toolbar30MountsMs: reconnectTime,
  cssBytes: metrics.files.css.bytes,
  javascriptBytes: metrics.files.javascript.bytes,
  moduleBytes: metrics.files.module.bytes
}, null, 2));
dom.window.close();

import { chromium, firefox, webkit } from 'playwright';
import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import assert from 'node:assert/strict';

const root = resolve(process.cwd());
const mime = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.svg':'image/svg+xml', '.json':'application/json', '.webp':'image/webp' };
const server = createServer((request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
  catch { response.writeHead(400).end(); return; }
  const file = resolve(root, '.' + pathname);
  if (file !== root && !file.startsWith(root + sep)) { response.writeHead(403).end(); return; }
  if (!existsSync(file)) { response.writeHead(404).end(); return; }
  response.writeHead(200, { 'content-type': mime[extname(file)] || 'application/octet-stream' });
  response.end(readFileSync(file));
});
await new Promise((resolvePromise) => server.listen(0, '127.0.0.1', resolvePromise));
const url = 'http://127.0.0.1:' + server.address().port + '/index.html';
const engines = [['Chromium', chromium], ['Firefox', firefox], ['WebKit', webkit]];

try {
  for (const [name, engine] of engines) {
    const browser = await engine.launch({ headless: true, ...(name === 'Chromium' ? { args: ['--no-sandbox'] } : {}) });
    const errors = [];
    try {
      const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.landing');
      await page.evaluate(() => {
        const root = document.createElement('div');
        root.id = 'v2-cross-browser-fixture';
        root.innerHTML = '<div id="cb-target" tabindex="0">Context target</div>' +
          '<ui-toolbar label="Formatting"><ui-button id="cb-bold">Bold</ui-button><ui-button id="cb-italic">Italic</ui-button></ui-toolbar>' +
          '<ui-context-menu id="cb-context" for="#cb-target"><ui-menu-item value="rename" label="Rename"></ui-menu-item></ui-context-menu>' +
          '<ui-navigation-menu id="cb-navigation"></ui-navigation-menu>' +
          '<ui-chart id="cb-chart" label="Activity"></ui-chart>' +
          '<ui-calendar id="cb-calendar" value="2027-01-10" min="2027-01-01" max="2027-01-31"></ui-calendar>' +
          '<ui-kanban id="cb-kanban"></ui-kanban>' +
          '<ui-shortcut shortcut="mod+shift+k"></ui-shortcut>';
        document.body.append(root);
        const nav = root.querySelector('#cb-navigation');
        nav.items = [{ label: 'Home', href: '/' }, { label: 'Group', children: [{ label: 'First', href: '/first' }] }];
        const chart = root.querySelector('#cb-chart');
        chart.series = [{ key: 'value', label: 'Value' }];
        chart.data = [{ label: 'A', value: 1 }, { label: 'B', value: 2 }, { label: 'C', value: 3 }];
        const kanban = root.querySelector('#cb-kanban');
        kanban.data = [{ id: 'todo', title: 'To do', items: [{ id: 'one', title: 'One' }] }, { id: 'done', title: 'Done', items: [] }];
      });
      const result = await page.evaluate(async () => {
        const root = document.querySelector('#v2-cross-browser-fixture');
        const toolbar = root.querySelector('ui-toolbar');
        const buttons = [...toolbar.querySelectorAll('button')];
        buttons[0].focus();
        buttons[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
        const toolbarMovesFocus = document.activeElement === buttons[1];

        const context = root.querySelector('#cb-context');
        const contextTarget = root.querySelector('#cb-target');
        context.openAt(60, 60, contextTarget);
        const contextOpens = context.open && context.panel.getAttribute('role') === 'menu';
        context.hide();

        const nav = root.querySelector('#cb-navigation');
        const navSafe = nav.querySelectorAll('nav a[href]').length === 2;

        const chart = root.querySelector('#cb-chart');
        const chartAccessible = !!chart.querySelector('svg[role="img"]') && !!chart.querySelector('table.ui-chart__data');

        const calendar = root.querySelector('#cb-calendar');
        const day = calendar.querySelector('[data-date="2027-01-10"]');
        day.focus();
        day.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
        const calendarMovesFocus = document.activeElement?.dataset?.date === '2027-01-11';

        const kanban = root.querySelector('#cb-kanban');
        const kanbanMoves = kanban.moveCard('one', 'done') && kanban.data[1].items[0]?.id === 'one';

        const shortcut = root.querySelector('ui-shortcut');
        return { toolbarMovesFocus, contextOpens, contextCloses: !context.open, navSafe, chartAccessible, calendarMovesFocus, kanbanMoves, shortcutLabel: shortcut.getAttribute('aria-label') };
      });
      assert.deepEqual(result, {
        toolbarMovesFocus: true, contextOpens: true, contextCloses: true, navSafe: true,
        chartAccessible: true, calendarMovesFocus: true, kanbanMoves: true, shortcutLabel: result.shortcutLabel
      }, name + ' component behavior');
      assert.match(result.shortcutLabel, /shift/i);
      assert.deepEqual(errors, [], name + ' has no uncaught browser exceptions');
      console.log('  ✓ ' + name + ' navigation and data interactions');
    } finally {
      await browser.close();
    }
  }
} finally {
  await new Promise((resolvePromise) => server.close(resolvePromise));
}
console.log('Cross-browser component checks passed.');

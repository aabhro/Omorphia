import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { createServer as createTcpServer } from 'node:net';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import assert from 'node:assert/strict';

const candidates = [process.env.CHROME_BIN, 'google-chrome', 'chromium', 'chromium-browser'].filter(Boolean);
const browser = candidates.find((candidate) => spawnSync(candidate, ['--version'], { stdio: 'ignore' }).status === 0);
if (!browser) throw new Error('A Chromium or Chrome binary is required. Set CHROME_BIN to its executable path.');

const profile = mkdtempSync(join(tmpdir(), 'omorphia-chrome-'));
const root = resolve(process.cwd());
const server = createServer((request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
  catch { response.writeHead(400).end('Bad request'); return; }
  const file = resolve(root, '.' + pathname);
  if (file !== root && !file.startsWith(root + sep)) { response.writeHead(403).end('Forbidden'); return; }
  if (!existsSync(file)) { response.writeHead(404).end('Not found'); return; }
  const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml' }[extname(file)] || 'application/octet-stream';
  response.writeHead(200, { 'content-type': mime, 'cache-control': 'no-store' });
  response.end(readFileSync(file));
});
await new Promise((resolvePromise) => server.listen(0, '127.0.0.1', resolvePromise));
const serverPort = server.address().port;
const pageUrl = `http://127.0.0.1:${serverPort}/tests/browser.html`;
const portProbe = createTcpServer();
await new Promise((resolvePromise, reject) => {
  portProbe.once('error', reject);
  portProbe.listen(0, '127.0.0.1', resolvePromise);
});
const debugPort = portProbe.address().port;
await new Promise((resolvePromise, reject) => portProbe.close((error) => error ? reject(error) : resolvePromise()));
let chromeStderr = '';
let spawnError = null;
const child = spawn(browser, [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
  '--no-first-run', '--no-default-browser-check', `--remote-debugging-port=${debugPort}`, '--remote-debugging-address=127.0.0.1',
  '--remote-allow-origins=*', `--user-data-dir=${profile}`, pageUrl
], { stdio: ['ignore', 'ignore', 'pipe'] });
child.stderr?.on('data', (chunk) => { chromeStderr = (chromeStderr + chunk.toString()).slice(-4000); });
child.on('error', (error) => { spawnError = error; });

let socket;
let sequence = 0;
const pending = new Map();
const runtimeErrors = [];
const delay = (ms) => new Promise((resolvePromise) => setTimeout(resolvePromise, ms));

try {
  let target;
  for (let i = 0; i < 400; i++) {
    const response = await fetch(`http://127.0.0.1:${debugPort}/json/list`).catch(() => null);
    const targets = response?.ok ? await response.json() : [];
    target = targets.find((entry) => entry.type === 'page');
    if (target?.webSocketDebuggerUrl) break;
    if (spawnError) throw new Error(`Chromium failed to start: ${spawnError.message}`);
    if (child.exitCode !== null || child.signalCode !== null) {
      throw new Error(`Chromium exited before exposing DevTools (exit code ${child.exitCode}, signal ${child.signalCode}). ${chromeStderr}`);
    }
    await delay(50);
  }
  assert.ok(target?.webSocketDebuggerUrl, `Chromium exposes a DevTools page target on reserved ephemeral port ${debugPort}. ${chromeStderr}`);

  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolvePromise, reject) => {
    socket.addEventListener('open', resolvePromise, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (message.method === 'Runtime.exceptionThrown') runtimeErrors.push(message.params.exceptionDetails.text || 'Uncaught browser exception');
    if (message.id && pending.has(message.id)) {
      const { resolve: resolvePending, reject: rejectPending } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) rejectPending(new Error(message.error.message));
      else resolvePending(message.result);
    }
  });

  const send = (method, params = {}) => new Promise((resolvePromise, reject) => {
    const id = ++sequence;
    pending.set(id, { resolve: resolvePromise, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => {
    const response = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (response.exceptionDetails) {
      const details = response.exceptionDetails;
      const description = details.exception?.description || details.exception?.value || details.text || 'Browser evaluation failed';
      throw new Error(String(description));
    }
    return response.result?.value;
  };
  const waitFor = async (expression, description) => {
    for (let i = 0; i < 100; i++) {
      const value = await evaluate(expression);
      if (value) return value;
      await delay(50);
    }
    throw new Error(`Timed out: ${description}`);
  };
  const center = async (selector) => evaluate(`(async () => {
    const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) throw new Error('Missing element: ' + ${JSON.stringify(selector)});
    const list = el.closest?.('.ui-time-list');
    if (list) {
      list.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
      const listRect = list.getBoundingClientRect(), itemRect = el.getBoundingClientRect();
      if (itemRect.top < listRect.top) list.scrollTop -= listRect.top - itemRect.top;
      else if (itemRect.bottom > listRect.bottom) list.scrollTop += itemRect.bottom - listRect.bottom;
    } else el.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) throw new Error('Element has no hit area: ' + ${JSON.stringify(selector)});
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  })()`);
  const click = async (selector) => {
    const point = await center(selector);
    const hit = await evaluate(`(() => {
      const el = document.elementFromPoint(${point.x}, ${point.y});
      const target = document.querySelector(${JSON.stringify(selector)});
      const rect = target?.getBoundingClientRect();
      const list = target?.closest?.('.ui-time-list'), panel = target?.closest?.('.ui-time-panel');
      const listRect = list?.getBoundingClientRect(), panelRect = panel?.getBoundingClientRect();
      return { hit: el ? { tag: el.localName, id: el.id, className: String(el.className || ''), target: Boolean(el.matches(${JSON.stringify(selector)}) || el.closest?.(${JSON.stringify(selector)})) } : null,
        point: { x: ${point.x}, y: ${point.y} }, viewport: { width: innerWidth, height: innerHeight },
        rect: rect ? { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom, width: rect.width, height: rect.height } : null,
        list: listRect ? { left: listRect.left, top: listRect.top, right: listRect.right, bottom: listRect.bottom, height: listRect.height, scrollTop: list.scrollTop, clientHeight: list.clientHeight } : null,
        panel: panelRect ? { left: panelRect.left, top: panelRect.top, right: panelRect.right, bottom: panelRect.bottom, height: panelRect.height } : null };
    })()`);
    assert.ok(hit?.hit?.target, `Real browser hit-testing reaches ${selector}; got ${JSON.stringify(hit)}`);
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: point.x, y: point.y, button: 'left', clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: point.x, y: point.y, button: 'left', clickCount: 1 });
    await delay(220);
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Page.navigate', { url: pageUrl });
  await waitFor(`document.documentElement.dataset.browserReady === 'true' && document.querySelector('#region-test .ui-select-trigger') && document.querySelector('#date-test .ui-date-trigger') && document.querySelector('#time-test .ui-time-trigger')`, 'fixture custom elements and bundle initialize');


  const nativeFormData = await evaluate(`(() => {
    const form = document.createElement('form');
    form.innerHTML = '<ui-select name="region" value="fra"><ui-option value="fra">Frankfurt</ui-option></ui-select><ui-date-picker name="release" value="2026-12-01"></ui-date-picker>';
    const fieldset = document.createElement('fieldset'); fieldset.disabled = true;
    fieldset.innerHTML = '<legend><ui-input name="legend" value="allowed"></ui-input></legend><ui-input name="blocked" value="excluded"></ui-input>';
    form.append(fieldset); let seen = null;
    form.addEventListener('formdata', event => { seen = Array.from(event.formData.entries()); event.formData.append('listener', 'fired'); });
    document.body.append(form); const data = new FormData(form);
    const result = { entries: Array.from(data.entries()), seen }; form.remove(); return result;
  })()`);
  assert.ok(nativeFormData.entries.some(([key,value])=>key==='region'&&value==='fra'), 'composite select native serialization');
  assert.ok(nativeFormData.entries.some(([key,value])=>key==='release'&&value==='2026-12-01'), 'date picker native serialization');
  assert.ok(nativeFormData.entries.some(([key,value])=>key==='legend'&&value==='allowed'), 'first legend exception');
  assert.equal(nativeFormData.entries.some(([key])=>key==='blocked'), false, 'disabled fieldset descendants are excluded');
  assert.ok(nativeFormData.entries.some(([key,value])=>key==='listener'&&value==='fired'), 'formdata listener can extend submission');
  assert.ok(nativeFormData.seen.some(([key,value])=>key==='region'&&value==='fra'), 'formdata fires after native field construction');
  console.log('  ✓ native formdata event and disabled-fieldset boundaries');

  await click('#choice-email .ui-choice-control');
  assert.equal(await evaluate(`document.querySelector('#choice-email').checked`), true, 'checkbox responds to pointer activation');
  assert.notEqual(await evaluate(`getComputedStyle(document.querySelector('#choice-email').indicator).backgroundColor`), 'rgba(0, 0, 0, 0)', 'checked checkbox indicator has a visible fill');
  await click('#choice-weekly .ui-choice-label');
  assert.equal(await evaluate(`document.querySelector('#choice-weekly').checked && document.querySelector('#choice-email').checked`), true, 'checkbox choices remain independent');
  await click('#choice-team .ui-choice-control');
  assert.equal(await evaluate(`document.querySelector('#choice-team').checked && !document.querySelector('#choice-starter').checked`), true, 'radio choices update their group');
  assert.notEqual(await evaluate(`getComputedStyle(document.querySelector('#choice-team').indicator).backgroundColor`), 'rgba(0, 0, 0, 0)', 'checked radio indicator has a visible fill');
  console.log('  ✓ checkbox and radio choices respond to pointer input');

  await click('#region-test .ui-select-trigger');
  await waitFor(`document.querySelector('#region-test').popoverElement.open`, 'region select opens');
  await waitFor(`document.querySelector('.ui-select-option[data-ui-option-index="0"]')`, 'region options render in the portalled panel');
  const regionOptionColor = 'getComputedStyle(document.querySelector(".ui-select-option")).color';
  await evaluate("Omorphia.theme.set('light')");

  await delay(220);
  assert.equal(await evaluate(regionOptionColor), 'rgb(10, 10, 10)', 'an open select option follows the light theme after its color transition');
  await evaluate("Omorphia.theme.set('dark')");
  await delay(220);
  assert.equal(await evaluate(regionOptionColor), 'rgb(245, 245, 245)', 'an open select option switches back to dark after its color transition');
  console.log('  ✓ open floating surfaces switch light and dark themes');


  const regionMode = await evaluate(`document.querySelector('#region-test').popoverElement.panel._uiFloatMode`);
  await click('.ui-select-option[data-ui-option-index="0"]');
  await waitFor(`document.querySelector('#region-test').value === 'fra'`, 'region option selection updates the value');
  assert.equal(await evaluate(`document.querySelector('#region-test').formFields.querySelector('input')?.value`), 'fra');
  console.log(`  ✓ region picker opens and selects by pointer (${regionMode})`);

  await click('#layer-outer > button');
  await waitFor(`document.querySelector('#layer-outer').open`, 'outer layered panel opens');
  await evaluate("Omorphia.theme.set('light')");
  await delay(220);
  assert.equal(await evaluate(`getComputedStyle(document.querySelector('#layer-outer').panel).backgroundColor`), 'rgb(250, 250, 250)', 'outer panel uses the light surface');
  await click('#layer-inner > button');
  await waitFor(`document.querySelector('#layer-inner').open`, 'nested layered panel opens');
  await delay(220);
  assert.equal(await evaluate(`getComputedStyle(document.querySelector('#layer-inner').panel).backgroundColor`), 'rgb(250, 250, 250)', 'nested panel inherits the light surface');
  await evaluate("Omorphia.theme.set('dark')");
  await delay(220);
  assert.equal(await evaluate(`getComputedStyle(document.querySelector('#layer-outer').panel).backgroundColor`), 'rgb(10, 10, 10)', 'outer panel switches back to dark');
  assert.equal(await evaluate(`getComputedStyle(document.querySelector('#layer-inner').panel).backgroundColor`), 'rgb(10, 10, 10)', 'nested panel switches back to dark');
  await evaluate("document.querySelector('#layer-inner').hide(); document.querySelector('#layer-outer').hide()");
  await delay(240);
  console.log('  ✓ nested floating panels follow light and dark themes');

  await click('#date-test .ui-date-trigger');
  await waitFor(`document.querySelector('#date-test').open`, 'date picker opens');
  await waitFor(`document.querySelector('.ui-calendar-day[data-date="2026-11-21"]')`, 'calendar days render in the portalled panel');
  const dateMode = await evaluate(`document.querySelector('#date-test').popoverElement.panel._uiFloatMode`);
  await click('.ui-calendar-day[data-date="2026-11-21"]');
  await waitFor(`document.querySelector('#date-test').value === '2026-11-21'`, 'date cell selection updates the value');
  assert.equal(await evaluate(`document.querySelector('#date-test').hiddenValue.value`), '2026-11-21');
  console.log(`  ✓ date picker opens and selects by pointer (${dateMode})`);
  await click('#date-test .ui-date-trigger');
  await click('.ui-calendar-nav[aria-label="Next month"]');
  assert.match(await evaluate(`document.querySelector('#date-test').monthLabel.textContent`), /December 2026/, 'next-month navigation changes the visible month');
  assert.equal(await evaluate(`document.querySelector('#date-test').next.disabled`), true, 'the calendar stops at its configured maximum month');
  await evaluate(`document.querySelector('#date-test').value = '2026-03-31'`);
  assert.match(await evaluate(`document.querySelector('#date-test').monthLabel.textContent`), /March 2026/, 'external value changes update the visible month');
  await evaluate(`(() => {
    const picker = document.querySelector('#date-test');
    const day = picker.days.querySelector('[data-date="2026-03-31"]');
    day.focus();
    day.dispatchEvent(new KeyboardEvent('keydown', { key: 'PageUp', bubbles: true, cancelable: true }));
  })()`);
  assert.equal(await evaluate(`document.activeElement.dataset.date`), '2026-02-28', 'Page Up clamps at February instead of overflowing into March');
  await evaluate(`document.querySelector('#date-test').value = '2026-12-31'`);
  await evaluate(`(() => {
    const picker = document.querySelector('#date-test');
    const day = picker.days.querySelector('[data-date="2026-12-31"]');
    day.focus();
    day.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
  })()`);
  assert.equal(await evaluate(`document.activeElement.dataset.date`), '2026-12-31', 'keyboard focus stays on the last allowed date');
  await evaluate(`document.querySelector('#date-test').hide()`);
  console.log('  ✓ date picker month navigation, external values and keyboard limits');


  await click('#time-test .ui-time-trigger');
  await waitFor(`document.querySelector('#time-test').open`, 'time picker opens');
  await waitFor(`document.querySelector('.ui-time-dial[role="slider"]')`, 'analog time dial renders in the portalled panel');
  const timeGeometry = await evaluate(`(() => {
    const panel = document.querySelector('#time-test').popoverElement.panel.getBoundingClientRect();
    const dial = document.querySelector('#time-test').dial.getBoundingClientRect();
    return { panelBottom: panel.bottom, dialBottom: dial.bottom, dialHeight: dial.height, dialWidth: dial.width,
      left: dial.left, top: dial.top, centerX: dial.left + dial.width / 2, centerY: dial.top + dial.height / 2 };
  })()`);
  assert.ok(timeGeometry.dialHeight > 180 && Math.abs(timeGeometry.dialWidth - timeGeometry.dialHeight) < 1, 'analog dial is circular and has a usable hit area');
  assert.ok(timeGeometry.dialBottom <= timeGeometry.panelBottom - 5, 'analog dial stays inside the available floating panel height: ' + JSON.stringify(timeGeometry));
  const timeMode = await evaluate(`document.querySelector('#time-test').popoverElement.panel._uiFloatMode`);
  const hourPoint = { x: timeGeometry.centerX + 79, y: timeGeometry.centerY - 46 };
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: hourPoint.x, y: hourPoint.y });
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: hourPoint.x, y: hourPoint.y, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: hourPoint.x, y: hourPoint.y, button: 'left', clickCount: 1 });
  await waitFor(`document.querySelector('#time-test')._dialPart === 'minute'`, 'hour selection advances to the minute dial');
  const minuteY = timeGeometry.centerY;
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: timeGeometry.centerX + 88, y: minuteY });
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: timeGeometry.centerX + 88, y: minuteY, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: timeGeometry.centerX - 88, y: minuteY, button: 'left' });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: timeGeometry.centerX - 88, y: minuteY, button: 'left', clickCount: 1 });
  await waitFor(`document.querySelector('#time-test').value === '14:45'`, 'dragging the analog dial selects 45 minutes');
  assert.equal(await evaluate(`document.querySelector('#time-test').hiddenValue.value`), '14:45');
  assert.equal(await evaluate(`document.querySelector('#time-test').input.value`), '2:45 PM');
  console.log(`  ✓ time picker opens and selects by analog drag (${timeMode})`);

  await evaluate(`(() => {
    const input = document.querySelector('#time-test').input;
    input.value = '3:45 PM';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  })()`);
  await waitFor(`document.querySelector('#time-test').value === '15:45'`, 'typed time updates the value');
  assert.equal(await evaluate(`document.querySelector('#time-test').hiddenValue.value`), '15:45');
  await evaluate(`document.querySelector('#time-test').hide()`);
  await delay(240);
  console.log('  ✓ time picker accepts typed 12-hour values');

  await evaluate(`(() => {
    const targetA = document.createElement('div');
    targetA.id = 'tour-target-a';
    targetA.textContent = 'First tour target';
    targetA.style.cssText = 'min-height:44px;padding:12px;background:var(--ui-surface-2)';
    const host = document.createElement('div');
    host.id = 'tour-host';
    host.style.cssText = 'contain:layout style;position:relative;min-height:24px';
    const spacer = document.createElement('div');
    spacer.style.height = '1200px';
    const targetB = document.createElement('div');
    targetB.id = 'tour-target-b';
    targetB.textContent = 'Second tour target';
    targetB.style.cssText = 'min-height:44px;padding:12px;background:var(--ui-surface-2)';
    const endSpacer = document.createElement('div');
    endSpacer.style.height = '600px';
    const tour = document.createElement('ui-tour');
    tour.id = 'tour-test';
    host.append(tour);
    document.body.append(targetA, host, spacer, targetB, endSpacer);
    tour.steps = [
      { selector: '#tour-target-a', title: 'First target', description: 'Start here.' },
      { selector: '#tour-target-b', title: 'Second target', description: 'Continue here.' }
    ];
    return tour.start();
  })()`);
  await waitFor(`(() => {
    const r = document.querySelector('#tour-target-a').getBoundingClientRect();
    return Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) < 80;
  })()`, 'tour scrolls its first target into a useful viewport position');
  const firstTourState = await evaluate(`(() => {
    const layer = document.querySelector('.ui-tour-layer');
    const target = document.querySelector('#tour-target-a');
    const layerRect = layer.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const hit = document.elementFromPoint(targetRect.left + targetRect.width / 2, targetRect.top + targetRect.height / 2);
    const topPart = layer.querySelector('.ui-tour-scrim-part--top');
    return {
      portal: layer.parentElement === document.body,
      viewport: layerRect.top === 0 && layerRect.left === 0 &&
        Math.abs(layerRect.width - document.documentElement.clientWidth) < 1 &&
        Math.abs(layerRect.height - document.documentElement.clientHeight) < 1,
      targetClickable: hit === target || target.contains(hit),
      cutoutAligned: Math.abs(parseFloat(topPart.style.height) - Math.max(0, targetRect.top - 8)) < 1
    };
  })()`);
  assert.equal(firstTourState.portal, true, 'tour overlay escapes a layout-contained host');
  assert.equal(firstTourState.viewport, true, 'tour overlay covers the viewport rather than its host');
  assert.equal(firstTourState.targetClickable, true, 'spotlight leaves the target interactive');
  assert.equal(firstTourState.cutoutAligned, true, 'scrim cutout follows the target during scrolling');
  await evaluate(`document.querySelector('#tour-test').nextStep()`);
  await waitFor(`(() => {
    const r = document.querySelector('#tour-target-b').getBoundingClientRect();
    return Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) < 80;
  })()`, 'tour scrolls to the next target instead of drifting');
  const secondTourState = await evaluate(`(() => {
    const layer = document.querySelector('.ui-tour-layer');
    const panel = document.querySelector('.ui-tour-panel').getBoundingClientRect();
    const target = document.querySelector('#tour-target-b');
    const rect = target.getBoundingClientRect();
    const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    return {
      portal: layer.parentElement === document.body,
      panelInViewport: panel.top >= 0 && panel.bottom <= innerHeight,
      targetClickable: hit === target || target.contains(hit),
      title: document.querySelector('.ui-tour-title').textContent
    };
  })()`);
  assert.equal(secondTourState.portal, true, 'tour remains viewport-rooted on later steps');
  assert.equal(secondTourState.panelInViewport, true, 'tour tooltip stays within the viewport');
  assert.equal(secondTourState.targetClickable, true, 'later spotlight targets remain interactive');
  assert.equal(secondTourState.title, 'Second target');
  const tourCleanup = await evaluate(`(() => {
    const tour = document.querySelector('#tour-test');
    const target = document.querySelector('#tour-target-b');
    tour.end('test');
    return !document.querySelector('.ui-tour-layer') && !target.classList.contains('ui-tour-target') && !target.hasAttribute('aria-describedby');
  })()`);
  assert.equal(tourCleanup, true, 'tour removes its portal and restores the target on close');
  console.log('  ✓ guided tour stays viewport-aligned through contained layout and multi-step scrolling');

  assert.deepEqual(runtimeErrors, [], `No uncaught browser errors: ${runtimeErrors.join('; ')}`);
  console.log('Browser interaction checks passed.');
} finally {
  try { socket?.close(); } catch {}
  child.kill('SIGTERM');
  await delay(150);
  await new Promise((resolvePromise) => server.close(resolvePromise));
  rmSync(profile, { recursive: true, force: true });
}

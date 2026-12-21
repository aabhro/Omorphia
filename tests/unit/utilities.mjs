import assert from 'node:assert/strict';
import {parseDate,isoDate,shiftMonth,isDateWithinBounds,clampDateToBounds} from '../../src/js/core/date.js';
import {createLifecycleScope} from '../../src/js/core/lifecycle.js';
import {emit} from '../../src/js/core/dom.js';
import {getFocusable,focusFirst,restoreFocus} from '../../src/js/core/focus.js';
import {JSDOM} from 'jsdom';
import {parseTime,parseTypedTime,normalizeTimeStep,formatTime} from '../../src/js/core/time.js';
assert.equal(parseDate('2026-02-29'),null);assert.equal(isoDate(parseDate('2024-02-29')),'2024-02-29');assert.equal(isoDate(shiftMonth(parseDate('2026-03-31'),-1)),'2026-02-28');
assert.equal(isDateWithinBounds(parseDate('2026-11-10'),'2026-11-10','2026-11-20'),true);assert.equal(isDateWithinBounds(parseDate('2026-11-21'),'2026-11-10','2026-11-20'),false);assert.equal(isDateWithinBounds(parseDate('2026-11-15'),'2026-11-20','2026-11-10'),false);
assert.equal(isoDate(clampDateToBounds(parseDate('2026-11-01'),'2026-11-10','2026-11-20')),'2026-11-10');assert.equal(clampDateToBounds(parseDate('2026-11-15'),'2026-11-20','2026-11-10'),null);
assert.deepEqual(parseTime('23:59'),{hour:23,minute:59});assert.equal(parseTime('24:00'),null);assert.deepEqual(parseTypedTime('3:45 PM'),{hour:15,minute:45});assert.deepEqual(parseTypedTime('12:00 AM'),{hour:0,minute:0});assert.equal(parseTypedTime('13:00 PM'),null);assert.equal(normalizeTimeStep('7.5'),5);assert.equal(normalizeTimeStep('15'),15);assert.equal(formatTime({hour:0,minute:5},true),'12:05 AM');

// Public events bubble through the composed tree and preserve their cancellation contract.
const eventHost = new EventTarget();
let received = null;
eventHost.addEventListener('ui-change', (event) => { received = event; });
const changeEvent = emit(eventHost, 'ui-change', { value: 'saved' }, true);
assert.equal(changeEvent.bubbles, true);
assert.equal(changeEvent.composed, true);
assert.equal(changeEvent.cancelable, true);
assert.deepEqual(received.detail, { value: 'saved' });
received.preventDefault();
assert.equal(changeEvent.defaultPrevented, true);


// Lifecycle cleanup owns every registered resource and is safe to clear repeatedly.
const scope = createLifecycleScope();
const target = new EventTarget();
let calls = 0;
scope.listen(target, 'ping', () => calls++);
target.dispatchEvent(new Event('ping'));
assert.equal(calls, 1);
let disconnected = 0;
scope.observe({disconnect(){ disconnected++; }});
const controller = scope.controller();
assert.equal(controller.signal.aborted, false);
scope.clear();
scope.clear();
target.dispatchEvent(new Event('ping'));
assert.equal(calls, 1);
assert.equal(disconnected, 1);
assert.equal(controller.signal.aborted, true);
assert.equal(scope.disposed, true);
assert.equal(scope.size, 0);
let timerCalls = 0;
const timerScope = createLifecycleScope();
timerScope.timeout(() => timerCalls++, 5);
timerScope.interval(() => timerCalls++, 5);
timerScope.frame(() => timerCalls++);
timerScope.clear();
await new Promise((resolve) => setTimeout(resolve, 30));
assert.equal(timerCalls, 0, 'clearing a scope cancels pending timers and animation frames');
let lateCalls = 0;
scope.listen(target, 'late', () => lateCalls++);
target.dispatchEvent(new Event('late'));
assert.equal(lateCalls, 0);

// Focus helpers ignore hidden, disabled, inert, and aria-hidden controls.
const dom = new JSDOM('<main><button id="first">First</button><button disabled>Disabled</button><section hidden><button>Hidden</button></section><button id="last">Last</button></main>');
const main = dom.window.document.querySelector('main');
for (const element of main.querySelectorAll('button')) element.getClientRects = () => element.disabled || element.closest('[hidden]') ? [] : [{}];
const focusable = getFocusable(main);
assert.deepEqual(focusable.map((element) => element.id), ['first', 'last']);
assert.equal(focusFirst(main), true);
assert.equal(dom.window.document.activeElement.id, 'first');
const detached = dom.window.document.createElement('button');
assert.equal(restoreFocus(detached), false);
assert.equal(restoreFocus(main.querySelector('#last')), true);
assert.equal(dom.window.document.activeElement.id, 'last');
dom.window.close();

console.log('Date, time, lifecycle, and focus utility checks passed.');

import { JSDOM } from 'jsdom';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const dom = new JSDOM('<!doctype html><html data-ui-theme="dark"><body></body></html>', {
  runScripts: 'outside-only', pretendToBeVisual: true, url: 'http://localhost/'
});
const { window } = dom, document = window.document;
const tick = () => new Promise((resolve) => window.setTimeout(resolve, 0));
window.Element.prototype.scrollIntoView = () => {};
window.Element.prototype.getClientRects = () => [{ width: 1, height: 1 }];
window.eval(readFileSync('dist/omorphia.min.js', 'utf8'));


const dropdown = document.createElement('ui-dropdown');
const menuTrigger = document.createElement('ui-button');
menuTrigger.slot = 'trigger';
menuTrigger.textContent = 'Actions';
dropdown.append(menuTrigger);
const dropdownItem = document.createElement('ui-menu-item');
dropdownItem.setAttribute('label', 'Open');
dropdown.append(dropdownItem);
document.body.append(dropdown);
assert.equal(menuTrigger.button.getAttribute('aria-haspopup'), 'menu');
assert.equal(menuTrigger.button.getAttribute('aria-expanded'), 'false');
dropdown.show();
assert.equal(dropdown.panel.getAttribute('role'), 'menu');
assert.equal(document.activeElement, dropdownItem);
dropdown.hide();
assert.equal(menuTrigger.button.getAttribute('aria-expanded'), 'false');

const tabs = document.createElement('ui-tabs');
tabs.setAttribute('label', 'Workspace tabs');
tabs.setAttribute('value', 'overview');
tabs.innerHTML = '<ui-tab value="overview" label="Overview">Overview panel</ui-tab><ui-tab value="activity" label="Activity">Activity panel</ui-tab>';
document.body.append(tabs);
assert.equal(tabs.list.getAttribute('role'), 'tablist');
assert.equal(tabs.list.getAttribute('aria-label'), 'Workspace tabs');
assert.equal(tabs.btns[0].getAttribute('role'), 'tab');
assert.equal(tabs.btns[0].getAttribute('aria-selected'), 'true');
assert.equal(tabs.btns[0].tabIndex, 0);
assert.equal(tabs.tabs[0].getAttribute('role'), 'tabpanel');
assert.equal(tabs.tabs[0].getAttribute('aria-labelledby'), tabs.btns[0].id);
tabs.btns[0].focus();
tabs.list.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
assert.equal(tabs.value, 'activity');
assert.equal(tabs.btns[1].getAttribute('aria-selected'), 'true');

const toolbar = document.createElement('ui-toolbar');
toolbar.setAttribute('label', 'Formatting');
toolbar.innerHTML = '<ui-button>Bold</ui-button><ui-button>Italic</ui-button>';
document.body.append(toolbar);
await tick();
assert.equal(toolbar.getAttribute('role'), 'toolbar');
assert.equal(toolbar.getAttribute('aria-label'), 'Formatting');
assert.equal(toolbar.querySelectorAll('button[tabindex="0"]').length, 1);

const target = document.createElement('div');
target.id = 'context-accessibility-target';
document.body.append(target);
const context = document.createElement('ui-context-menu');
context.setAttribute('for', '#context-accessibility-target');
context.innerHTML = '<ui-menu-item label="Open"></ui-menu-item>';
document.body.append(context);
assert.equal(target.getAttribute('aria-haspopup'), 'menu');
assert.equal(target.getAttribute('aria-controls'), context.panel.id);
context.openAt(10, 10, target);
assert.equal(context.panel.getAttribute('role'), 'menu');
context.hide();

const menubar = document.createElement('ui-menubar');
menubar.setAttribute('label', 'Application');
menubar.innerHTML = '<ui-button>File</ui-button><ui-button>Edit</ui-button>';
document.body.append(menubar);
assert.equal(menubar.getAttribute('role'), 'menubar');
assert.equal(menubar.getAttribute('aria-label'), 'Application');

const navigation = document.createElement('ui-navigation-menu');
navigation.items = [{ label: 'Home', href: '/' }, { label: 'Projects', children: [{ label: 'Active', href: '/active' }] }];
document.body.append(navigation);
assert.equal(navigation.querySelector('nav')?.getAttribute('aria-label'), 'Primary navigation');
assert.equal(navigation.querySelectorAll('ul').length, 2);
assert.equal(navigation.querySelectorAll('a[href]').length, 2);
assert.equal(navigation.querySelector('button')?.getAttribute('aria-expanded'), 'false');

const shortcut = document.createElement('ui-shortcut');
shortcut.shortcut = 'ctrl+shift+p';
document.body.append(shortcut);
assert.equal(shortcut.getAttribute('role'), 'img');
assert.equal(shortcut.getAttribute('aria-label'), 'Ctrl Shift P');

const calendar = document.createElement('ui-calendar');
calendar.value = '2027-01-10';
document.body.append(calendar);
assert.equal(calendar.getAttribute('role'), 'group');
assert.equal(calendar.querySelector('.ui-calendar__grid')?.getAttribute('role'), 'grid');
assert.equal(calendar.querySelectorAll('[role="gridcell"]').length, 42);
assert.equal(calendar.querySelectorAll('[data-date][tabindex="0"]').length, 1);

const kanban = document.createElement('ui-kanban');
kanban.data = [{ id: 'todo', title: 'To do', items: [{ id: 'task', title: 'Review' }] }];
document.body.append(kanban);
assert.equal(kanban.getAttribute('role'), 'region');
assert.equal(kanban.querySelector('[role="list"]')?.getAttribute('aria-label'), 'To do');
assert.equal(kanban.querySelector('[role="listitem"] h4')?.textContent, 'Review');
assert.ok(kanban.querySelector('[data-kanban-action="right"]')?.getAttribute('aria-label')?.includes('Review'));

const authEmail = document.createElement('ui-auth-email');
authEmail.setAttribute('label', 'Work email');
document.body.append(authEmail);
assert.equal(authEmail.labelNode.htmlFor, authEmail.input.id);
assert.equal(authEmail.input.type, 'email');
assert.equal(authEmail.status.getAttribute('aria-live'), 'polite');

const authUsername = document.createElement('ui-auth-username');
document.body.append(authUsername);
assert.equal(authUsername.labelNode.htmlFor, authUsername.input.id);
assert.equal(authUsername.input.getAttribute('aria-label'), 'Username');
assert.equal(authUsername.status.getAttribute('aria-live'), 'polite');

const authVerification = document.createElement('ui-auth-verification');
document.body.append(authVerification);
assert.equal(authVerification.code.group.getAttribute('role'), 'group');
assert.equal(authVerification.code.group.getAttribute('aria-label'), 'One-time verification code');
assert.equal(authVerification.status.getAttribute('aria-live'), 'polite');
assert.ok(authVerification.verify.button.getAttribute('type') === 'button');

const outsideDrawer = document.createElement('button');
document.body.append(outsideDrawer);
const drawer = document.createElement('ui-drawer');
drawer.innerHTML = '<ui-button>First control</ui-button><ui-button>Last control</ui-button>';
document.body.append(drawer);
drawer.show();
assert.equal(outsideDrawer.inert, true, 'background content is inert while the drawer is open');
await tick();
const drawerButtons = [...drawer.panel.querySelectorAll('button')];
assert.ok(drawerButtons.length >= 3, 'drawer includes its close button and inner component buttons');
drawerButtons.at(-1).focus();
const tabForward = new window.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
drawerButtons.at(-1).dispatchEvent(tabForward);
assert.equal(tabForward.defaultPrevented, true, 'Tab is trapped at the last focusable descendant');
assert.equal(document.activeElement, drawerButtons[0], 'Tab wraps to the first focusable descendant');
const tabBackward = new window.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
drawerButtons[0].dispatchEvent(tabBackward);
assert.equal(tabBackward.defaultPrevented, true, 'Shift+Tab is trapped at the first focusable descendant');
assert.equal(document.activeElement, drawerButtons.at(-1), 'Shift+Tab wraps to the final focusable descendant');
drawer.remove();
assert.equal(outsideDrawer.inert, false, 'background inert state is restored when the drawer disconnects');
outsideDrawer.remove();

const persistentModal = document.createElement('ui-modal');
persistentModal.setAttribute('persistent', '');
document.body.append(persistentModal);
persistentModal.show();
const cancel = new window.Event('cancel', { bubbles: false, cancelable: true });
persistentModal.dialog.dispatchEvent(cancel);
assert.equal(cancel.defaultPrevented, true, 'native dialog cancellation is intercepted');
assert.equal(persistentModal.open, true, 'persistent modal remains open after Escape/cancel');
const preventClose = (event) => event.preventDefault();
persistentModal.addEventListener('ui-before-close', preventClose);
persistentModal.close('cancelled');
assert.equal(persistentModal.open, true, 'a canceled close leaves the native dialog open');
assert.equal(persistentModal.hasAttribute('open'), true, 'a canceled close restores the open attribute');
persistentModal.remove();

const confirmPromise = window.Omorphia.confirm({ title: 'External removal' });
await tick();
const externalConfirm = document.querySelector('ui-modal');
assert.ok(externalConfirm?.open, 'confirm opens its modal synchronously after connecting');
externalConfirm.remove();
assert.equal(await confirmPromise, false, 'removing a confirm modal externally resolves its promise as canceled');

const editor = document.createElement('ui-rich-text-editor');
editor.value = '<p>safe text</p><svg><script>alert(1)</script><style>bad</style></svg><math><mi>x</mi></math><a href="javascript:alert(1)">unsafe link</a>';
document.body.append(editor);
assert.match(editor.value, /safe text/);
assert.doesNotMatch(editor.value, /svg|script|style|math|javascript:/i, 'foreign namespaces, dangerous elements and unsafe links are removed');
let committedChanges = 0;
editor.addEventListener('ui-change', () => committedChanges++);
editor.editor.dispatchEvent(new window.Event('input', { bubbles: true }));
assert.equal(committedChanges, 0, 'rich editor does not announce a commit for every keystroke');
editor.editor.dispatchEvent(new window.Event('blur'));
assert.equal(committedChanges, 1, 'rich editor emits ui-change when editing is committed');
const toolbarButtons = [...editor.toolbar.querySelectorAll('.ui-rich-tool')];
toolbarButtons[0].focus();
toolbarButtons[0].dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
assert.equal(document.activeElement, toolbarButtons[1], 'rich editor toolbar supports roving arrow-key focus');
assert.equal(toolbarButtons[0].getAttribute('aria-pressed'), 'false');
editor.remove();

for (const element of [authEmail, authUsername, authVerification]) element.remove();

for (const element of [dropdown, tabs, toolbar, context, menubar, navigation, shortcut, calendar, kanban]) element.remove();
dom.window.close();
console.log('Automated accessibility assertions passed for existing controls and the new navigation/data widgets.');

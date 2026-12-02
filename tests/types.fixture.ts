import { theme, toast, confirm, commands, icon, shortcutLabel, UIDatePicker, UITimePicker, createLifecycleScope, getFocusable, focusFirst, restoreFocus, UIToolbar, UIContextMenu, UIMenubar, UINavigationMenu, UIShortcut, UIChart, UICalendar, UIKanban, parseShortcut, formatShortcut, bindShortcut } from '../types';

const date: UIDatePicker = document.createElement('ui-date-picker');
date.value = '2026-11-25';
date.show();
const time: UITimePicker = document.createElement('ui-time-picker');
time.value = '14:30';
time.focus();
theme.set('dark');
toast({ title: 'Ready', variant: 'success' }).dismiss();
void confirm({ title: 'Continue?' });
commands.register({ id: 'save', label: 'Save', onSelect: (command) => command.id });
commands.register({ id: 'workspace', label: 'Workspace', children: [{ id: 'new-note', label: 'Create note' }] });
icon('calendar');
shortcutLabel();
document.createElement('ui-popover').show();

import {
  UIColorPicker, UIFileUpload, UICombobox, UIMultiSelect, UINumberInput,
  UIOtpInput, UIRichTextEditor, UIProgressRing, UISparkline, UIStatCard, UIDataTable, UITreeView, UISplitPanel,
  UIStepper, UITimeline, UIRating, UISkeleton, UIEmptyState, UITour
} from '../types';

const color: UIColorPicker = document.createElement('ui-color-picker');
color.value = '#b58bbf'; color.setColor('rgba(20, 40, 60, .5)', true);
const upload: UIFileUpload = document.createElement('ui-file-upload');
upload.addFiles([]); upload.removeFile(0);
const combo: UICombobox = document.createElement('ui-combobox');
combo.data = [{ value: 'prod', label: 'Production' }];
combo.source = async (query, signal) => { signal.throwIfAborted(); return [{ value: query }]; };
combo.search('prod');
const multi: UIMultiSelect = document.createElement('ui-multi-select');
multi.value = ['design']; const chipRemoved: boolean = multi.removeValue('design'); void chipRemoved;
const number: UINumberInput = document.createElement('ui-number-input');
number.value = 2.5; number.stepBy(1);
const otp: UIOtpInput = document.createElement('ui-otp-input');
otp.value = '123456'; otp.setValue('654321', true);
const editor: UIRichTextEditor = document.createElement('ui-rich-text-editor');
editor.value = '<p>Text</p>'; editor.setLink('https://example.com');
const editorDisabled: boolean = editor.disabled;
const ring: UIProgressRing = document.createElement('ui-progress-ring'); ring.value = 65; ring.max = 100;
const spark: UISparkline = document.createElement('ui-sparkline'); spark.values = [1, 3, 2, 5];
const stat: UIStatCard = document.createElement('ui-stat-card'); stat.value = '42';
const table: UIDataTable = document.createElement('ui-data-table');
table.data = [{ title: 'Atlas' }]; table.columns = [{ key: 'title', label: 'Title', sortValue: (row) => String(row.title) }];
table.setFilter('Atlas'); table.go(1);
const tree: UITreeView = document.createElement('ui-tree-view');
tree.data = [{ id: 'root', label: 'Root', children: [{ id: 'child', label: 'Child' }] }];
tree.expanded = ['root']; tree.move('child', 'root');
const treeSelected: boolean = tree.select('child');
const split: UISplitPanel = document.createElement('ui-split-panel'); split.ratio = 40;
const stepper: UIStepper = document.createElement('ui-stepper');
stepper.nextStep(); stepper.previous();
const timeline: UITimeline = document.createElement('ui-timeline');
const rating: UIRating = document.createElement('ui-rating'); rating.value = 4.5;
const skeleton: UISkeleton = document.createElement('ui-skeleton');
const empty: UIEmptyState = document.createElement('ui-empty-state');
const tour: UITour = document.createElement('ui-tour');
tour.steps = [{ selector: '#save', title: 'Save', description: 'Save your changes' }];
const tourAdvanced: boolean = tour.nextStep();
const tourReversed: boolean = tour.previous();
tour.start(); tour.end();
const files: File[] = document.createElement('ui-file-upload').files;
void color; void upload; void combo; void multi; void number; void otp; void editor;
void treeSelected; void tourAdvanced; void tourReversed; void editorDisabled;
void ring; void spark; void stat; void table; void tree; void split; void stepper; void timeline; void rating; void skeleton; void empty; void tour; void files;

import { oauth, UIOAuthButton, OAuthProviderConfig, OAuthCallback } from '../types';
const oauthButton: UIOAuthButton = document.createElement('ui-oauth-button');
oauthButton.setAttribute('provider', 'discord');
oauthButton.disabled = false;
oauth.configure({
  discord: {
    clientId: 'discord-client-id',
    redirectUri: 'https://app.example.test/auth/callback',
    scope: ['identify', 'email'],
    exchangeUrl: 'https://app.example.test/api/auth/discord'
  },
  google: {
    clientId: 'google-client-id',
    uxMode: 'popup',
    exchangeUrl: 'https://app.example.test/api/auth/google'
  }
});
const providerOptions: OAuthProviderConfig = { clientId: 'custom-client-id', mode: 'pkce', issuer: 'https://issuer.example.test', nonce: 'long-enough-test-nonce-value' };
const callbackMetadata: OAuthCallback = { provider: 'custom', issuer: 'https://issuer.example.test', nonce: 'long-enough-test-nonce-value', state: 'test-state' };
void oauth.get('discord');
void oauth.buildAuthorizationUrl('discord');
void oauth.consumeCallback();
void oauth.exchangeCallback();
void oauthButton.start();
void providerOptions; void callbackMetadata;

import {
  UIAuthPassword, UIAuthEmail, UIAuthUsername, UIAuthOtpInput, passkey,
  requestMagicLink, consumeMagicLink, createTotpSecret, totpUri, generateTotp,
  verifyTotp, generateRecoveryCodes, hashRecoveryCode, prepareRecoveryCodes,
  assessPasswordStrength, SessionManager, DeviceManager, LoginHistory, LoginFlow,
  SignupFlow, requestPasswordReset, confirmPasswordReset, sendVerificationEmail,
  verifyEmail, startAccountRecovery, completeAccountRecovery, verifySecondFactor,
  resendSecondFactor, disableSecondFactor
} from '../types';
const authPassword: UIAuthPassword = document.createElement('ui-auth-password');
authPassword.value = 'secret'; authPassword.setVisible(false); authPassword.focus();
const authEmail: UIAuthEmail = document.createElement('ui-auth-email'); authEmail.value = 'a@example.test';
const authUsername: UIAuthUsername = document.createElement('ui-auth-username'); authUsername.value = 'user';
const authOtp: UIAuthOtpInput = document.createElement('ui-otp-input'); authOtp.value = '123456';
passkey.supported(); void requestMagicLink('a@example.test', { url: '/api/magic' });
void consumeMagicLink({ exchangeUrl: '/api/magic/consume' });
const secret = createTotpSecret(); totpUri({ secret, account: 'a@example.test' });
void generateTotp(secret); void verifyTotp(secret, '123456');
const recovery = generateRecoveryCodes(); void hashRecoveryCode(recovery[0]); void prepareRecoveryCodes();
assessPasswordStrength('a-longer-secret');
new SessionManager({ listUrl: '/sessions', revokeUrl: '/revoke', revokeOthersUrl: '/others' });
new DeviceManager({ listUrl: '/devices', trustUrl: '/trust', revokeUrl: '/device' });
new LoginHistory({ url: '/history' });
new LoginFlow({ url: '/login' }); new SignupFlow({ url: '/signup' });
void requestPasswordReset('a@example.test', { url: '/reset' });
void confirmPasswordReset({ token: 'token', password: 'secret' }, { url: '/reset/confirm' });
void sendVerificationEmail({ url: '/verify/send' }); void verifyEmail('token', { url: '/verify' });
void startAccountRecovery({ identifier: 'a@example.test' }, { url: '/recover' });
void completeAccountRecovery({ token: 'token', proof: 'proof' }, { url: '/recover/complete' });
void verifySecondFactor({ challengeId: 'challenge', code: '123456' }, { url: '/2fa' });
void resendSecondFactor({ challengeId: 'challenge' }, { url: '/2fa/resend' });
void disableSecondFactor({ password: 'secret', code: '123456' }, { url: '/2fa/disable' });
void authPassword; void authEmail; void authUsername; void authOtp;

const lifecycle = createLifecycleScope();
lifecycle.listen(new EventTarget(), 'example', () => {});
lifecycle.controller().abort();
lifecycle.clear();
const container = document.createElement('div');
getFocusable(container);
focusFirst(container);
restoreFocus(document.createElement('button'));

const toolbar: UIToolbar = document.createElement('ui-toolbar');
const contextMenu: UIContextMenu = document.createElement('ui-context-menu');
contextMenu.openAt(10, 20); contextMenu.hide();
const menubar: UIMenubar = document.createElement('ui-menubar');
const navigation: UINavigationMenu = document.createElement('ui-navigation-menu');
navigation.items = [{ label: 'Home', href: '/' }, { label: 'Products', children: [{ label: 'One', href: '/one' }] }];
const shortcut: UIShortcut = document.createElement('ui-shortcut'); shortcut.shortcut = 'mod+shift+k';
const chart: UIChart = document.createElement('ui-chart');
chart.type = 'line'; chart.data = [{ label: 'Jan', value: 12 }]; chart.series = [{ key: 'value', label: 'Value' }];
const calendar: UICalendar = document.createElement('ui-calendar');
calendar.value = '2026-11-20'; calendar.disabledDates = ['2026-11-21']; calendar.changeMonth(1);
const kanban: UIKanban = document.createElement('ui-kanban');
kanban.data = [{ id: 'todo', title: 'To do', items: [{ id: 'task', title: 'Task' }] }];
kanban.moveCard('task', 'todo');
const parsedShortcut = parseShortcut('mod+shift+k');
formatShortcut('mod+shift+k');
bindShortcut(window, 'mod+shift+k', () => {});
void toolbar; void contextMenu; void menubar; void navigation; void shortcut; void chart; void calendar; void kanban; void parsedShortcut;

import { bindShortcut as bindModuleShortcut } from '../types/core/keyboard';
import { UIToolbar as ModularToolbar, UINavigationMenu as ModularNavigation } from '../types/components/navigation';
import { UIButton as ModularButton } from '../types/components/button';
import { UIChart as ModularChart, UICalendar as ModularCalendar, UIKanban as ModularKanban } from '../types/components/data-widgets';
const modularToolbar: ModularToolbar = document.createElement('ui-toolbar');
const modularButtonClass: typeof ModularButton = ModularButton;
const modularNav: ModularNavigation = document.createElement('ui-navigation-menu');
const modularChart: ModularChart = document.createElement('ui-chart');
const modularCalendar: ModularCalendar = document.createElement('ui-calendar');
const modularKanban: ModularKanban = document.createElement('ui-kanban');
bindModuleShortcut(window, 'mod+shift+k', () => {});
void modularButtonClass; void modularToolbar; void modularNav; void modularChart; void modularCalendar; void modularKanban;

import { UIButton as PackageButton } from 'omorphia/components/button';
import { UIChart as PackageChart } from 'omorphia/components/data-widgets';
import 'omorphia/style';
import 'omorphia/css/nav-components';
const packageButton: PackageButton = document.createElement('ui-button');
const packageChart: PackageChart = document.createElement('ui-chart');
void packageButton; void packageChart;


import {
  UIDateRangePicker, UIVirtualList, UITagInput, UIFilterBuilder, UIJsonViewer,
  UICodeBlock, UIDiffViewer, UIDurationInput, UIActivityFeed
} from '../types';
import type { FilterField, FilterRule, ActivityItem } from '../types';
const range: UIDateRangePicker = document.createElement('ui-date-range-picker');
range.value = { start: '2026-12-01', end: '2026-12-31' };
range.setRange('2026-12-02', '2026-12-20'); range.checkValidity();
const virtual = document.createElement('ui-virtual-list') as UIVirtualList<{ label: string }>;
virtual.items = [{ label: 'row' }]; virtual.renderItem = (item) => item.label; virtual.scrollToIndex(0);
const tags: UITagInput = document.createElement('ui-tag-input');
tags.value = ['design']; tags.add('release'); tags.removeTag('design'); tags.checkValidity();
const fields: FilterField[] = [{ key: 'status', operators: ['equals'] }];
const rules: FilterRule[] = [{ field: 'status', operator: 'equals', value: 'ready' }];
const filterBuilder: UIFilterBuilder = document.createElement('ui-filter-builder');
filterBuilder.fields = fields; filterBuilder.rules = rules; filterBuilder.matchMode = 'any'; filterBuilder.addRule();
const json: UIJsonViewer = document.createElement('ui-json-viewer');
json.value = { active: true }; json.expandAll(); json.collapseAll();
const code: UICodeBlock = document.createElement('ui-code-block');
code.value = 'const ready = true;'; code.language = 'js'; code.lineNumbers = true;
const diff: UIDiffViewer = document.createElement('ui-diff-viewer');
diff.beforeText = 'old'; diff.afterText = 'new'; diff.mode = 'split';
const duration: UIDurationInput = document.createElement('ui-duration-input');
duration.value = 90; duration.commit(); duration.reportValidity();
const activity: UIActivityFeed = document.createElement('ui-activity-feed');
const activityItem: ActivityItem = { title: 'Released', time: '09:00' };
activity.items = [activityItem]; activity.add(activityItem); activity.removeItem('item-id');
tags.remove(); diff.before('old sibling'); diff.after('new sibling'); activity.remove();
import { UIDateRangePicker as ModularRange, UIVirtualList as ModularVirtual } from 'omorphia/components/workflow-components';
const modularRange: ModularRange = document.createElement('ui-date-range-picker');
const modularVirtual: ModularVirtual = document.createElement('ui-virtual-list');
void range; void virtual; void tags; void filterBuilder; void json; void code; void diff; void duration; void activity; void modularRange; void modularVirtual;

import { passkey as modularPasskey, UIAuthPassword as ModularAuthPassword } from 'omorphia/authentication';
import type { OAuthProviderConfig as ModularOAuthConfig, PasskeyOptions as ModularPasskeyOptions } from 'omorphia/authentication';
const modularAuthPassword: ModularAuthPassword = document.createElement('ui-auth-password');
const modularPasskeyOptions: ModularPasskeyOptions = { optionsUrl: '/passkey/options', verifyUrl: '/passkey/verify' };
const modularOAuthConfig: ModularOAuthConfig = { clientId: 'browser-client', issuer: 'https://issuer.example.test' };
void modularPasskey.supported(); void modularAuthPassword; void modularPasskeyOptions; void modularOAuthConfig;

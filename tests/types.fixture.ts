import { theme, toast, confirm, commands, icon, shortcutLabel, UIDatePicker, UITimePicker, createLifecycleScope, getFocusable, focusFirst, restoreFocus } from '../types';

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
multi.value = ['design']; multi.removeValue('design');
const number: UINumberInput = document.createElement('ui-number-input');
number.value = 2.5; number.stepBy(1);
const otp: UIOtpInput = document.createElement('ui-otp-input');
otp.value = '123456'; otp.setValue('654321', true);
const editor: UIRichTextEditor = document.createElement('ui-rich-text-editor');
editor.value = '<p>Text</p>'; editor.setLink('https://example.com');
const ring: UIProgressRing = document.createElement('ui-progress-ring'); ring.value = 65; ring.max = 100;
const spark: UISparkline = document.createElement('ui-sparkline'); spark.values = [1, 3, 2, 5];
const stat: UIStatCard = document.createElement('ui-stat-card'); stat.value = '42';
const table: UIDataTable = document.createElement('ui-data-table');
table.data = [{ title: 'Atlas' }]; table.columns = [{ key: 'title', label: 'Title', sortValue: (row) => String(row.title) }];
table.setFilter('Atlas'); table.go(1);
const tree: UITreeView = document.createElement('ui-tree-view');
tree.data = [{ id: 'root', label: 'Root', children: [{ id: 'child', label: 'Child' }] }];
tree.expanded = ['root']; tree.move('child', 'root');
const split: UISplitPanel = document.createElement('ui-split-panel'); split.ratio = 40;
const stepper: UIStepper = document.createElement('ui-stepper');
stepper.nextStep(); stepper.previous();
const timeline: UITimeline = document.createElement('ui-timeline');
const rating: UIRating = document.createElement('ui-rating'); rating.value = 4.5;
const skeleton: UISkeleton = document.createElement('ui-skeleton');
const empty: UIEmptyState = document.createElement('ui-empty-state');
const tour: UITour = document.createElement('ui-tour');
tour.steps = [{ selector: '#save', title: 'Save', description: 'Save your changes' }];
tour.start(); tour.end();
const files: File[] = document.createElement('ui-file-upload').files;
void color; void upload; void combo; void multi; void number; void otp; void editor;
void ring; void spark; void stat; void table; void tree; void split; void stepper; void timeline; void rating; void skeleton; void empty; void tour; void files;

import { oauth, UIOAuthButton, OAuthProviderConfig } from '../types';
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
const providerOptions: OAuthProviderConfig = { clientId: 'custom-client-id', mode: 'pkce' };
void oauth.get('discord');
void oauth.buildAuthorizationUrl('discord');
void oauth.consumeCallback();
void oauth.exchangeCallback();
void oauthButton.start();
void providerOptions;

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

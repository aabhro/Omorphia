export type ThemeMode = 'dark' | 'light' | 'auto';
export interface ThemeAPI { get(element?: HTMLElement): string; set(mode: ThemeMode, element?: HTMLElement): void; toggle(element?: HTMLElement): void; }
export interface ToastAction { label: string; onClick?: () => void; }
export interface ToastOptions { title?: string; description?: string; variant?: 'success'|'danger'|'error'|'warning'|'info'|'neutral'; duration?: number; action?: ToastAction; onDismiss?: () => void; }
export interface ToastHandle { dismiss(): void; element: HTMLElement; }
export interface ConfirmOptions { title?: string; message?: string; confirmLabel?: string; cancelLabel?: string; destructive?: boolean; }
export interface Command { id?: string; label: string; group?: string; description?: string; icon?: string; keywords?: string[]; shortcut?: string; href?: string; target?: string; children?: Command[]; onSelect?: (command: Command) => void; run?: (command: Command) => void; disabled?: boolean; }
export interface CommandRegistry { register(commands: Command|Command[]): () => void; unregister(id: string): void; clear(): void; list(): Command[]; }
export interface IconRegistry { has(name: string): boolean; register(name: string, svg: string): void; registerAll(icons: Record<string,string>): void; load(name: string): Promise<boolean>; }
export interface IconConfig { cdn: string; }
export class UIPopover extends HTMLElement { open: boolean; show(): void; hide(): void; toggle(): void; }
export class UIDropdown extends UIPopover {}
export class UIModal extends HTMLElement { open: boolean; show(): void; close(returnValue?: string): void; toggle(): void; }
export class UICommandPalette extends HTMLElement { disabled: boolean; readonly isOpen: boolean; readonly commands: Command[]; open(): void; close(): void; toggle(): void; register(commands: Command|Command[]): () => void; all(): Command[]; filter(query: string): Array<{c:Command;ranges:number[][];score?:number}>; matches_hotkey(event: KeyboardEvent): boolean; }
export class UIDatePicker extends HTMLElement { value: string; readonly date: Date|null; disabled: boolean; required: boolean; readonly open: boolean; show(): void; hide(): void; toggle(): void; isDisabled(date: Date): boolean; checkValidity(): boolean; reportValidity(): boolean; focus(options?: FocusOptions): void; }
export class UITimePicker extends HTMLElement { value: string; disabled: boolean; required: boolean; readonly open: boolean; readonly is12Hour: boolean; show(): void; hide(): void; toggle(): void; focus(options?: FocusOptions): void; checkValidity(): boolean; reportValidity(): boolean; parseTypedTime(value: string): {hour:number;minute:number}|null; commitTypedInput(): boolean; }
export class UIButton extends HTMLElement {}
export class UICopyButton extends HTMLElement { value: string; target: string; disabled: boolean; copy(): Promise<boolean>; }
export class UITooltip extends HTMLElement {}
export class UITabs extends HTMLElement { value: string; }
export class UITab extends HTMLElement {}
export class UIPagination extends HTMLElement {}
export class UISearch extends HTMLElement { data: unknown[]; value: string; clear(): void; }
export class UISidebar extends HTMLElement { collapsed: boolean; toggle(): void; collapse(): void; expand(): void; openMobile(): void; closeMobile(): void; }
export class UISidebarItem extends HTMLElement {}
export class UIInput extends HTMLElement { value:string; disabled:boolean; required:boolean; focus(options?:FocusOptions):void; select():void; checkValidity():boolean; reportValidity():boolean; }
export class UITextarea extends HTMLElement { value:string; disabled:boolean; required:boolean; focus(options?:FocusOptions):void; checkValidity():boolean; reportValidity():boolean; }
export class UICheckbox extends HTMLElement { checked:boolean; disabled:boolean; required:boolean; checkValidity():boolean; reportValidity():boolean; focus(options?:FocusOptions):void; }
export class UIRadio extends HTMLElement { checked:boolean; disabled:boolean; required:boolean; checkValidity():boolean; reportValidity():boolean; focus(options?:FocusOptions):void; }
export class UISwitch extends HTMLElement { checked:boolean; disabled:boolean; required:boolean; checkValidity():boolean; reportValidity():boolean; focus(options?:FocusOptions):void; }
export class UIRange extends HTMLElement { value:number; disabled:boolean; }
export class UIOption extends HTMLElement { readonly value:string; readonly label:string; disabled:boolean; }
export class UISelect extends HTMLElement { value:string|string[]; disabled:boolean; focus(options?:FocusOptions):void; choose(option:UIOption):void; checkValidity():boolean; reportValidity():boolean; }
export class UIDrawer extends HTMLElement { open:boolean; show():void; close(reason?:string):void; toggle():void; }
export class UIAccordion extends HTMLElement {}
export class UIAccordionItem extends HTMLElement { open:boolean; show():void; hide():void; toggle():void; }
export class UIMenuItem extends HTMLElement {}

export interface DateRangeValue { start: string; end: string; }
export interface FilterField { key: string; label?: string; operators?: string[]; }
export interface FilterRule { field: string; operator: string; value: string; }
export interface ActivityItem { id?: string; title: string; description?: string; actor?: string; time?: string; datetime?: string; status?: string; icon?: string; }
export class UIDateRangePicker extends HTMLElement {
  value: DateRangeValue; start: string; end: string; disabled: boolean; required: boolean;
  setRange(start: string, end: string, options?: { notify?: boolean }): boolean;
  checkValidity(): boolean; reportValidity(): boolean; focus(options?: FocusOptions): void;
}
export class UIVirtualList<T = unknown> extends HTMLElement {
  items: T[]; renderItem?: (item: T, index: number) => Node | string;
  itemHeight: number; overscan: number; readonly activeIndex: number; readonly selectedIndex: number;
  scrollToIndex(index: number): boolean; select(index: number): boolean;
}
export class UITagInput extends HTMLElement {
  value: string[]; maxTags: number; disabled: boolean; add(value: string): boolean; removeTag(value: string | number): boolean; clear(): boolean;
  checkValidity(): boolean; reportValidity(): boolean; focus(options?: FocusOptions): void;
}
export class UIFilterBuilder extends HTMLElement {
  fields: FilterField[]; rules: FilterRule[]; matchMode: 'all' | 'any';
  addRule(): boolean; removeRule(index: number): boolean; updateRule(index: number, patch: Partial<FilterRule>): boolean;
}
export class UIJsonViewer extends HTMLElement {
  value: unknown; readonly collapsedDepth: number; readonly maxDepth: number; readonly maxNodes: number; refresh(): void; expandAll(): void; collapseAll(): void;
}
export class UICodeBlock extends HTMLElement { value: string; language: string; lineNumbers: boolean; wrap: boolean; copy(): Promise<boolean>; }
export class UIDiffViewer extends HTMLElement { beforeText: string; afterText: string; mode: 'unified' | 'split'; refresh(): void; }
export class UIDurationInput extends HTMLElement {
  value: number; disabled: boolean; required: boolean; checkValidity(): boolean; reportValidity(): boolean; commit(): boolean; focus(options?: FocusOptions): void;
  parseSeconds(value: string | number): number | null; formatSeconds(value: number): string;
}
export class UIActivityFeed extends HTMLElement { items: ActivityItem[]; readonly maxItems: number; add(item: ActivityItem): boolean; removeItem(id: string): boolean; clear(): boolean; }

export interface ComboboxOption { value: string; label?: string; text?: string; description?: string; disabled?: boolean; [key: string]: unknown; }
export interface DataTableColumn<T = Record<string, unknown>> { key: keyof T | string; label?: string; sortable?: boolean; sortValue?: (row: T) => string | number | boolean | Date | null; format?: (value: unknown, row: T) => string | number | Node; }
export interface TreeNode { id: string; label: string; icon?: string; count?: number; disabled?: boolean; children?: TreeNode[]; }
export interface TourStep { selector?: string; title?: string; description?: string; }
export interface OAuthCode { provider: string; code: string; scope?: string; session?: unknown; }
export interface OAuthCallback {
  provider: string | null;
  issuer?: string;
  code?: string;
  codeVerifier?: string;
  redirectUri?: string;
  nonce?: string;
  state?: string;
  scope?: string;
  session?: unknown;
  error?: string;
  errorDescription?: string;
}
export interface OAuthAuthorizationRequest { provider: string; url: string; state: string; redirectUri: string; scope: string; issuer?: string; codeChallengeMethod: 'S256'; }
export interface OAuthProviderConfig {
  name?: string;
  logo?: string;
  clientId?: string;
  clientSecret?: never;
  mode?: 'pkce' | 'google';
  authorizationUrl?: string;
  issuer?: string;
  redirectUri?: string;
  scope?: string | string[];
  authorizationParams?: Record<string, string | number | boolean>;
  uxMode?: 'popup' | 'redirect';
  state?: string;
  nonce?: string;
  exchangeUrl?: string;
  exchangeCredentials?: RequestCredentials;
  exchangeHeaders?: Record<string, string>;
  onCode?: (detail: OAuthCode) => void | Promise<void>;
}
export interface OAuthAPI {
  configure(provider: string, config: OAuthProviderConfig): OAuthAPI;
  configure(config: Record<string, OAuthProviderConfig>): OAuthAPI;
  get(provider: string): OAuthProviderConfig & { provider: string };
  buildAuthorizationUrl(provider: string, overrides?: OAuthProviderConfig, source?: HTMLElement | null): Promise<OAuthAuthorizationRequest>;
  start(provider: string, overrides?: OAuthProviderConfig, source?: HTMLElement | null): Promise<OAuthAuthorizationRequest | OAuthCode>;
  consumeCallback(input?: string | URL): OAuthCallback | null;
  exchangeCallback(input?: string | URL, source?: HTMLElement | null): Promise<OAuthCallback | null>;
}
export class UIOAuthButton extends HTMLElement {
  readonly provider: string;
  disabled: boolean;
  start(): Promise<OAuthAuthorizationRequest | OAuthCode | null>;
}
export class UIColorPicker extends HTMLElement { value: string; color: string; disabled: boolean; setColor(value: string, notify?: boolean): boolean; show(): void; hide(): void; focus(options?: FocusOptions): void; }
export class UIFileUpload extends HTMLElement { readonly files: File[]; disabled: boolean; required: boolean; openPicker(): void; addFiles(files: File[]): File[]; removeFile(index: number): boolean; checkValidity(): boolean; reportValidity(): boolean; }
export class UICombobox extends HTMLElement { data: ComboboxOption[]; source: ((query: string, signal: AbortSignal) => Promise<ComboboxOption[]>) | null; value: string; disabled: boolean; required: boolean; search(query: string): Promise<void>; choose(item: ComboboxOption): void; create(label: string): void; close(): void; focus(options?: FocusOptions): void; checkValidity(): boolean; reportValidity(): boolean; }
export class UIMultiSelect extends UISelect { removeValue(value: string): boolean; }
export class UINumberInput extends HTMLElement { value: number; readonly min: number; readonly max: number; readonly step: number; disabled: boolean; stepBy(direction: -1 | 1): void; focus(options?: FocusOptions): void; }
export class UIOtpInput extends HTMLElement { value: string; readonly length: number; disabled: boolean; required: boolean; setValue(value: string, notify?: boolean): void; checkValidity(): boolean; reportValidity(): boolean; focus(options?: FocusOptions): void; }
export class UIRichTextEditor extends HTMLElement { value: string; readonly disabled: boolean; required: boolean; checkValidity(): boolean; reportValidity(): boolean; readonly textContentValue: string; get readonly(): boolean; getHTML(): string; setLink(url: string): boolean; exec(command: string, value?: string): boolean; focus(options?: FocusOptions): void; }
export class UIBreadcrumbs extends HTMLElement { items: Array<{ label: string; href?: string; current?: boolean }>; }
export class UIProgressRing extends HTMLElement { value: number; max: number; }
export class UISparkline extends HTMLElement { values: number[]; }
export class UIStatCard extends HTMLElement { value: string; }
export class UIDataTable<T = Record<string, unknown>> extends HTMLElement { data: T[]; columns: DataTableColumn<T>[]; readonly page: number; readonly pageSize: number; readonly selectedRows: T[]; readonly rowKey: string; go(page: number): void; setFilter(query: string): void; setColumnVisible(key: string, visible: boolean): boolean; }
export class UITreeView extends HTMLElement { data: TreeNode[]; expanded: string[]; value: string[]; readonly maxVisibleNodes: number; visibleNodes(): Array<{ node: TreeNode; parent: TreeNode | null; siblings: TreeNode[]; depth: number; index: number }>; find(id: string): { node: TreeNode; parent: TreeNode | null; siblings: TreeNode[] } | null; toggle(id: string): void; select(id: string): boolean; move(sourceId: string, targetId: string): boolean; focus(options?: FocusOptions): void; }
export class UISplitPanel extends HTMLElement { ratio: number; }
export class UIStep extends HTMLElement {}
export class UIStepper extends HTMLElement { readonly index: number; value: string; go(index: number): boolean; nextStep(): boolean; previous(): boolean; }
export class UITimelineItem extends HTMLElement {}
export class UITimeline extends HTMLElement {}
export class UIRating extends HTMLElement { value: number; readonly max: number; readonly disabled: boolean; setValue(value: number, notify?: boolean): boolean; }
export class UISkeleton extends HTMLElement {}
export class UIEmptyState extends HTMLElement {}
export class UITour extends HTMLElement { steps: TourStep[]; readonly open: boolean; start(index?: number): boolean; nextStep(): boolean; previous(): boolean; end(reason?: string): void; }

export interface ShortcutOptions {
  isMac?: boolean;
  ignoreRepeat?: boolean;
  allowInEditable?: boolean;
  preventDefault?: boolean;
  stopPropagation?: boolean;
  capture?: boolean;
  signal?: AbortSignal;
  separator?: string;
}
export interface NavigationMenuItem {
  label: string;
  href?: string;
  icon?: string;
  current?: boolean;
  disabled?: boolean;
  children?: NavigationMenuItem[];
}
export interface ChartSeries { key: string; label?: string; }
export interface ChartDatum { label?: string; x?: string | number; [key: string]: string | number | null | undefined; }
export interface KanbanCard { id: string; title: string; description?: string; [key: string]: unknown; }
export interface KanbanColumn { id: string; title: string; items: KanbanCard[]; [key: string]: unknown; }

export function normalizeShortcutKey(value: string): string;
export function parseShortcut(value: string): { key: string; modifiers: Set<string> } | null;
export function matchesShortcut(event: KeyboardEvent, shortcut: string | { key: string; modifiers: Set<string> }, options?: ShortcutOptions): boolean;
export function formatShortcutParts(value: string, options?: ShortcutOptions): string[];
export function formatShortcut(value: string, options?: ShortcutOptions): string;
export function bindShortcut(target: EventTarget, shortcut: string, callback: (event: KeyboardEvent) => void, options?: ShortcutOptions): () => void;

export class UIToolbar extends HTMLElement {}
export class UIContextMenu extends HTMLElement { readonly open: boolean; readonly items: HTMLElement[]; openAt(x: number, y: number, origin?: HTMLElement): boolean; hide(): void; }
export class UIMenubar extends HTMLElement {}
export class UINavigationMenu extends HTMLElement { items: NavigationMenuItem[]; }
export class UIShortcut extends HTMLElement { shortcut: string; }
export class UIChart extends HTMLElement { data: Array<ChartDatum | number>; series: ChartSeries[]; type: 'line' | 'bar' | 'area'; }
export class UICalendar extends HTMLElement {
  value: string;
  viewDate: Date | string;
  readonly min: string;
  readonly max: string;
  readonly weekStart: number;
  readonly locale: string | undefined;
  disabledDates: string[];
  isDisabled(date: Date): boolean;
  changeMonth(amount: number): void;
  select(date: Date): boolean;
}
export class UIKanban extends HTMLElement { data: KanbanColumn[]; moveCard(cardId: string, targetColumnId: string, targetIndex?: number): boolean; }

export interface LifecycleScope {
  readonly disposed: boolean;
  readonly size: number;
  add(cleanup: () => void): () => void;
  listen(target: EventTarget, type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): () => void;
  observe(observer: { disconnect(): void }): () => void;
  timeout(callback: () => void, delay?: number): () => void;
  interval(callback: () => void, delay?: number): () => void;
  frame(callback: (time: number) => void): () => void;
  controller(): AbortController;
  clear(): void;
}
export function createLifecycleScope(): LifecycleScope;
export function getFocusable(container: ParentNode): HTMLElement[];
export function focusFirst(container: ParentNode, options?: FocusOptions): boolean;
export function restoreFocus(element: HTMLElement, options?: FocusOptions): boolean;

export const version:string;
export const theme:ThemeAPI;
export const config:{toastPosition:string};
export function toast(options?:ToastOptions|string):ToastHandle;
export function confirm(options?:ConfirmOptions):Promise<boolean>;
export const commands:CommandRegistry;
export const icons:IconRegistry;
export const oauth:OAuthAPI;
export function icon(name:string,size?:number|string):HTMLElement;
export const iconConfig:IconConfig;
export function shortcutLabel(): string;
declare global {
 interface HTMLElementTagNameMap {
  'ui-oauth-button':UIOAuthButton; 'ui-button':UIButton; 'ui-copy-button':UICopyButton; 'ui-icon':HTMLElement; 'ui-tooltip':UITooltip; 'ui-modal':UIModal;
  'ui-popover':UIPopover; 'ui-dropdown':UIDropdown; 'ui-menu-item':UIMenuItem;
  'ui-toolbar':UIToolbar; 'ui-context-menu':UIContextMenu; 'ui-menubar':UIMenubar; 'ui-navigation-menu':UINavigationMenu; 'ui-shortcut':UIShortcut;
  'ui-chart':UIChart; 'ui-calendar':UICalendar; 'ui-kanban':UIKanban;
  'ui-tabs':UITabs; 'ui-tab':UITab; 'ui-pagination':UIPagination;
  'ui-command-palette':UICommandPalette; 'ui-command':HTMLElement; 'ui-search':UISearch;
  'ui-sidebar':UISidebar; 'ui-sidebar-item':UISidebarItem; 'ui-input':UIInput; 'ui-textarea':UITextarea;
  'ui-checkbox':UICheckbox; 'ui-radio':UIRadio; 'ui-switch':UISwitch; 'ui-range':UIRange;
  'ui-option':UIOption; 'ui-select':UISelect; 'ui-date-picker':UIDatePicker; 'ui-time-picker':UITimePicker; 'ui-date-range-picker':UIDateRangePicker; 'ui-virtual-list':UIVirtualList; 'ui-tag-input':UITagInput; 'ui-filter-builder':UIFilterBuilder; 'ui-json-viewer':UIJsonViewer; 'ui-code-block':UICodeBlock; 'ui-diff-viewer':UIDiffViewer; 'ui-duration-input':UIDurationInput; 'ui-activity-feed':UIActivityFeed;
  'ui-drawer':UIDrawer; 'ui-accordion':UIAccordion; 'ui-accordion-item':UIAccordionItem;
  'ui-color-picker':UIColorPicker; 'ui-file-upload':UIFileUpload; 'ui-combobox':UICombobox; 'ui-multi-select':UIMultiSelect;
  'ui-number-input':UINumberInput; 'ui-otp-input':UIOtpInput; 'ui-rich-text-editor':UIRichTextEditor;
  'ui-breadcrumbs':UIBreadcrumbs; 'ui-progress-ring':UIProgressRing; 'ui-sparkline':UISparkline; 'ui-stat-card':UIStatCard; 'ui-data-table':UIDataTable; 'ui-tree-view':UITreeView; 'ui-split-panel':UISplitPanel; 'ui-stepper':UIStepper; 'ui-step':UIStep;
  'ui-timeline':UITimeline; 'ui-timeline-item':UITimelineItem; 'ui-rating':UIRating; 'ui-skeleton':UISkeleton;
  'ui-empty-state':UIEmptyState; 'ui-tour':UITour;
 }
}

export interface AuthTransportOptions { fetch?: typeof fetch; signal?: AbortSignal; credentials?: RequestCredentials; headers?: Record<string,string>; }
export interface AuthRequestOptions extends AuthTransportOptions { url: string; }
export interface AuthFlowOptions extends AuthRequestOptions { onSuccess?: (result: unknown) => void | Promise<void>; onError?: (error: Error) => void | Promise<void>; }
export class UIAuthPassword extends HTMLElement { value: string; disabled: boolean; setVisible(visible: boolean): void; generatePassword(): void; focus(options?: FocusOptions): void; checkValidity(): boolean; reportValidity(): boolean; }
export class UIAuthEmail extends HTMLElement { value: string; disabled: boolean; focus(options?: FocusOptions): void; checkValidity(): boolean; reportValidity(): boolean; }
export class UIAuthUsername extends HTMLElement { value: string; disabled: boolean; focus(options?: FocusOptions): void; checkAvailability(): Promise<void>; checkValidity(): boolean; reportValidity(): boolean; }
export class UIAuthPasskey extends HTMLElement { disabled: boolean; run(): Promise<void>; }
export class UIAuthVerification extends HTMLElement { value: string; disabled: boolean; focus(options?: FocusOptions): void; submit(): Promise<void>; sendAgain(): Promise<void>; }
export { UIOtpInput as UIAuthOtpInput };
export interface PasskeyOptions extends AuthTransportOptions { optionsUrl: string; verifyUrl: string; }
export const passkey: { supported(): boolean; isUserVerifyingPlatformAuthenticatorAvailable(): Promise<boolean>; register(options: PasskeyOptions): Promise<unknown>; authenticate(options: PasskeyOptions): Promise<unknown>; };
export function requestMagicLink(email: string, options: AuthRequestOptions & { redirectTo?: string }): Promise<unknown>;
export function consumeMagicLink(options: AuthTransportOptions & { exchangeUrl: string; url?: string; parameter?: string; cleanUrl?: boolean }): Promise<unknown>;
export function encodeBase32(bytes: Uint8Array): string;
export function decodeBase32(secret: string): Uint8Array;
export function createTotpSecret(bytes?: number): string;
export function totpUri(options: { secret: string; account: string; issuer?: string; digits?: number; period?: number; algorithm?: string }): string;
export function generateTotp(secret: string, options?: { timestamp?: number; digits?: 6|7|8; period?: number; algorithm?: string }): Promise<string>;
export function verifyTotp(secret: string, token: string, options?: { timestamp?: number; window?: number; digits?: 6|7|8; period?: number; algorithm?: string }): Promise<boolean>;
export function generateRecoveryCodes(options?: { count?: number; bytes?: number }): string[];
export function hashRecoveryCode(code: string): Promise<string>;
export function prepareRecoveryCodes(options?: { count?: number; bytes?: number }): Promise<{ codes: string[]; hashes: string[] }>;
export interface PasswordStrengthResult { score: number; maxScore: number; valid: boolean; level: 'weak'|'fair'|'good'|'strong'; checks: Record<string,boolean>; }
export function assessPasswordStrength(password: string, options?: { minLength?: number }): PasswordStrengthResult;
export const passwordStrength: typeof assessPasswordStrength;
export class SessionManager { constructor(options: AuthTransportOptions & { listUrl: string; revokeUrl: string; revokeOthersUrl: string }); list(options?: object): Promise<unknown>; revoke(sessionId: string): Promise<unknown>; revokeOthers(currentSessionId?: string): Promise<unknown>; }
export class DeviceManager { constructor(options: AuthTransportOptions & { listUrl: string; trustUrl: string; revokeUrl: string }); list(): Promise<unknown>; trust(deviceId: string, trusted?: boolean): Promise<unknown>; revoke(deviceId: string): Promise<unknown>; }
export class LoginHistory { constructor(options: AuthRequestOptions); list(options?: { cursor?: string|null; limit?: number }): Promise<unknown>; }
export class LoginFlow extends EventTarget { constructor(options: AuthFlowOptions); state: string; submit(data: { identifier: string; password: string; remember?: boolean }): Promise<unknown>; }
export class SignupFlow extends EventTarget { constructor(options: AuthFlowOptions); state: string; submit(data: { email: string; username?: string; password: string; profile?: Record<string,unknown> }): Promise<unknown>; }
export function requestPasswordReset(email: string, options: AuthRequestOptions): Promise<unknown>;
export function confirmPasswordReset(data: { token: string; password: string }, options: AuthRequestOptions): Promise<unknown>;
export function sendVerificationEmail(options: AuthRequestOptions): Promise<unknown>;
export function verifyEmail(token: string, options: AuthRequestOptions): Promise<unknown>;
export function startAccountRecovery(data: { identifier: string; method?: string }, options: AuthRequestOptions): Promise<unknown>;
export function completeAccountRecovery(data: { token: string; proof: string }, options: AuthRequestOptions): Promise<unknown>;
export function verifySecondFactor(data: { challengeId: string; code: string; method?: string }, options: AuthRequestOptions): Promise<unknown>;
export function resendSecondFactor(data: { challengeId: string; method?: string }, options: AuthRequestOptions): Promise<unknown>;
export function disableSecondFactor(data: { password: string; code: string }, options: AuthRequestOptions): Promise<unknown>;
declare global { interface HTMLElementTagNameMap { 'ui-auth-password': UIAuthPassword; 'ui-auth-email': UIAuthEmail; 'ui-auth-username': UIAuthUsername; 'ui-auth-passkey': UIAuthPasskey; 'ui-auth-verification': UIAuthVerification; } }

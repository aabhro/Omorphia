import './icons.js';
import { createLifecycleScope } from './core/lifecycle.js';
import { getFocusable, focusFirst, restoreFocus } from './core/focus.js';
import { parseShortcut, formatShortcut, formatShortcutParts, matchesShortcut, bindShortcut, normalizeShortcutKey } from './core/keyboard.js';
import { icons, icon, config as iconConfig } from './icons.js';
import { config } from './config.js';
import { toast } from './components/toast.js';
import { UIButton } from './components/button.js';
import { UICopyButton } from './components/copy-button.js';
import { UIOAuthButton, oauth } from './components/oauth.js';
import { UITooltip } from './components/tooltip.js';
import { UIModal, confirm } from './components/modal.js';
import { UIPopover, UIDropdown } from './components/popover.js';
import { UITabs, UITab } from './components/tabs.js';
import { UIPagination } from './components/pagination.js';
import { UICommandPalette, commands, shortcutLabel } from './components/command-palette.js';
import { UISearch } from './components/search.js';
import { UISidebar, UISidebarItem } from './components/sidebar.js';
import { UIInput, UITextarea, UICheckbox, UIRadio, UISwitch, UIRange } from './components/form-controls.js';
import { UIOption, UISelect } from './components/select.js';
import { UIDatePicker, UITimePicker } from './components/date-time-picker.js';
import { UIDrawer } from './components/drawer.js';
import { UIAccordion, UIAccordionItem } from './components/accordion.js';
import { UIMenuItem } from './components/menu-item.js';
import { UIColorPicker, UIFileUpload, UICombobox, UIMultiSelect, UINumberInput, UIOtpInput, UIRichTextEditor } from './components/advanced-inputs.js';
import { UIBreadcrumbs } from './components/breadcrumbs.js';
import { UIToolbar, UIContextMenu, UIMenubar, UINavigationMenu, UIShortcut } from './components/navigation.js';
import { UIChart, UICalendar, UIKanban } from './components/data-widgets.js';
import { UIProgressRing, UISparkline, UIStatCard } from './components/data-visualization.js';
import { UIDataTable, UITreeView, UISplitPanel, UIStepper, UIStep, UITimeline, UITimelineItem, UIRating, UISkeleton, UIEmptyState, UITour } from './components/advanced-data.js';
import { UIDateRangePicker, UIVirtualList, UITagInput, UIFilterBuilder, UIJsonViewer, UICodeBlock, UIDiffViewer, UIDurationInput, UIActivityFeed } from './components/workflow-components.js';
import { UIAuthPassword, UIAuthEmail, UIAuthUsername, UIAuthPasskey, UIAuthVerification } from './authentication/controls.js';
import { UIAuthOtpInput } from './authentication/inputs/otp-input.js';
import { passkey } from './authentication/methods/passkey.js';
import { requestMagicLink, consumeMagicLink } from './authentication/methods/magic-link.js';
import { createTotpSecret, encodeBase32, decodeBase32, totpUri, generateTotp, verifyTotp } from './authentication/methods/totp.js';
import { generateRecoveryCodes, hashRecoveryCode, prepareRecoveryCodes } from './authentication/methods/recovery-codes.js';
import { assessPasswordStrength, passwordStrength } from './authentication/security/password-strength.js';
import { SessionManager } from './authentication/security/session-manager.js';
import { DeviceManager } from './authentication/security/device-manager.js';
import { LoginHistory } from './authentication/security/login-history.js';
import { LoginFlow } from './authentication/flows/login.js';
import { SignupFlow } from './authentication/flows/signup.js';
import { requestPasswordReset, confirmPasswordReset } from './authentication/flows/password-reset.js';
import { sendVerificationEmail, verifyEmail } from './authentication/flows/email-verification.js';
import { startAccountRecovery, completeAccountRecovery } from './authentication/flows/account-recovery.js';
import { verifySecondFactor, resendSecondFactor, disableSecondFactor } from './authentication/flows/two-factor.js';

export const version = typeof __VERSION__ !== 'undefined' ? __VERSION__ : 'dev';
export const theme = {
  get: (el = document.documentElement) => el.getAttribute('data-ui-theme') || 'dark',
  set(mode, el = document.documentElement) { el.setAttribute('data-ui-theme', mode); el.dispatchEvent(new CustomEvent('ui-theme', { detail: { mode }, bubbles: true })); },
  toggle(el = document.documentElement) { theme.set(theme.get(el) === 'light' ? 'dark' : 'light', el); },
};
export {
  config, createLifecycleScope, getFocusable, focusFirst, restoreFocus, parseShortcut, formatShortcut, formatShortcutParts, matchesShortcut, bindShortcut, normalizeShortcutKey, toast, confirm, commands, icons, icon, iconConfig, oauth, UIOAuthButton, UIButton, UICopyButton, UITooltip, UIModal, UIPopover, UIDropdown, UITabs, UITab, UIPagination, UICommandPalette, shortcutLabel, UISearch, UISidebar, UISidebarItem, UIInput, UITextarea, UICheckbox, UIRadio, UISwitch, UIRange, UIOption, UISelect, UIDatePicker, UITimePicker, UIDrawer, UIAccordion, UIAccordionItem, UIMenuItem, UIColorPicker, UIFileUpload, UICombobox, UIMultiSelect, UINumberInput, UIOtpInput, UIRichTextEditor, UIBreadcrumbs, UIProgressRing, UISparkline, UIStatCard, UIDataTable, UITreeView, UISplitPanel, UIStepper, UIStep, UITimeline, UITimelineItem, UIRating, UISkeleton, UIEmptyState, UITour, UIDateRangePicker, UIVirtualList, UITagInput, UIFilterBuilder, UIJsonViewer, UICodeBlock, UIDiffViewer, UIDurationInput, UIActivityFeed,
  UIToolbar, UIContextMenu, UIMenubar, UINavigationMenu, UIShortcut, UIChart, UICalendar, UIKanban,
  UIAuthPassword, UIAuthEmail, UIAuthUsername, UIAuthPasskey, UIAuthVerification, UIAuthOtpInput, passkey, requestMagicLink, consumeMagicLink,
  createTotpSecret, encodeBase32, decodeBase32, totpUri, generateTotp, verifyTotp, generateRecoveryCodes, hashRecoveryCode, prepareRecoveryCodes,
  assessPasswordStrength, passwordStrength, SessionManager, DeviceManager, LoginHistory, LoginFlow, SignupFlow,
  requestPasswordReset, confirmPasswordReset, sendVerificationEmail, verifyEmail, startAccountRecovery, completeAccountRecovery,
  verifySecondFactor, resendSecondFactor, disableSecondFactor
};

/*! Omorphia v2.0.0-rc.1 | MIT | https://github.com/aabhro/Omorphia */
var Omorphia = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/js/index.js
  var index_exports = {};
  __export(index_exports, {
    DeviceManager: () => DeviceManager,
    LoginFlow: () => LoginFlow,
    LoginHistory: () => LoginHistory,
    SessionManager: () => SessionManager,
    SignupFlow: () => SignupFlow,
    UIAccordion: () => UIAccordion,
    UIAccordionItem: () => UIAccordionItem,
    UIActivityFeed: () => UIActivityFeed,
    UIAuthEmail: () => UIAuthEmail,
    UIAuthOtpInput: () => UIOtpInput,
    UIAuthPasskey: () => UIAuthPasskey,
    UIAuthPassword: () => UIAuthPassword,
    UIAuthUsername: () => UIAuthUsername,
    UIAuthVerification: () => UIAuthVerification,
    UIBreadcrumbs: () => UIBreadcrumbs,
    UIButton: () => UIButton,
    UICalendar: () => UICalendar,
    UIChart: () => UIChart,
    UICheckbox: () => UICheckbox,
    UICodeBlock: () => UICodeBlock,
    UIColorPicker: () => UIColorPicker,
    UICombobox: () => UICombobox,
    UICommandPalette: () => UICommandPalette,
    UIContextMenu: () => UIContextMenu,
    UICopyButton: () => UICopyButton,
    UIDataTable: () => UIDataTable,
    UIDatePicker: () => UIDatePicker,
    UIDateRangePicker: () => UIDateRangePicker,
    UIDiffViewer: () => UIDiffViewer,
    UIDrawer: () => UIDrawer,
    UIDropdown: () => UIDropdown,
    UIDurationInput: () => UIDurationInput,
    UIEmptyState: () => UIEmptyState,
    UIFileUpload: () => UIFileUpload,
    UIFilterBuilder: () => UIFilterBuilder,
    UIInput: () => UIInput,
    UIJsonViewer: () => UIJsonViewer,
    UIKanban: () => UIKanban,
    UIMenuItem: () => UIMenuItem,
    UIMenubar: () => UIMenubar,
    UIModal: () => UIModal,
    UIMultiSelect: () => UIMultiSelect,
    UINavigationMenu: () => UINavigationMenu,
    UINumberInput: () => UINumberInput,
    UIOAuthButton: () => UIOAuthButton,
    UIOption: () => UIOption,
    UIOtpInput: () => UIOtpInput,
    UIPagination: () => UIPagination,
    UIPopover: () => UIPopover,
    UIProgressRing: () => UIProgressRing,
    UIRadio: () => UIRadio,
    UIRange: () => UIRange,
    UIRating: () => UIRating,
    UIRichTextEditor: () => UIRichTextEditor,
    UISearch: () => UISearch,
    UISelect: () => UISelect,
    UIShortcut: () => UIShortcut,
    UISidebar: () => UISidebar,
    UISidebarItem: () => UISidebarItem,
    UISkeleton: () => UISkeleton,
    UISparkline: () => UISparkline,
    UISplitPanel: () => UISplitPanel,
    UIStatCard: () => UIStatCard,
    UIStep: () => UIStep,
    UIStepper: () => UIStepper,
    UISwitch: () => UISwitch,
    UITab: () => UITab,
    UITabs: () => UITabs,
    UITagInput: () => UITagInput,
    UITextarea: () => UITextarea,
    UITimePicker: () => UITimePicker,
    UITimeline: () => UITimeline,
    UITimelineItem: () => UITimelineItem,
    UIToolbar: () => UIToolbar,
    UITooltip: () => UITooltip,
    UITour: () => UITour,
    UITreeView: () => UITreeView,
    UIVirtualList: () => UIVirtualList,
    assessPasswordStrength: () => assessPasswordStrength,
    bindShortcut: () => bindShortcut,
    commands: () => commands,
    completeAccountRecovery: () => completeAccountRecovery,
    config: () => config2,
    confirm: () => confirm,
    confirmPasswordReset: () => confirmPasswordReset,
    consumeMagicLink: () => consumeMagicLink,
    createLifecycleScope: () => createLifecycleScope,
    createTotpSecret: () => createTotpSecret,
    decodeBase32: () => decodeBase32,
    disableSecondFactor: () => disableSecondFactor,
    encodeBase32: () => encodeBase32,
    focusFirst: () => focusFirst,
    formatShortcut: () => formatShortcut,
    formatShortcutParts: () => formatShortcutParts,
    generateRecoveryCodes: () => generateRecoveryCodes,
    generateTotp: () => generateTotp,
    getFocusable: () => getFocusable,
    hashRecoveryCode: () => hashRecoveryCode,
    icon: () => icon,
    iconConfig: () => config,
    icons: () => icons,
    matchesShortcut: () => matchesShortcut,
    normalizeShortcutKey: () => normalizeShortcutKey,
    oauth: () => oauth,
    parseShortcut: () => parseShortcut,
    passkey: () => passkey,
    passwordStrength: () => passwordStrength,
    prepareRecoveryCodes: () => prepareRecoveryCodes,
    requestMagicLink: () => requestMagicLink,
    requestPasswordReset: () => requestPasswordReset,
    resendSecondFactor: () => resendSecondFactor,
    restoreFocus: () => restoreFocus,
    sendVerificationEmail: () => sendVerificationEmail,
    shortcutLabel: () => shortcutLabel,
    startAccountRecovery: () => startAccountRecovery,
    theme: () => theme,
    toast: () => toast,
    totpUri: () => totpUri,
    verifyEmail: () => verifyEmail,
    verifySecondFactor: () => verifySecondFactor,
    verifyTotp: () => verifyTotp,
    version: () => version
  });

  // src/js/icon-data.js
  var LUCIDE_VERSION = "1.77.0";
  var ICONS = { "chevron-down": '<path d="m6 9 6 6 6-6" />', "chevron-up": '<path d="m18 15-6-6-6 6" />', "chevron-left": '<path d="m15 18-6-6 6-6" />', "chevron-right": '<path d="m9 18 6-6-6-6" />', "chevrons-left": '<path d="m11 17-5-5 5-5" /><path d="m18 17-5-5 5-5" />', "chevrons-right": '<path d="m6 17 5-5-5-5" /><path d="m13 17 5-5-5-5" />', "x": '<path d="M18 6 6 18" /><path d="m6 6 12 12" />', "check": '<path d="M20 6 9 17l-5-5" />', "search": '<path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" />', "copy": '<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />', "house": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />', "settings": '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /><circle cx="12" cy="12" r="3" />', "user": '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />', "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><path d="M16 3.128a4 4 0 0 1 0 7.744" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><circle cx="9" cy="7" r="4" />', "folder": '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />', "folder-open": '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />', "file-text": '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" />', "plus": '<path d="M5 12h14" /><path d="M12 5v14" />', "minus": '<path d="M5 12h14" />', "trash-2": '<path d="M10 11v6" /><path d="M14 11v6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />', "pencil": '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /><path d="m15 5 4 4" />', "bell": '<path d="M10.268 21a2 2 0 0 0 3.464 0" /><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />', "mail": '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /><rect x="2" y="4" width="20" height="16" rx="2" />', "info": '<circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />', "circle-alert": '<circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" />', "triangle-alert": '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" />', "circle-check": '<circle cx="12" cy="12" r="10" /><path d="m16 9-5.5 5.5L8 12" />', "circle-x": '<circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" />', "loader-circle": '<path d="M21 12a9 9 0 1 1-6.219-8.56" />', "ellipsis": '<circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />', "ellipsis-vertical": '<circle cx="12" cy="12" r="1" /><circle cx="12" cy="5" r="1" /><circle cx="12" cy="19" r="1" />', "panel-left": '<rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" />', "panel-left-close": '<rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" /><path d="m16 15-3-3 3-3" />', "panel-left-open": '<rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" /><path d="m14 9 3 3-3 3" />', "menu": '<path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" />', "sun": '<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />', "moon": '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />', "command": '<path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />', "arrow-right": '<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />', "arrow-up-right": '<path d="M7 7h10v10" /><path d="M7 17 17 7" />', "external-link": '<path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />', "download": '<path d="M12 15V3" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" />', "upload": '<path d="M12 3v12" /><path d="m17 8-5-5-5 5" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />', "log-out": '<path d="m16 17 5-5-5-5" /><path d="M21 12H9" /><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />', "star": '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />', "heart": '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />', "calendar": '<path d="M8 2v3" /><path d="M16 2v3" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" />', "clock": '<circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />', "layout-dashboard": '<rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" />', "chart-column": '<path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" />', "shield": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />', "lock": '<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />', "eye": '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" />', "eye-off": '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" /><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /><path d="m2 2 20 20" />', "link": '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />', "terminal": '<path d="M12 19h8" /><path d="m4 17 6-6-6-6" />', "palette": '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" /><circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />', "sparkles": '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /><path d="M20 2v4" /><path d="M22 4h-4" /><circle cx="4" cy="20" r="2" />', "circle-help": '<circle cx="12" cy="12" r="10" /><path d="M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5" /><path d="M12 17h.01" />', "corner-down-left": '<path d="M20 4v7a4 4 0 0 1-4 4H4" /><path d="m9 10-5 5 5 5" />', "arrow-up": '<path d="m5 12 7-7 7 7" /><path d="M12 19V5" />', "arrow-down": '<path d="M12 5v14" /><path d="m19 12-7 7-7-7" />', "bookmark": '<path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />', "inbox": '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12" /><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />', "send": '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" /><path d="m21.854 2.147-10.94 10.939" />', "funnel": '<path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" />', "refresh-cw": '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" />', "save": '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" /><path d="M7 3v4a1 1 0 0 0 1 1h7" />', "git-branch": '<path d="M15 6a9 9 0 0 0-9 9V3" /><circle cx="18" cy="6" r="3" /><circle cx="6" cy="18" r="3" />', "globe": '<circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" />', "layers": '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />', "package": '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /><path d="M12 22V12" /><polyline points="3.29 7 12 12 20.71 7" /><path d="m7.5 4.27 9 5.15" />', "book-open": '<path d="M12 5v16" /><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />', "rocket": '<path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" /><path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />', "zap": '<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" />', "type": '<path d="M12 4v16" /><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" /><path d="M9 20h6" />' };
  var ALIASES = { "home": "house", "alert-circle": "circle-alert", "alert-triangle": "triangle-alert", "check-circle": "circle-check", "x-circle": "circle-x", "loader": "loader-circle", "more-horizontal": "ellipsis", "more-vertical": "ellipsis-vertical", "trash": "trash-2", "edit": "pencil", "filter": "funnel", "help": "circle-help", "help-circle": "circle-help", "sidebar": "panel-left" };

  // src/js/core/dom.js
  var _n = 0;
  var uid = (p = "ui") => `${p}-${++_n}`;
  var define = (name, ctor) => {
    if (!customElements.get(name)) customElements.define(name, ctor);
  };
  var emit = (el, name, detail = {}, cancelable = false) => {
    const ev = new CustomEvent(name, { detail, bubbles: true, composed: true, cancelable });
    el.dispatchEvent(ev);
    return ev;
  };
  var bool = (el, name) => el.hasAttribute(name) && el.getAttribute(name) !== "false";
  var isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  function bindFormReset(element, callback) {
    const form = element?.closest?.("form");
    if (!form || typeof callback !== "function") return () => {
    };
    let active = true;
    const listener = (event) => {
      Promise.resolve().then(() => {
        if (!active || event.defaultPrevented || !element.isConnected || element.closest("form") !== form) return;
        callback(event);
      });
    };
    form.addEventListener("reset", listener);
    return () => {
      if (!active) return;
      active = false;
      form.removeEventListener("reset", listener);
    };
  }
  function h(tag, attrs = {}, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(kid));
    return el;
  }

  // src/js/core/form.js
  function createValidityProxy(owner, label = "Form value") {
    const proxy = h("input", {
      type: "text",
      class: "ui-sr-only",
      tabindex: "-1",
      autocomplete: "off",
      "aria-hidden": "true",
      "aria-label": label,
      "data-ui-validity-proxy": ""
    });
    proxy.addEventListener("invalid", (event) => {
      event.preventDefault();
      owner.reportValidity?.();
    });
    return proxy;
  }
  function syncValidityProxy(proxy, { disabled = false, required = false, value = "", valid = true, message = "Complete this field." } = {}) {
    if (!proxy) return;
    proxy.disabled = !!disabled;
    proxy.required = !!required && !disabled;
    proxy.value = value ? "1" : "";
    proxy.setCustomValidity(valid ? "" : message);
  }

  // src/js/core/search.js
  function fuzzy(text3, query) {
    const t = text3.toLowerCase(), q = query.toLowerCase().trim();
    if (!q) return { score: 0, ranges: [] };
    const i = t.indexOf(q);
    if (i >= 0) return { score: 100 - i - (t.length - q.length) * 0.1 + (i === 0 ? 20 : 0), ranges: [[i, i + q.length]] };
    let ti = 0, score = 0, last = -2;
    const ranges = [];
    for (const ch of q.replace(/\s+/g, "")) {
      const f = t.indexOf(ch, ti);
      if (f < 0) return null;
      if (f === last + 1) {
        score += 3;
        ranges[ranges.length - 1][1] = f + 1;
      } else {
        score += 1;
        ranges.push([f, f + 1]);
      }
      last = f;
      ti = f + 1;
    }
    return { score, ranges };
  }
  function highlight(text3, ranges = []) {
    const frag = document.createDocumentFragment();
    let pos = 0;
    for (const [a, b] of ranges) {
      if (a > pos) frag.append(text3.slice(pos, a));
      frag.append(h("mark", { class: "ui-mark", text: text3.slice(a, b) }));
      pos = b;
    }
    if (pos < text3.length) frag.append(text3.slice(pos));
    return frag;
  }

  // src/js/core/floating.js
  var hasPopover = () => typeof HTMLElement !== "undefined" && "popover" in HTMLElement.prototype;
  var floatLayer = null;
  var floatSequence = 0;
  var activeFloats = /* @__PURE__ */ new Set();
  var floatThemeListenerInstalled = false;
  function resolveThemeScope(context) {
    for (let node = context; node?.nodeType === 1; node = node.parentElement) {
      if (node.hasAttribute("data-ui-theme")) return node._uiThemeScope || node;
    }
    return document.documentElement;
  }
  function inheritedThemeValue(context, name) {
    const computed = getComputedStyle(context).getPropertyValue(name);
    if (computed) return computed;
    for (let node = context; node?.nodeType === 1; node = node.parentElement) {
      const inline = node.style?.getPropertyValue(name);
      if (inline) return inline;
    }
    return "";
  }
  function syncFloatThemes(event) {
    const changed = event.target;
    for (const el of activeFloats) {
      const context = el._uiFloatThemeSource;
      const scope = el._uiThemeScope || resolveThemeScope(context);
      if (!context?.isConnected || !scope?.isConnected || changed !== scope && !changed?.contains?.(scope)) continue;
      const mode = scope.getAttribute("data-ui-theme") || "dark";
      el.setAttribute("data-ui-theme", mode);
      for (const [name] of el._uiFloatSavedVars || []) {
        const value = inheritedThemeValue(context, name);
        if (value) el.style.setProperty(name, value);
      }
    }
  }
  function watchFloatThemes() {
    if (floatThemeListenerInstalled || typeof document === "undefined") return;
    document.addEventListener("ui-theme", syncFloatThemes);
    floatThemeListenerInstalled = true;
  }
  function unwatchFloatThemes() {
    if (!floatThemeListenerInstalled || activeFloats.size) return;
    document.removeEventListener("ui-theme", syncFloatThemes);
    floatThemeListenerInstalled = false;
  }
  function getFloatLayer() {
    if (floatLayer?.isConnected) return floatLayer;
    floatLayer = document.querySelector("[data-ui-floating-layer]");
    if (!floatLayer) {
      floatLayer = document.createElement("div");
      floatLayer.setAttribute("data-ui-floating-layer", "");
      Object.assign(floatLayer.style, {
        position: "fixed",
        inset: "0",
        zIndex: "1800",
        pointerEvents: "none",
        isolation: "isolate",
        overflow: "visible"
      });
      (document.body || document.documentElement).append(floatLayer);
    }
    return floatLayer;
  }
  function portalFloat(el) {
    if (el._uiFloatMode && el.parentNode === floatLayer) {
      el.style.zIndex = String(++floatSequence);
      return;
    }
    const inherited = [];
    el._uiFloatThemeSource = el._uiThemeSource || el.parentElement;
    el._uiThemeScope ||= resolveThemeScope(el._uiFloatThemeSource);
    if (typeof getComputedStyle === "function") {
      const computed = getComputedStyle(el);
      const context = el._uiFloatThemeSource;
      const inheritedTheme = context ? getComputedStyle(context) : null;
      const names = /* @__PURE__ */ new Set();
      for (const style of [computed, inheritedTheme]) {
        if (!style) continue;
        for (let i = 0; i < style.length; i++) {
          const name = style[i];
          if (name.startsWith("--")) names.add(name);
        }
      }
      for (const name of names) {
        const value = context && inheritedThemeValue(context, name) || computed.getPropertyValue(name);
        if (value) inherited.push([name, value, el.style.getPropertyValue(name), el.style.getPropertyPriority(name)]);
      }
    }
    el._uiFloatParent = el.parentElement?.closest(".ui-float[data-open]") || null;
    if (el.parentNode && !el._uiFloatPlaceholder) {
      el._uiFloatPlaceholder = document.createComment("ui-float-origin");
      el.parentNode.insertBefore(el._uiFloatPlaceholder, el);
    }
    const layer = getFloatLayer();
    if (el.parentNode !== layer) layer.append(el);
    el._uiFloatSavedVars = inherited.map(([name, value, oldValue, priority]) => {
      el.style.setProperty(name, value);
      return [name, oldValue, priority];
    });
    activeFloats.add(el);
    watchFloatThemes();
    if (el._uiFloatSavedZ == null) el._uiFloatSavedZ = el.style.zIndex;
    el.style.zIndex = String(++floatSequence);
    el._uiFloatMode = "portal";
  }
  function restoreFloat(el) {
    const marker = el._uiFloatPlaceholder;
    if (marker?.parentNode) marker.parentNode.insertBefore(el, marker);
    else el.remove();
    marker?.remove();
    el._uiFloatPlaceholder = null;
    activeFloats.delete(el);
    el._uiFloatThemeSource = null;
    el._uiThemeScope = null;
    for (const [name, value, priority] of el._uiFloatSavedVars || []) {
      if (value) el.style.setProperty(name, value, priority);
      else el.style.removeProperty(name);
    }
    el._uiFloatSavedVars = null;
    if (el._uiFloatSavedZ != null) el.style.zIndex = el._uiFloatSavedZ;
    else el.style.removeProperty("z-index");
    el._uiFloatSavedZ = null;
    el._uiFloatParent = null;
    el._uiFloatMode = null;
    unwatchFloatThemes();
  }
  function floatEl(el) {
    el.classList.add("ui-float");
    if (hasPopover()) el.setAttribute("popover", "manual");
    return el;
  }
  function showFloat(el) {
    el.setAttribute("data-open", "");
    portalFloat(el);
    if (hasPopover() && el.hasAttribute("popover")) {
      try {
        if (!el.matches(":popover-open")) el.showPopover();
        el._uiFloatMode = "native-portal";
      } catch (_) {
        el.removeAttribute("popover");
      }
    }
  }
  function closeFloatChildren(parent) {
    const depth = (el) => {
      let n = 0;
      for (let p = el._uiFloatParent; p; p = p._uiFloatParent) n++;
      return n;
    };
    const children = [...activeFloats].filter((el) => {
      for (let p = el._uiFloatParent; p; p = p._uiFloatParent) if (p === parent) return true;
      return false;
    }).sort((x, y) => depth(y) - depth(x));
    for (const child of children) {
      if (typeof child._uiFloatCloseFromParent === "function") child._uiFloatCloseFromParent();
      else hideFloat(child);
    }
  }
  function hideFloat(el) {
    if (!el) return;
    closeFloatChildren(el);
    el.removeAttribute("data-open");
    if (el._uiFloatMode === "native-portal") {
      try {
        if (el.matches(":popover-open")) el.hidePopover();
      } catch (_) {
      }
    }
    if (el._uiFloatMode === "portal" || el._uiFloatMode === "native-portal") restoreFloat(el);
  }
  function morphSurface(anchor, surface, opening = true) {
    if (!anchor || !surface || typeof surface.animate !== "function") return null;
    if (globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return null;
    const a = anchor.getBoundingClientRect();
    const b = surface.getBoundingClientRect();
    if (!a.width || !a.height || !b.width || !b.height) return null;
    const originX = (a.left + a.width / 2 - b.left) / b.width * 100;
    const originY = (a.top + a.height / 2 - b.top) / b.height * 100;
    const scaleX = Math.max(0.12, Math.min(1, a.width / b.width));
    const scaleY = Math.max(0.12, Math.min(1, a.height / b.height));
    surface.style.transformOrigin = originX + "% " + originY + "%";
    const from = { opacity: 0, transform: "scale(" + scaleX + "," + scaleY + ")" };
    const to = { opacity: 1, transform: "scale(1,1)" };
    return surface.animate(opening ? [from, to] : [to, from], {
      duration: opening ? 190 : 145,
      easing: opening ? "cubic-bezier(.16,1,.3,1)" : "cubic-bezier(.4,0,1,1)",
      fill: "both"
    });
  }
  function inheritTheme(from, to) {
    to._uiThemeSource = from;
    const scope = resolveThemeScope(from);
    to._uiThemeScope = scope;
    to.setAttribute("data-ui-theme", scope.getAttribute("data-ui-theme") || "dark");
  }
  function place(anchor, floating, { placement = "bottom", offset = 8, matchWidth = false, width = null } = {}) {
    if (!anchor || !floating) return;
    const a = anchor.getBoundingClientRect();
    const vw = Math.max(1, document.documentElement.clientWidth || window.innerWidth);
    const vh = Math.max(1, document.documentElement.clientHeight || window.innerHeight);
    const pad2 = 8;
    const targetWidth = width != null && Number.isFinite(Number(width)) ? Math.max(0, Number(width)) : matchWidth ? a.width : null;
    floating.style.minWidth = targetWidth == null ? "" : `${targetWidth}px`;
    floating.style.width = targetWidth == null ? "" : `${targetWidth}px`;
    floating.style.maxWidth = `${Math.max(120, vw - pad2 * 2)}px`;
    floating.style.inset = "auto";
    floating.style.right = "auto";
    floating.style.bottom = "auto";
    floating.style.maxHeight = "";
    floating.style.overflowY = "";
    floating.style.left = "0px";
    floating.style.top = "0px";
    const f = floating.getBoundingClientRect();
    const [requestedSide, align = "center"] = placement.split("-");
    const opposite = { top: "bottom", bottom: "top", left: "right", right: "left" };
    let side = ["top", "bottom", "left", "right"].includes(requestedSide) ? requestedSide : "bottom";
    const verticalRoom = (value) => value === "bottom" ? vh - a.bottom - offset - pad2 : a.top - offset - pad2;
    const horizontalRoom = (value) => value === "right" ? vw - a.right - offset - pad2 : a.left - offset - pad2;
    if (side === "top" || side === "bottom") {
      if (f.height > verticalRoom(side) && verticalRoom(opposite[side]) > verticalRoom(side)) side = opposite[side];
    } else if (f.width > horizontalRoom(side) && horizontalRoom(opposite[side]) > horizontalRoom(side)) {
      side = opposite[side];
    }
    const verticalSide = side === "top" || side === "bottom" ? side : a.top > vh - a.bottom ? "top" : "bottom";
    const availableHeight = Math.max(80, Math.floor(verticalRoom(verticalSide)));
    const maxHeight = Math.min(vh - pad2 * 2, availableHeight);
    floating.style.maxHeight = `${maxHeight}px`;
    floating.style.setProperty("--ui-float-available-height", `${maxHeight}px`);
    if (f.height > maxHeight) floating.style.overflowY = "auto";
    const finalRect = floating.getBoundingClientRect();
    let x, y;
    if (side === "top" || side === "bottom") {
      y = side === "top" ? a.top - finalRect.height - offset : a.bottom + offset;
      x = align === "start" ? a.left : align === "end" ? a.right - finalRect.width : a.left + (a.width - finalRect.width) / 2;
    } else {
      x = side === "left" ? a.left - finalRect.width - offset : a.right + offset;
      y = align === "start" ? a.top : align === "end" ? a.bottom - finalRect.height : a.top + (a.height - finalRect.height) / 2;
    }
    x = Math.max(pad2, Math.min(x, vw - finalRect.width - pad2));
    y = Math.max(pad2, Math.min(y, vh - Math.min(finalRect.height, maxHeight) - pad2));
    floating.style.left = `${Math.round(x)}px`;
    floating.style.top = `${Math.round(y)}px`;
    floating.setAttribute("data-placement", side);
  }
  function whileOpen({ anchor, floating, onClose, reposition, escape = true }) {
    const insideChildFloat = (target) => {
      const layer = getFloatLayer();
      return [...layer.querySelectorAll(".ui-float[data-open]")].some((panel) => {
        if (!panel.contains(target)) return false;
        for (let parent = panel._uiFloatParent; parent; parent = parent._uiFloatParent) {
          if (parent === floating) return true;
        }
        return false;
      });
    };
    const down = (e) => {
      if (!floating.contains(e.target) && !anchor.contains(e.target) && !insideChildFloat(e.target)) onClose("outside");
    };
    const key = (e) => {
      if (e.key !== "Escape" || insideChildFloat(e.target)) return;
      e.stopPropagation();
      onClose("escape");
    };
    let frame = 0;
    const move = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        reposition();
      });
    };
    document.addEventListener("pointerdown", down, true);
    if (escape) document.addEventListener("keydown", key, true);
    window.addEventListener("resize", move, { passive: true });
    window.addEventListener("scroll", move, { capture: true, passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      document.removeEventListener("pointerdown", down, true);
      document.removeEventListener("keydown", key, true);
      window.removeEventListener("resize", move);
      window.removeEventListener("scroll", move, true);
    };
  }

  // src/js/core/timing.js
  var debounce = (fn, ms) => {
    let timer = null;
    const run = (...args) => {
      if (timer !== null) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        fn(...args);
      }, ms);
    };
    run.cancel = () => {
      if (timer !== null) clearTimeout(timer);
      timer = null;
    };
    return run;
  };

  // src/js/core/lifecycle.js
  function createLifecycleScope() {
    const cleanups = /* @__PURE__ */ new Set();
    let disposed = false;
    const add = (cleanup) => {
      if (typeof cleanup !== "function") throw new TypeError("Lifecycle cleanup must be a function.");
      if (disposed) {
        cleanup();
        return () => {
        };
      }
      let active = true;
      const dispose = () => {
        if (!active) return;
        active = false;
        cleanups.delete(dispose);
        cleanup();
      };
      cleanups.add(dispose);
      return dispose;
    };
    const listen = (target, type, listener, options) => {
      if (!target?.addEventListener || !target?.removeEventListener) throw new TypeError("A valid event target is required.");
      target.addEventListener(type, listener, options);
      return add(() => target.removeEventListener(type, listener, options));
    };
    const observe = (observer) => {
      if (!observer || typeof observer.disconnect !== "function") throw new TypeError("A disconnectable observer is required.");
      return add(() => observer.disconnect());
    };
    const timeout = (callback, delay = 0) => {
      let id = setTimeout(() => {
        cancel();
        if (!disposed) callback();
      }, delay);
      const cancel = add(() => clearTimeout(id));
      return cancel;
    };
    const interval = (callback, delay = 0) => {
      const id = setInterval(() => {
        if (!disposed) callback();
      }, delay);
      return add(() => clearInterval(id));
    };
    const frame = (callback) => {
      const request = globalThis.requestAnimationFrame || ((fn) => setTimeout(() => fn(Date.now()), 16));
      const cancelFrame = globalThis.cancelAnimationFrame || clearTimeout;
      const id = request((time) => {
        cancel();
        if (!disposed) callback(time);
      });
      const cancel = add(() => cancelFrame(id));
      return cancel;
    };
    const controller = () => {
      const value = new AbortController();
      add(() => value.abort());
      return value;
    };
    const clear = () => {
      if (disposed) return;
      disposed = true;
      const pending2 = [...cleanups].reverse();
      cleanups.clear();
      for (const cleanup of pending2) cleanup();
    };
    return Object.freeze({
      add,
      listen,
      observe,
      timeout,
      interval,
      frame,
      controller,
      clear,
      get disposed() {
        return disposed;
      },
      get size() {
        return cleanups.size;
      }
    });
  }

  // src/js/core/focus.js
  var FOCUSABLE = [
    "a[href]",
    "area[href]",
    "button:not([disabled])",
    'input:not([disabled]):not([type="hidden"])',
    "select:not([disabled])",
    "textarea:not([disabled])",
    '[tabindex]:not([tabindex="-1"])',
    "audio[controls]",
    "video[controls]",
    '[contenteditable="true"]'
  ].join(",");
  function getFocusable(container) {
    if (!container?.querySelectorAll) return [];
    return [...container.querySelectorAll(FOCUSABLE)].filter(
      (element) => !element.hidden && !element.closest('[hidden], [inert], [aria-hidden="true"]') && element.getAttribute("aria-disabled") !== "true" && element.getClientRects().length > 0
    );
  }
  function focusFirst(container, options) {
    const target = getFocusable(container)[0];
    if (!target) return false;
    target.focus(options);
    return true;
  }
  function restoreFocus(element, options) {
    if (!element?.isConnected || typeof element.focus !== "function") return false;
    element.focus(options);
    return true;
  }

  // src/js/core/keyboard.js
  var MODIFIERS = /* @__PURE__ */ new Set(["ctrl", "control", "meta", "cmd", "command", "alt", "option", "shift", "mod"]);
  var KEY_ALIASES = { " ": "space", esc: "escape", return: "enter", spacebar: "space", del: "delete", up: "arrowup", down: "arrowdown", left: "arrowleft", right: "arrowright" };
  function platformIsMac() {
    const platform = globalThis.navigator?.userAgentData?.platform || globalThis.navigator?.platform || globalThis.navigator?.userAgent || "";
    return /mac|iphone|ipad|ipod/i.test(platform);
  }
  function normalizeShortcutKey(value) {
    const key = String(value ?? "").trim().toLowerCase();
    return KEY_ALIASES[key] || key;
  }
  function parseShortcut(value) {
    const parts = String(value ?? "").split("+").map((part) => part.trim().toLowerCase()).filter(Boolean);
    if (!parts.length) return null;
    const key = normalizeShortcutKey(parts.pop());
    if (!key || MODIFIERS.has(key) || ["none", "off", "false"].includes(key)) return null;
    const modifiers = /* @__PURE__ */ new Set();
    for (const modifier of parts) {
      if (!MODIFIERS.has(modifier)) return null;
      modifiers.add({ control: "ctrl", cmd: "meta", command: "meta", option: "alt" }[modifier] || modifier);
    }
    return { key, modifiers };
  }
  function matchesShortcut(event, shortcut, options = {}) {
    if (!event || event.defaultPrevented || event.isComposing || event.keyCode === 229) return false;
    if (options.ignoreRepeat !== false && event.repeat) return false;
    const parsed = typeof shortcut === "string" ? parseShortcut(shortcut) : shortcut;
    if (!parsed) return false;
    const mac = options.isMac ?? platformIsMac();
    const wantsCtrl = parsed.modifiers.has("ctrl") || parsed.modifiers.has("mod") && !mac;
    const wantsMeta = parsed.modifiers.has("meta") || parsed.modifiers.has("mod") && mac;
    const wantsAlt = parsed.modifiers.has("alt");
    const wantsShift = parsed.modifiers.has("shift");
    const key = normalizeShortcutKey(event.key);
    const code = String(event.code || "").toLowerCase();
    const codeMatches = code === parsed.key || parsed.key.length === 1 && code === "key" + parsed.key;
    const legacyMatches = parsed.key.length === 1 && event.keyCode === parsed.key.toUpperCase().charCodeAt(0);
    return (key === parsed.key || codeMatches || legacyMatches) && event.ctrlKey === wantsCtrl && event.metaKey === wantsMeta && event.altKey === wantsAlt && event.shiftKey === wantsShift;
  }
  function formatShortcutParts(value, options = {}) {
    const parsed = parseShortcut(value);
    if (!parsed) return [];
    const mac = options.isMac ?? platformIsMac();
    const parts = [];
    if (parsed.modifiers.has("mod")) parts.push(mac ? "\u2318" : "Ctrl");
    if (parsed.modifiers.has("ctrl")) parts.push(mac ? "\u2303" : "Ctrl");
    if (parsed.modifiers.has("meta")) parts.push(mac ? "\u2318" : "Win");
    if (parsed.modifiers.has("alt")) parts.push(mac ? "\u2325" : "Alt");
    if (parsed.modifiers.has("shift")) parts.push(mac ? "\u21E7" : "Shift");
    const keyLabels = { escape: "Esc", enter: "Enter", space: "Space", tab: "Tab", backspace: "Backspace", delete: "Del", arrowup: "\u2191", arrowdown: "\u2193", arrowleft: "\u2190", arrowright: "\u2192", home: "Home", end: "End", pageup: "PgUp", pagedown: "PgDn" };
    parts.push(keyLabels[parsed.key] || (parsed.key.length === 1 ? parsed.key.toUpperCase() : parsed.key.charAt(0).toUpperCase() + parsed.key.slice(1)));
    return parts;
  }
  function formatShortcut(value, options = {}) {
    return formatShortcutParts(value, options).join(options.separator ?? " ");
  }
  function bindShortcut(target, shortcut, callback, options = {}) {
    if (!target?.addEventListener || !target?.removeEventListener) throw new TypeError("A valid event target is required.");
    if (typeof callback !== "function") throw new TypeError("Shortcut callback must be a function.");
    const parsed = parseShortcut(shortcut);
    if (!parsed) throw new TypeError("Shortcut must include a key and valid modifiers.");
    const handler = (event) => {
      if (!options.allowInEditable) {
        const path = event.composedPath?.() || [];
        const active2 = target.ownerDocument?.activeElement || globalThis.document?.activeElement;
        const editable = [...path, active2].some((node) => node?.matches?.('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"]'));
        if (editable) return;
      }
      if (!matchesShortcut(event, parsed, options)) return;
      if (options.preventDefault !== false) event.preventDefault();
      if (options.stopPropagation) event.stopPropagation();
      callback(event);
    };
    target.addEventListener("keydown", handler, options.capture ?? false);
    let active = true;
    const cleanup = () => {
      if (!active) return;
      active = false;
      target.removeEventListener("keydown", handler, options.capture ?? false);
      options.signal?.removeEventListener("abort", cleanup);
    };
    if (options.signal?.aborted) cleanup();
    else options.signal?.addEventListener("abort", cleanup, { once: true });
    return cleanup;
  }

  // src/js/icons.js
  var registry = new Map(Object.entries(ICONS));
  var pending = /* @__PURE__ */ new Map();
  var failed = /* @__PURE__ */ new Set();
  var resolve = (n) => ALIASES[n] || n;
  var config = { cdn: `https://cdn.jsdelivr.net/npm/lucide-static@${LUCIDE_VERSION}/icons/` };
  function svgFor(name) {
    const inner = registry.get(resolve(name));
    if (!inner) return "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${inner}</svg>`;
  }
  function icon(name, size) {
    const el = document.createElement("ui-icon");
    el.setAttribute("name", name);
    if (size) el.style.setProperty("--ui-icon-size", typeof size === "number" ? `${size}px` : size);
    return el;
  }
  var icons = {
    has: (n) => registry.has(resolve(n)),
    register(name, inner) {
      registry.set(name, inner.replace(/^<svg[^>]*>|<\/svg>$/g, ""));
      document.querySelectorAll(`ui-icon[name="${name}"]`).forEach((e) => e.render?.());
    },
    registerAll(map) {
      Object.entries(map).forEach(([k, v]) => icons.register(k, v));
    },
    /** Load any Lucide icon not in the bundled set from the CDN (automatic on first use). */
    load(name) {
      const n = resolve(name);
      if (registry.has(n) || failed.has(n)) return Promise.resolve(registry.has(n));
      if (!pending.has(n)) pending.set(n, fetch(`${config.cdn}${n}.svg`).then((r) => {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      }).then((t) => {
        icons.register(n, t.replace(/<!--[\s\S]*?-->/g, "").replace(/<svg[^>]*>/, "").replace("</svg>", "").trim());
        return true;
      }).catch(() => {
        failed.add(n);
        console.warn(`[omorphia] Unknown icon "${name}".`);
        return false;
      }).finally(() => pending.delete(n)));
      return pending.get(n);
    }
  };
  var UIIcon = class extends HTMLElement {
    static observedAttributes = ["name", "size", "stroke", "label"];
    connectedCallback() {
      this.render();
    }
    attributeChangedCallback() {
      if (this.isConnected) this.render();
    }
    render() {
      const name = this.getAttribute("name");
      if (!name) {
        this.innerHTML = "";
        return;
      }
      const size = this.getAttribute("size");
      if (size) this.style.setProperty("--ui-icon-size", /^\d+$/.test(size) ? `${size}px` : size);
      const stroke = this.getAttribute("stroke");
      if (stroke) this.style.setProperty("--ui-icon-stroke", stroke);
      const label = this.getAttribute("label");
      if (label) {
        this.setAttribute("role", "img");
        this.setAttribute("aria-label", label);
      } else {
        this.setAttribute("aria-hidden", "true");
      }
      const svg = svgFor(name);
      if (svg) this.innerHTML = svg;
      else {
        this.innerHTML = "";
        icons.load(name);
      }
    }
  };
  define("ui-icon", UIIcon);

  // src/js/config.js
  var config2 = { toastPosition: "bottom-right" };

  // src/js/components/toast.js
  var region;
  var ICON = {
    success: "circle-check",
    danger: "circle-x",
    error: "circle-x",
    warning: "triangle-alert",
    info: "info",
    neutral: "bell"
  };
  function getRegion() {
    if (!region || !region.isConnected) {
      region = h("div", {
        class: "ui-toast-region",
        role: "region",
        "aria-label": "Notifications",
        "aria-live": "polite",
        "aria-relevant": "additions"
      });
      region.setAttribute("popover", "manual");
      document.body.append(region);
    }
    region.dataset.position = config2.toastPosition;
    hideFloat(region);
    showFloat(region);
    return region;
  }
  function toast(opts = {}) {
    const o = typeof opts === "string" ? { title: opts } : opts;
    const variant = o.variant || "neutral";
    const durationValue = Number(o.duration ?? 5e3);
    const duration = Number.isFinite(durationValue) ? Math.max(0, durationValue) : 0;
    const close = h("button", {
      class: "ui-btn ui-btn--subtle ui-btn--icon ui-btn--sm ui-toast-close",
      type: "button",
      "aria-label": "Dismiss notification"
    }, icon("x"));
    const body = h(
      "div",
      { class: "ui-toast-body" },
      o.title && h("p", { class: "ui-toast-title", text: o.title }),
      o.description && h("p", { class: "ui-toast-desc", text: o.description })
    );
    const el = h("div", {
      class: `ui-toast ui-toast--${variant}`,
      role: variant === "danger" || variant === "error" ? "alert" : "status"
    }, icon(ICON[variant] || "bell"), body, close);
    let timer = null;
    let startedAt = 0;
    let remaining = duration;
    let dismissed = false;
    const paused = /* @__PURE__ */ new Set();
    const startTimer = () => {
      if (duration <= 0 || timer || paused.size || dismissed) return;
      startedAt = Date.now();
      timer = setTimeout(dismiss, remaining);
    };
    const pauseTimer = (reason) => {
      paused.add(reason);
      if (!timer) return;
      clearTimeout(timer);
      timer = null;
      remaining = Math.max(0, remaining - (Date.now() - startedAt));
    };
    const resumeTimer = (reason) => {
      paused.delete(reason);
      startTimer();
    };
    const onPointerEnter = () => pauseTimer("pointer");
    const onPointerLeave = () => resumeTimer("pointer");
    const onFocusIn = () => pauseTimer("focus");
    const onFocusOut = (event) => {
      if (!el.contains(event.relatedTarget)) resumeTimer("focus");
    };
    const onVisibilityChange = () => {
      if (document.hidden) pauseTimer("visibility");
      else resumeTimer("visibility");
    };
    const onWindowBlur = () => pauseTimer("window");
    const onWindowFocus = () => resumeTimer("window");
    const removeTimerListeners = () => {
      el.removeEventListener("pointerenter", onPointerEnter);
      el.removeEventListener("pointerleave", onPointerLeave);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("blur", onWindowBlur);
      window.removeEventListener("focus", onWindowFocus);
    };
    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      if (timer) clearTimeout(timer);
      timer = null;
      removeTimerListeners();
      if (!el.isConnected) return;
      el.classList.add("is-leaving");
      const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      setTimeout(() => {
        el.remove();
        if (!region?.children.length) hideFloat(region);
      }, reducedMotion ? 0 : 160);
      o.onDismiss?.();
    };
    if (o.action) {
      const action = h("button", {
        class: "ui-btn ui-btn--subtle ui-btn--sm ui-toast-action",
        type: "button",
        text: o.action.label,
        onclick: () => {
          try {
            o.action.onClick?.();
          } finally {
            dismiss();
          }
        }
      });
      body.append(h("div", { class: "ui-toast-actions" }, action));
    }
    close.addEventListener("click", dismiss);
    const r = getRegion();
    r.append(el);
    if (duration > 0) {
      el.addEventListener("pointerenter", onPointerEnter);
      el.addEventListener("pointerleave", onPointerLeave);
      el.addEventListener("focusin", onFocusIn);
      el.addEventListener("focusout", onFocusOut);
      document.addEventListener("visibilitychange", onVisibilityChange);
      window.addEventListener("blur", onWindowBlur);
      window.addEventListener("focus", onWindowFocus);
      if (document.hidden) paused.add("visibility");
      startTimer();
    }
    return { dismiss, element: el };
  }

  // src/js/components/button.js
  var UIButton = class extends HTMLElement {
    static observedAttributes = ["variant", "size", "icon", "icon-end", "loading", "disabled", "type", "label", "aria-label", "aria-haspopup", "aria-controls", "aria-expanded", "aria-describedby"];
    connectedCallback() {
      if (!this.button) {
        const kids = [...this.childNodes];
        this.button = h("button", { class: "ui-btn" });
        this.labelEl = h("span", { class: "ui-btn-label" });
        kids.forEach((k) => this.labelEl.append(k));
        this.append(this.button);
      }
      this.render();
    }
    attributeChangedCallback() {
      if (this.button) this.render();
    }
    render() {
      const b = this.button, v = this.getAttribute("variant") || "secondary", s = this.getAttribute("size");
      const hasText = !!this.labelEl.textContent.trim() || this.labelEl.children.length > 0;
      b.className = ["ui-btn", `ui-btn--${v}`, s && s !== "md" && `ui-btn--${s}`, !hasText && "ui-btn--icon", bool(this, "loading") && "is-loading"].filter(Boolean).join(" ");
      b.type = this.getAttribute("type") || "button";
      b.disabled = bool(this, "disabled") || bool(this, "loading");
      bool(this, "loading") ? b.setAttribute("aria-busy", "true") : b.removeAttribute("aria-busy");
      const label = this.getAttribute("label") || this.getAttribute("aria-label");
      label ? b.setAttribute("aria-label", label) : b.removeAttribute("aria-label");
      for (const name of ["aria-haspopup", "aria-controls", "aria-expanded", "aria-describedby"]) {
        const value = this.getAttribute(name);
        value == null ? b.removeAttribute(name) : b.setAttribute(name, value);
      }
      if (!hasText && !label) console.warn("[omorphia] Icon-only <ui-button> needs a label attribute for screen readers.", this);
      const start = this.getAttribute("icon"), end = this.getAttribute("icon-end");
      b.replaceChildren(...[start && icon(start), hasText && this.labelEl, end && icon(end)].filter(Boolean));
    }
    focus(o) {
      this.button?.focus(o);
    }
    click() {
      this.button?.click();
    }
    get loading() {
      return bool(this, "loading");
    }
    set loading(v) {
      this.toggleAttribute("loading", !!v);
    }
    get disabled() {
      return bool(this, "disabled");
    }
    set disabled(v) {
      this.toggleAttribute("disabled", !!v);
    }
  };
  define("ui-button", UIButton);

  // src/js/components/copy-button.js
  var UICopyButton = class extends HTMLElement {
    static observedAttributes = ["value", "target", "label", "copied-label", "disabled", "variant", "size", "timeout"];
    constructor() {
      super();
      this._copied = false;
      this._timer = null;
      this._onClick = () => this.copy();
    }
    connectedCallback() {
      if (!this.button) {
        this.button = h("button", { class: "ui-btn ui-btn--subtle ui-copy-button__control", type: "button" });
        this.status = h("span", { class: "ui-sr-only", "aria-live": "polite", "aria-atomic": "true" });
        this.append(this.button, this.status);
      }
      this.button.addEventListener("click", this._onClick);
      this.render();
    }
    disconnectedCallback() {
      this.button?.removeEventListener("click", this._onClick);
      if (this._timer !== null) clearTimeout(this._timer);
      this._timer = null;
      this._copied = false;
    }
    attributeChangedCallback() {
      if (this.isConnected) this.render();
    }
    render() {
      if (!this.button) return;
      const variant = ["primary", "secondary", "subtle", "destructive"].includes(this.getAttribute("variant")) ? this.getAttribute("variant") : "subtle";
      const size = ["sm", "md", "lg"].includes(this.getAttribute("size")) ? this.getAttribute("size") : "md";
      const label = this._copied ? this.getAttribute("copied-label") || "Copied" : this.getAttribute("label") || "Copy";
      this.button.className = [
        "ui-btn",
        `ui-btn--${variant}`,
        size !== "md" && `ui-btn--${size}`,
        "ui-copy-button__control"
      ].filter(Boolean).join(" ");
      this.button.disabled = this.hasAttribute("disabled");
      this.button.setAttribute("aria-label", label);
      this.button.replaceChildren(icon(this._copied ? "check" : "copy"), document.createTextNode(label));
    }
    get value() {
      return this.getAttribute("value") ?? "";
    }
    set value(value) {
      this.setAttribute("value", String(value ?? ""));
    }
    get target() {
      return this.getAttribute("target") || "";
    }
    set target(value) {
      value ? this.setAttribute("target", value) : this.removeAttribute("target");
    }
    get disabled() {
      return this.hasAttribute("disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", Boolean(value));
    }
    _resolveValue() {
      const selector = this.getAttribute("target");
      if (selector) {
        let target;
        try {
          const root = this.getRootNode();
          target = root?.querySelector?.(selector) || document.querySelector(selector);
        } catch {
          throw new Error("The copy target selector is invalid.");
        }
        if (!target) throw new Error("The copy target could not be found.");
        const value = "value" in target ? target.value : target.textContent;
        return String(value ?? "");
      }
      if (this.hasAttribute("value")) return this.getAttribute("value") ?? "";
      throw new Error("Set a value or target before copying.");
    }
    async copy() {
      if (this.disabled) return false;
      try {
        const value = this._resolveValue();
        if (!navigator.clipboard?.writeText) throw new Error("The Clipboard API is unavailable in this context.");
        await navigator.clipboard.writeText(value);
        if (!this.isConnected) return true;
        if (this._timer !== null) clearTimeout(this._timer);
        this._copied = true;
        this.render();
        if (this.status) this.status.textContent = this.getAttribute("copied-label") || "Copied";
        emit(this, "ui-copy", { value });
        const timeoutValue = this.getAttribute("timeout");
        const requestedTimeout = timeoutValue === null ? 1600 : Number(timeoutValue);
        const timeout = Number.isFinite(requestedTimeout) && requestedTimeout >= 0 ? requestedTimeout : 1600;
        this._timer = setTimeout(() => {
          this._timer = null;
          this._copied = false;
          this.render();
          if (this.status) this.status.textContent = "";
        }, timeout);
        return true;
      } catch (error) {
        if (this.isConnected) {
          this._copied = false;
          this.render();
          if (this.status) this.status.textContent = "Copy failed";
          emit(this, "ui-copy-error", { message: error instanceof Error ? error.message : String(error) });
        }
        return false;
      }
    }
  };
  define("ui-copy-button", UICopyButton);

  // src/js/components/oauth.js
  var PROVIDERS = {
    google: { name: "Google", logo: "google", mode: "google", scope: "openid email profile", uxMode: "popup" },
    discord: { name: "Discord", logo: "discord", mode: "pkce", authorizationUrl: "https://discord.com/oauth2/authorize", scope: "identify email" },
    github: { name: "GitHub", logo: "github", mode: "pkce", authorizationUrl: "https://github.com/login/oauth/authorize", scope: "read:user user:email" }
  };
  var providerConfigs = /* @__PURE__ */ new Map();
  var googleLoads = /* @__PURE__ */ new WeakMap();
  var STORAGE_PREFIX = "omorphia:oauth:";
  var STATE_TTL = 10 * 60 * 1e3;
  var RESERVED_PARAMS = /* @__PURE__ */ new Set([
    "response_type",
    "client_id",
    "redirect_uri",
    "scope",
    "state",
    "code_challenge",
    "code_challenge_method",
    "code_verifier",
    "nonce"
  ]);
  function providerKey(provider) {
    const key = String(provider || "").trim().toLowerCase();
    if (!/^[a-z0-9][a-z0-9_-]*$/.test(key)) {
      throw new TypeError("OAuth provider names may contain letters, numbers, hyphens, and underscores.");
    }
    return key;
  }
  function validateConfig(config3) {
    if (!config3 || typeof config3 !== "object" || Array.isArray(config3)) {
      throw new TypeError("OAuth provider configuration must be an object.");
    }
    const seen = /* @__PURE__ */ new WeakSet();
    const inspect = (value) => {
      if (!value || typeof value !== "object" || seen.has(value)) return;
      seen.add(value);
      for (const [key, child] of Object.entries(value)) {
        if (/client[_-]?secret/i.test(key)) {
          throw new Error("Client secrets must never be configured in browser-side Omorphia code. Exchange authorization codes on your server.");
        }
        inspect(child);
      }
    };
    inspect(config3);
    return config3;
  }
  function titleCase(provider) {
    return provider.split(/[-_]/).map((part) => part ? part[0].toUpperCase() + part.slice(1) : "").join(" ");
  }
  function getView(source) {
    return source?.ownerDocument?.defaultView || (typeof window !== "undefined" ? window : null);
  }
  function base64Url(bytes, view) {
    let binary = "";
    bytes.forEach((byte) => {
      binary += String.fromCharCode(byte);
    });
    return view.btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }
  function randomToken(view, length = 32) {
    if (!view?.crypto?.getRandomValues) {
      throw new Error("A secure browser crypto implementation is required for OAuth.");
    }
    const bytes = new Uint8Array(length);
    view.crypto.getRandomValues(bytes);
    return base64Url(bytes, view);
  }
  function normalizeScope(scope) {
    if (Array.isArray(scope)) return scope.map((item) => String(item).trim()).filter(Boolean).join(" ");
    return String(scope || "").trim().replace(/\s+/g, " ");
  }
  function validateHttpsUrl(value, label) {
    let url;
    try {
      url = new URL(value);
    } catch {
      throw new Error(label + " must be an absolute URL.");
    }
    const localHttp = url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if (url.protocol !== "https:" && !localHttp) {
      throw new Error(label + " must use HTTPS (HTTP is allowed only on localhost).");
    }
    return url;
  }
  function resolveConfig(provider, overrides = {}) {
    const key = providerKey(provider);
    const preset = PROVIDERS[key] || { name: titleCase(key), logo: key, mode: "pkce" };
    const config3 = { ...preset, ...providerConfigs.get(key) || {}, ...overrides };
    validateConfig(config3);
    config3.provider = key;
    config3.name = config3.name || titleCase(key);
    config3.scope = normalizeScope(config3.scope);
    return config3;
  }
  function saveRequest(view, state, request) {
    try {
      view.sessionStorage.setItem(STORAGE_PREFIX + state, JSON.stringify(request));
    } catch {
      throw new Error("OAuth state could not be stored in sessionStorage. Check browser privacy settings and storage access.");
    }
  }
  async function preparePkce(provider, config3, view) {
    if (!config3.clientId) throw new Error('Missing clientId for OAuth provider "' + provider + '".');
    if (!config3.redirectUri) throw new Error('Missing redirectUri for OAuth provider "' + provider + '".');
    if (!config3.authorizationUrl) throw new Error('Missing authorizationUrl for OAuth provider "' + provider + '".');
    const authorizationUrl = validateHttpsUrl(config3.authorizationUrl, "authorizationUrl");
    const redirectUri = validateHttpsUrl(config3.redirectUri, "redirectUri");
    const expectedIssuer = config3.issuer == null ? "" : String(config3.issuer).trim();
    if (expectedIssuer) {
      const issuerUrl = validateHttpsUrl(expectedIssuer, "issuer");
      if (issuerUrl.search || issuerUrl.hash || issuerUrl.username || issuerUrl.password) {
        throw new Error("issuer must not contain a query, fragment, or credentials.");
      }
    }
    if (redirectUri.origin !== view.location.origin) {
      throw new Error("redirectUri must use the same origin as the app so the PKCE verifier can be recovered securely after redirect.");
    }
    if (!view?.crypto?.subtle) {
      throw new Error("Web Crypto is required to create a PKCE challenge. Serve the application over HTTPS or localhost.");
    }
    const state = randomToken(view);
    const codeVerifier = randomToken(view, 48);
    const digest = await view.crypto.subtle.digest("SHA-256", new TextEncoder().encode(codeVerifier));
    const codeChallenge = base64Url(new Uint8Array(digest), view);
    let nonce = "";
    if (config3.nonce != null) {
      if (typeof config3.nonce !== "string" || config3.nonce.length < 16 || config3.nonce.length > 256) {
        throw new Error("nonce must be a random string between 16 and 256 characters.");
      }
      nonce = config3.nonce;
    } else if (config3.scope.split(" ").includes("openid")) {
      nonce = randomToken(view);
    }
    const params = authorizationUrl.searchParams;
    params.set("response_type", "code");
    params.set("client_id", String(config3.clientId));
    params.set("redirect_uri", redirectUri.href);
    if (config3.scope) params.set("scope", config3.scope);
    params.set("state", state);
    params.set("code_challenge", codeChallenge);
    params.set("code_challenge_method", "S256");
    if (nonce) params.set("nonce", nonce);
    for (const [key, value] of Object.entries(config3.authorizationParams || {})) {
      if (RESERVED_PARAMS.has(key.toLowerCase()) || value == null) continue;
      params.set(key, String(value));
    }
    saveRequest(view, state, {
      provider,
      state,
      codeVerifier,
      redirectUri: redirectUri.href,
      nonce,
      issuer: expectedIssuer,
      createdAt: Date.now()
    });
    return {
      provider,
      url: authorizationUrl.href,
      state,
      redirectUri: redirectUri.href,
      scope: config3.scope,
      ...expectedIssuer ? { issuer: expectedIssuer } : {},
      codeChallengeMethod: "S256"
    };
  }
  function loadGoogleIdentity(view) {
    if (view.google?.accounts?.oauth2) return Promise.resolve(view.google);
    const existing = googleLoads.get(view);
    if (existing) return existing;
    const promise = new Promise((resolve2, reject) => {
      let script = view.document.getElementById("omorphia-google-identity");
      if (!script) {
        script = view.document.createElement("script");
        script.id = "omorphia-google-identity";
        script.src = "https://accounts.google.com/gsi/client";
        script.async = true;
        script.defer = true;
      }
      const cleanup = () => {
        script.removeEventListener("load", onLoad);
        script.removeEventListener("error", onError);
      };
      const onLoad = () => {
        cleanup();
        if (view.google?.accounts?.oauth2) resolve2(view.google);
        else {
          googleLoads.delete(view);
          script.remove();
          reject(new Error("Google Identity Services loaded without its OAuth API."));
        }
      };
      const onError = () => {
        cleanup();
        googleLoads.delete(view);
        script.remove();
        reject(new Error("Google Identity Services could not be loaded. Check your network and Content Security Policy."));
      };
      script.addEventListener("load", onLoad);
      script.addEventListener("error", onError);
      if (!script.isConnected) view.document.head.append(script);
    });
    googleLoads.set(view, promise);
    return promise;
  }
  function emitOAuthError(source, provider, error) {
    if (source) emit(source, "ui-oauth-error", {
      provider,
      error: error?.message || String(error),
      cause: error
    });
  }
  function refreshOAuthButtons(provider) {
    if (typeof document === "undefined") return;
    document.querySelectorAll("ui-oauth-button").forEach((button) => {
      if (button.provider?.toLowerCase() === provider) button.render();
    });
  }
  async function sendCode(config3, detail, view, source, googlePopup = false) {
    if (typeof config3.onCode === "function") await config3.onCode(detail);
    if (!config3.exchangeUrl) return null;
    if (typeof view.fetch !== "function") throw new Error("Fetch is unavailable for the configured OAuth exchange endpoint.");
    const endpoint = validateHttpsUrl(config3.exchangeUrl, "exchangeUrl");
    const headers = {
      "Content-Type": "application/json",
      ...config3.exchangeHeaders || {}
    };
    if (googlePopup) headers["X-Requested-With"] = "XmlHttpRequest";
    const response = await view.fetch(endpoint.href, {
      method: "POST",
      credentials: config3.exchangeCredentials || "same-origin",
      headers,
      body: JSON.stringify(detail)
    });
    const contentType = response.headers?.get?.("content-type") || "";
    const payload = contentType.includes("json") ? await response.json() : await response.text();
    if (!response.ok) {
      const message = payload && typeof payload === "object" ? payload.message : payload;
      throw new Error(message || "OAuth code exchange failed with HTTP " + response.status + ".");
    }
    if (source) emit(source, "ui-oauth-success", { provider: config3.provider, session: payload });
    return payload;
  }
  function startGoogle(provider, config3, view, source) {
    if (!config3.clientId) throw new Error("Missing clientId for Google OAuth.");
    const gis = view.google;
    if (!gis?.accounts?.oauth2) {
      throw new Error("Google Identity Services is still loading. Try again in a moment.");
    }
    const scope = config3.scope || PROVIDERS.google.scope;
    const uxMode = config3.uxMode || "popup";
    const options = { client_id: String(config3.clientId), scope, ux_mode: uxMode };
    if (uxMode === "redirect") {
      if (!config3.redirectUri) throw new Error("Google redirect mode requires redirectUri.");
      if (!config3.state) throw new Error("Google redirect mode requires a server-created, single-use state value.");
      options.redirect_uri = validateHttpsUrl(config3.redirectUri, "redirectUri").href;
      options.state = String(config3.state);
      const request = {
        provider,
        mode: uxMode,
        state: options.state,
        redirectUri: options.redirect_uri,
        scope
      };
      if (source) emit(source, "ui-oauth-start", request);
      gis.accounts.oauth2.initCodeClient(options).requestCode();
      return request;
    }
    if (uxMode !== "popup") throw new Error('Google uxMode must be "popup" or "redirect".');
    return new Promise((resolve2, reject) => {
      options.callback = async (response) => {
        if (!response || response.error || !response.code) {
          const error = new Error(response?.error_description || response?.error || "Google did not return an authorization code.");
          emitOAuthError(source, provider, error);
          reject(error);
          return;
        }
        const detail = { provider, code: response.code, scope: response.scope || scope };
        if (source) emit(source, "ui-oauth-code", detail);
        try {
          const session = await sendCode(config3, detail, view, source, true);
          resolve2(session == null ? detail : { ...detail, session });
        } catch (error) {
          emitOAuthError(source, provider, error);
          reject(error);
        }
      };
      options.error_callback = (response) => {
        const error = new Error(response?.message || response?.type || "Google sign-in was interrupted.");
        emitOAuthError(source, provider, error);
        reject(error);
      };
      if (source) emit(source, "ui-oauth-start", { provider, mode: "google-popup", scope });
      try {
        gis.accounts.oauth2.initCodeClient(options).requestCode();
      } catch (error) {
        reject(error);
      }
    });
  }
  var oauth = {
    /** Configure one provider or a map of providers. Never place client secrets here. */
    configure(providerOrMap, config3) {
      if (typeof providerOrMap === "string") {
        const provider = providerKey(providerOrMap);
        validateConfig(config3);
        providerConfigs.set(provider, { ...providerConfigs.get(provider) || {}, ...config3 });
        refreshOAuthButtons(provider);
        return oauth;
      }
      if (!providerOrMap || typeof providerOrMap !== "object" || Array.isArray(providerOrMap)) {
        throw new TypeError("Pass a provider name and config, or a map of provider configs.");
      }
      for (const [provider, next] of Object.entries(providerOrMap)) {
        const key = providerKey(provider);
        validateConfig(next);
        providerConfigs.set(key, { ...providerConfigs.get(key) || {}, ...next });
        refreshOAuthButtons(key);
      }
      return oauth;
    },
    get(provider) {
      return { ...resolveConfig(provider) };
    },
    async buildAuthorizationUrl(provider, overrides = {}, source = null) {
      const config3 = resolveConfig(provider, overrides);
      if (config3.mode === "google") {
        throw new Error('Google uses Google Identity Services. Call oauth.start("google") instead.');
      }
      const view = getView(source);
      if (!view) throw new Error("OAuth requires a browser window.");
      const request = await preparePkce(config3.provider, config3, view);
      if (source) emit(source, "ui-oauth-start", request);
      return request;
    },
    async start(provider, overrides = {}, source = null) {
      const config3 = resolveConfig(provider, overrides);
      const view = getView(source);
      if (!view) throw new Error("OAuth requires a browser window.");
      if (config3.mode === "google") return startGoogle(config3.provider, config3, view, source);
      const request = await oauth.buildAuthorizationUrl(config3.provider, config3, source);
      view.location.assign(request.url);
      return request;
    },
    consumeCallback(input) {
      const view = getView();
      if (!view) throw new Error("OAuth requires a browser window.");
      const url = input instanceof URL ? input : new URL(input || view.location.href, view.location.href);
      const isCurrentUrl = !input || url.href === view.location.href;
      const cleanUrl = () => {
        if (!isCurrentUrl || !view.history?.replaceState) return;
        const clean = new URL(url.href);
        for (const key of ["code", "state", "error", "error_description", "scope", "iss"]) {
          clean.searchParams.delete(key);
        }
        view.history.replaceState(view.history.state, "", clean.pathname + clean.search + clean.hash);
      };
      const state = url.searchParams.get("state");
      const code = url.searchParams.get("code");
      const error = url.searchParams.get("error");
      const responseIssuer = url.searchParams.get("iss") || "";
      const duplicateParameter = ["state", "code", "error", "iss"].some((key) => url.searchParams.getAll(key).length > 1);
      if (!state && !code && !error) return null;
      cleanUrl();
      if (duplicateParameter) {
        if (state) {
          try {
            view.sessionStorage.removeItem(STORAGE_PREFIX + state);
          } catch {
          }
        }
        return { provider: null, error: "duplicate_parameter", errorDescription: "The OAuth callback contained duplicate security parameters." };
      }
      if (!state) {
        return { provider: null, error: "missing_state", errorDescription: "The OAuth callback did not include state." };
      }
      let record = null;
      try {
        const raw = view.sessionStorage.getItem(STORAGE_PREFIX + state);
        if (raw) record = JSON.parse(raw);
        view.sessionStorage.removeItem(STORAGE_PREFIX + state);
      } catch {
        return { provider: null, error: "state_storage_unavailable", state };
      }
      const now = Date.now();
      let validRecord = !!record && typeof record === "object" && !Array.isArray(record) && record.state === state && typeof record.provider === "string" && Number.isFinite(record.createdAt) && record.createdAt >= 0 && record.createdAt <= now && typeof record.codeVerifier === "string" && /^[A-Za-z0-9_-]{43,128}$/.test(record.codeVerifier) && typeof record.redirectUri === "string" && (record.nonce === void 0 || record.nonce === "" || typeof record.nonce === "string" && record.nonce.length >= 16 && record.nonce.length <= 256) && (record.issuer === void 0 || record.issuer === "" || typeof record.issuer === "string" && record.issuer.length <= 2048);
      if (validRecord) {
        try {
          providerKey(record.provider);
          const redirectUri = validateHttpsUrl(record.redirectUri, "redirectUri");
          const expectedIssuer = record.issuer ? validateHttpsUrl(record.issuer, "issuer") : null;
          validRecord = redirectUri.origin === view.location.origin && (!expectedIssuer || !expectedIssuer.search && !expectedIssuer.hash && !expectedIssuer.username && !expectedIssuer.password);
        } catch {
          validRecord = false;
        }
      }
      if (!validRecord) {
        return { provider: null, error: "invalid_state", errorDescription: "The OAuth state record is missing or malformed. Start sign-in again.", state };
      }
      if (now - record.createdAt > STATE_TTL) {
        return { provider: record.provider, error: "expired_state", errorDescription: "The OAuth request expired. Start again.", state };
      }
      if (record.issuer && responseIssuer !== record.issuer) {
        return {
          provider: record.provider,
          error: "issuer_mismatch",
          errorDescription: "The authorization response issuer did not match the configured issuer.",
          issuer: responseIssuer || void 0,
          state
        };
      }
      if (error) {
        return {
          provider: record.provider,
          error,
          errorDescription: (url.searchParams.get("error_description") || "").slice(0, 1024),
          issuer: responseIssuer || void 0,
          state
        };
      }
      if (!code) {
        return {
          provider: record.provider,
          error: "missing_code",
          errorDescription: "The OAuth callback did not include an authorization code.",
          issuer: responseIssuer || void 0,
          state
        };
      }
      return {
        provider: record.provider,
        code,
        codeVerifier: record.codeVerifier,
        redirectUri: record.redirectUri,
        nonce: record.nonce || void 0,
        issuer: responseIssuer || void 0,
        state
      };
    },
    /** Validate and consume the redirect callback, then optionally POST the code to your own backend. */
    async exchangeCallback(input, source = null) {
      const callback = oauth.consumeCallback(input);
      if (!callback || callback.error) {
        if (callback?.error) emitOAuthError(source, callback.provider, new Error(callback.errorDescription || callback.error));
        return callback;
      }
      const config3 = resolveConfig(callback.provider);
      if (!config3.exchangeUrl) {
        if (typeof config3.onCode === "function") await config3.onCode(callback);
        if (source) emit(source, "ui-oauth-code", callback);
        return callback;
      }
      try {
        const view = getView(source);
        const session = await sendCode(config3, callback, view, source, false);
        return { ...callback, session };
      } catch (error) {
        emitOAuthError(source, callback.provider, error);
        throw error;
      }
    }
  };
  var UIOAuthButton = class extends HTMLElement {
    static observedAttributes = [
      "provider",
      "logo",
      "variant",
      "size",
      "block",
      "disabled",
      "client-id",
      "redirect-uri",
      "scope",
      "authorization-url",
      "mode",
      "exchange-url",
      "ux-mode"
    ];
    connectedCallback() {
      if (this.control) {
        this.render();
        this.preloadGoogle();
        return;
      }
      const labelNodes = [...this.childNodes];
      this.control = h("ui-button", {
        class: "ui-oauth-control",
        variant: this.getAttribute("variant") || "secondary"
      });
      this.logoNode = h("img", {
        class: "ui-oauth-logo",
        alt: "",
        "aria-hidden": "true",
        loading: "lazy",
        decoding: "async",
        referrerpolicy: "no-referrer"
      });
      this.labelNode = h("span", { class: "ui-oauth-label" }, ...labelNodes);
      this.control.append(this.logoNode, this.labelNode);
      this.control.addEventListener("click", () => this.start());
      this.replaceChildren(this.control);
      this.render();
      this.preloadGoogle();
    }
    attributeChangedCallback() {
      if (this.control) {
        this.render();
        this.preloadGoogle();
      }
    }
    preloadGoogle() {
      if (this.provider.toLowerCase() !== "google") return;
      const view = getView(this);
      if (!view) return;
      if (view.google?.accounts?.oauth2) {
        this._googleLoadError = null;
        return;
      }
      if (this._googleReady) return;
      this._googleReady = loadGoogleIdentity(view).catch((error) => {
        this._googleLoadError = error;
        this._googleReady = null;
        return null;
      });
    }
    get provider() {
      return this.getAttribute("provider") || "";
    }
    get disabled() {
      return bool(this, "disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    get options() {
      const result = {};
      const attrs = {
        "client-id": "clientId",
        "redirect-uri": "redirectUri",
        scope: "scope",
        "authorization-url": "authorizationUrl",
        mode: "mode",
        "exchange-url": "exchangeUrl",
        "ux-mode": "uxMode"
      };
      for (const [attribute, key] of Object.entries(attrs)) {
        if (this.hasAttribute(attribute)) result[key] = this.getAttribute(attribute);
      }
      return result;
    }
    render() {
      if (!this.control) return;
      const provider = this.provider.toLowerCase();
      const fallback = PROVIDERS[provider] || { name: titleCase(provider || "provider"), logo: provider };
      const preset = { ...fallback, ...providerConfigs.get(provider) || {} };
      const logo = this.getAttribute("logo") || preset.logo;
      if (logo && logo !== "none" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(logo)) {
        this.logoNode.hidden = false;
        this.logoNode.src = "https://cdn.simpleicons.org/" + encodeURIComponent(logo);
      } else {
        this.logoNode.removeAttribute("src");
        this.logoNode.hidden = true;
      }
      const hasAuthorLabel = !this._generatedLabel && [...this.labelNode.childNodes].some(
        (node) => node.nodeType === 3 ? node.textContent.trim() : !!node.textContent?.trim()
      );
      if (!hasAuthorLabel) {
        this.labelNode.textContent = "Continue with " + (preset.name || titleCase(provider || "provider"));
        this._generatedLabel = true;
      } else {
        this._generatedLabel = false;
      }
      this.control.setAttribute("variant", this.getAttribute("variant") || "secondary");
      this.control.setAttribute("size", this.getAttribute("size") || "md");
      this.control.toggleAttribute("disabled", this.disabled);
      this.control.toggleAttribute("block", bool(this, "block"));
      this.control.setAttribute("aria-label", this.labelNode.textContent.trim());
    }
    async start() {
      if (this.disabled) return null;
      this.control?.setAttribute("loading", "");
      try {
        if (this.provider.toLowerCase() === "google") {
          const view = getView(this);
          if (!view?.google?.accounts?.oauth2) {
            throw this._googleLoadError || new Error("Google Identity Services is still loading. Try again in a moment.");
          }
        }
        const result = await oauth.start(this.provider, this.options, this);
        this.control?.removeAttribute("loading");
        return result;
      } catch (error) {
        this.control?.removeAttribute("loading");
        emitOAuthError(this, this.provider, error);
        return null;
      }
    }
  };
  define("ui-oauth-button", UIOAuthButton);

  // src/js/components/tooltip.js
  var UITooltip = class extends HTMLElement {
    static observedAttributes = ["content"];
    connectedCallback() {
      this.target = this.firstElementChild || this;
      if (!this.bubble) {
        this.bubble = floatEl(h("div", { class: "ui-tooltip-bubble", role: "tooltip", id: uid("ui-tip") }));
        this._show = () => {
          clearTimeout(this._t);
          this._t = setTimeout(() => this.show(), +(this.getAttribute("delay") ?? 250));
        };
        this._hide = () => {
          clearTimeout(this._t);
          this.hide();
        };
        this._key = (e) => e.key === "Escape" && this._hide();
      }
      this.sync();
      for (const [ev, fn] of [["pointerenter", this._show], ["pointerleave", this._hide], ["focusin", () => this.show()], ["focusout", this._hide], ["keydown", this._key], ["pointerdown", this._hide]]) this.addEventListener(ev, fn);
    }
    disconnectedCallback() {
      clearTimeout(this._t);
      this.hide();
      this.bubble?.remove();
      for (const [ev, fn] of [["pointerenter", this._show], ["pointerleave", this._hide], ["focusout", this._hide], ["keydown", this._key], ["pointerdown", this._hide]]) this.removeEventListener(ev, fn);
    }
    attributeChangedCallback() {
      if (this.bubble) this.sync();
    }
    describedTarget() {
      return this.firstElementChild || this;
    }
    sync() {
      this.bubble.textContent = this.getAttribute("content") || "";
      const el = this.describedTarget();
      const ex = el.getAttribute("aria-describedby");
      if (!ex?.includes(this.bubble.id)) el.setAttribute("aria-describedby", [ex, this.bubble.id].filter(Boolean).join(" "));
    }
    show() {
      if (!this.getAttribute("content")) return;
      this.sync();
      document.body.append(this.bubble);
      inheritTheme(this, this.bubble);
      showFloat(this.bubble);
      place(this.firstElementChild || this, this.bubble, { placement: this.getAttribute("placement") || "top", offset: 8 });
    }
    hide() {
      if (this.bubble) {
        hideFloat(this.bubble);
        this.bubble.remove();
      }
    }
  };
  define("ui-tooltip", UITooltip);

  // src/js/components/modal.js
  var UIModal = class extends HTMLElement {
    static observedAttributes = ["open", "heading", "size"];
    connectedCallback() {
      if (!this.dialog) {
        const footerKids = [...this.children].filter((c) => c.getAttribute("slot") === "footer");
        const bodyKids = [...this.childNodes].filter((n) => !footerKids.includes(n));
        const tid = uid("ui-modal-title");
        this.titleEl = h("h2", { class: "ui-modal-title", id: tid });
        this.closeBtn = h("button", { class: "ui-btn ui-btn--subtle ui-btn--icon ui-btn--sm", type: "button", "aria-label": "Close dialog", onclick: () => this.close("dismiss") }, icon("x"));
        this.body = h("div", { class: "ui-modal-body" }, bodyKids);
        this.footer = h("div", { class: "ui-modal-footer" }, footerKids);
        this.dialog = h("dialog", { class: "ui-modal-panel", "aria-labelledby": tid }, h("div", { class: "ui-modal-header" }, this.titleEl, this.closeBtn), this.body, this.footer);
        this.dialog.addEventListener("cancel", (e) => {
          e.preventDefault();
          this.close("escape");
        });
        this.dialog.addEventListener("pointerdown", (e) => {
          if (e.target !== this.dialog || bool(this, "persistent")) return;
          const r = this.dialog.getBoundingClientRect();
          if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) this.close("backdrop");
        });
        this.dialog.addEventListener("close", () => this._finish());
        this.replaceChildren(this.dialog);
      }
      this.sync();
      if (this.hasAttribute("open") && !this.dialog.open) this.show();
    }
    disconnectedCallback() {
      if (this.dialog?.open) this.dialog.close();
    }
    attributeChangedCallback(n) {
      if (!this.dialog) return;
      if (n === "open") this.hasAttribute("open") ? this.show() : this.close();
      else this.sync();
    }
    sync() {
      this.titleEl.textContent = this.getAttribute("heading") || "";
      this.dialog.classList.remove("ui-modal--sm", "ui-modal--lg");
      const s = this.getAttribute("size");
      if (s === "sm" || s === "lg") this.dialog.classList.add(`ui-modal--${s}`);
      this.closeBtn.hidden = bool(this, "persistent");
    }
    get open() {
      return !!this.dialog?.open;
    }
    set open(v) {
      v ? this.show() : this.close();
    }
    show() {
      if (this.dialog.open) return;
      this._prev = document.activeElement;
      this.dialog.returnValue = "";
      typeof this.dialog.showModal === "function" ? this.dialog.showModal() : this.dialog.setAttribute("open", "");
      if (!this.hasAttribute("open")) this.setAttribute("open", "");
      (this.dialog.querySelector("[autofocus]") || this.body.querySelector("input,select,textarea,button,a[href]") || this.footer.querySelector("button") || this.dialog).focus?.();
      emit(this, "ui-open");
    }
    close(returnValue = "") {
      if (!this.dialog?.open) {
        this.removeAttribute("open");
        return;
      }
      if (emit(this, "ui-before-close", { reason: returnValue }, true).defaultPrevented) return;
      this.dialog.returnValue = returnValue;
      typeof this.dialog.close === "function" ? this.dialog.close(returnValue) : (this.dialog.removeAttribute("open"), this._finish());
    }
    _finish() {
      this.removeAttribute("open");
      this._prev?.focus?.({ preventScroll: true });
      emit(this, "ui-close", { returnValue: this.dialog.returnValue });
    }
    toggle() {
      this.open ? this.close() : this.show();
    }
  };
  define("ui-modal", UIModal);
  function confirm({ title = "Are you sure?", message = "", confirmLabel = "Confirm", cancelLabel = "Cancel", destructive = false } = {}) {
    return new Promise((resolve2) => {
      const ok = h("ui-button", { variant: destructive ? "destructive" : "primary", slot: "footer-ok", text: confirmLabel });
      const no = h("ui-button", { variant: "subtle", text: cancelLabel });
      const footer = h("div", { slot: "footer", style: "display:contents" }, no, ok);
      const m = h("ui-modal", { heading: title, size: "sm" }, message, footer);
      let result = false;
      ok.addEventListener("click", () => {
        result = true;
        m.close("confirm");
      });
      no.addEventListener("click", () => m.close("cancel"));
      m.addEventListener("ui-close", () => {
        m.remove();
        resolve2(result);
      });
      document.body.append(m);
      requestAnimationFrame(() => m.show());
    });
  }

  // src/js/components/popover.js
  var UIPopover = class extends HTMLElement {
    static panelClass = "ui-popover-panel";
    static panelRole = "dialog";
    static haspopup = "dialog";
    connectedCallback() {
      if (!this.panel) {
        const kids = [...this.childNodes];
        this.trigger = kids.find((n) => n.nodeType === 1 && n.getAttribute("slot") === "trigger") || kids.find((n) => n.nodeType === 1);
        this.panel = floatEl(h("div", { class: this.constructor.panelClass, id: uid("ui-pop"), role: this.constructor.panelRole }));
        this.panel.append(...kids.filter((n) => n !== this.trigger));
        this.append(this.panel);
        this.panel._uiFloatCloseFromParent = () => this.closeFromParent();
        this.trigger?.addEventListener("click", (e) => {
          e.preventDefault();
          this.toggle();
        });
        this.trigger?.addEventListener("keydown", (e) => this.triggerKey(e));
        this.panel.addEventListener("keydown", (e) => this.panelKey(e));
        const t = this.trigger?.querySelector?.("button") || this.trigger;
        this.focusTarget = t;
        t?.setAttribute("aria-haspopup", this.constructor.haspopup);
        t?.setAttribute("aria-controls", this.panel.id);
        t?.setAttribute("aria-expanded", "false");
      }
    }
    disconnectedCallback() {
      this.closeFromParent();
    }
    get open() {
      return !!(this.panel?.hasAttribute("data-open") && !this.panel?.hasAttribute("data-closing"));
    }
    set open(v) {
      v ? this.show() : this.hide();
    }
    reposition = () => place(this.trigger, this.panel, { placement: this.getAttribute("placement") || "bottom-start", offset: 6 });
    show() {
      if (this.open || !this.panel) return;
      this._morphToken = (this._morphToken || 0) + 1;
      this._morphAnimation?.cancel?.();
      this.panel.removeAttribute("data-closing");
      inheritTheme(this, this.panel);
      this.enhance?.();
      showFloat(this.panel);
      this.reposition();
      this.focusTarget?.setAttribute("aria-expanded", "true");
      this._morphAnimation = morphSurface(this.trigger, this.panel, true);
      this._off = whileOpen({ anchor: this, floating: this.panel, reposition: this.reposition, onClose: (why) => {
        this.hide();
        if (why === "escape") this.focusTarget?.focus();
      } });
      this.afterShow?.();
      emit(this, "ui-open");
    }
    hide() {
      if (!this.open) return;
      closeFloatChildren(this.panel);
      this._off?.();
      this._off = null;
      this.focusTarget?.setAttribute("aria-expanded", "false");
      const token = this._morphToken = (this._morphToken || 0) + 1;
      this.panel.setAttribute("data-closing", "");
      this._morphAnimation?.cancel?.();
      const animation = morphSurface(this.trigger, this.panel, false);
      if (animation) {
        this._morphAnimation = animation;
        animation.finished.catch(() => {
        }).then(() => {
          if (this._morphToken !== token || this.open) return;
          hideFloat(this.panel);
          this.panel.removeAttribute("data-closing");
          animation.cancel();
          this._morphAnimation = null;
        });
      } else {
        hideFloat(this.panel);
        this.panel.removeAttribute("data-closing");
      }
      emit(this, "ui-close");
    }
    closeFromParent() {
      if (!this.panel) return;
      const wasOpen = this.panel.hasAttribute("data-open") || !!this.panel._uiFloatMode;
      if (!wasOpen) {
        this._off?.();
        this._off = null;
        return;
      }
      this._off?.();
      this._off = null;
      this._morphToken = (this._morphToken || 0) + 1;
      this._morphAnimation?.cancel?.();
      this._morphAnimation = null;
      this.focusTarget?.setAttribute("aria-expanded", "false");
      this.panel.removeAttribute("data-closing");
      hideFloat(this.panel);
      emit(this, "ui-close", { reason: "parent" });
    }
    toggle() {
      this.open ? this.hide() : this.show();
    }
    triggerKey(e) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      const before = this.ownerDocument.activeElement;
      this.show();
      if (this.ownerDocument.activeElement === before) {
        const items = this.panel.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])');
        (e.key === "ArrowUp" ? items[items.length - 1] : items[0])?.focus({ preventScroll: true });
      }
    }
    panelKey(e) {
      if (e.key === "Tab") this.hide();
    }
  };
  define("ui-popover", UIPopover);
  var UIDropdown = class extends UIPopover {
    static panelClass = "ui-menu";
    static panelRole = "menu";
    static haspopup = "menu";
    get items() {
      return [...this.panel.querySelectorAll(".ui-menu-item")].filter((i) => !i.disabled && i.getAttribute("aria-disabled") !== "true");
    }
    enhance() {
      this.panel.querySelectorAll('button, a[href], [role="menuitem"]').forEach((el) => {
        el.classList.add("ui-menu-item");
        el.setAttribute("role", "menuitem");
        el.setAttribute("tabindex", "-1");
        if (el.localName === "button") el.type = "button";
      });
      this.panel.querySelectorAll("hr").forEach((el) => {
        el.classList.add("ui-menu-sep");
        el.setAttribute("role", "separator");
      });
      if (!this._wired) {
        this._wired = true;
        this.panel.addEventListener("click", (e) => {
          const it = e.target.closest(".ui-menu-item");
          if (!it || it.disabled || it.getAttribute("aria-disabled") === "true") return;
          emit(this, "ui-select", { item: it, value: it.dataset.value ?? it.getAttribute("value") ?? it.textContent.trim() });
          this.hide();
          this.focusTarget?.focus();
        });
      }
    }
    afterShow() {
      this.items[0]?.focus();
    }
    triggerKey(e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        this.show();
        const it = this.items;
        (e.key === "ArrowUp" ? it.at(-1) : it[0])?.focus();
      }
    }
    panelKey(e) {
      const it = this.items;
      const i = it.indexOf(document.activeElement);
      const go = (n) => {
        e.preventDefault();
        it[(n + it.length) % it.length]?.focus();
      };
      if (e.key === "ArrowDown") go(i + 1);
      else if (e.key === "ArrowUp") go(i - 1);
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(it.length - 1);
      else if (e.key === "Tab") this.hide();
      else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
        clearTimeout(this._tt);
        this._buf = (this._buf || "") + e.key.toLowerCase();
        this._tt = setTimeout(() => this._buf = "", 600);
        const m = it.find((x) => x.textContent.trim().toLowerCase().startsWith(this._buf));
        m?.focus();
      }
    }
  };
  define("ui-dropdown", UIDropdown);

  // src/js/components/tabs.js
  var UITab = class extends HTMLElement {
  };
  define("ui-tab", UITab);
  var UITabs = class extends HTMLElement {
    static observedAttributes = ["value"];
    connectedCallback() {
      this.list ||= h("div", { class: "ui-tabs-list", role: "tablist" });
      this.list.setAttribute("aria-label", this.getAttribute("label") || "Tabs");
      this.list.onkeydown = (e) => this.key(e);
      this.build();
      this.mo = new MutationObserver((m) => {
        if (m.some((r) => [...r.addedNodes, ...r.removedNodes].some((n) => n.localName === "ui-tab"))) this.build();
      });
      this.mo.observe(this, { childList: true });
    }
    disconnectedCallback() {
      this.mo?.disconnect();
    }
    attributeChangedCallback(n, o, v) {
      if (n === "value" && this.list?.isConnected && v !== this._value) this.select(v, false);
    }
    get tabs() {
      return [...this.children].filter((c) => c.localName === "ui-tab");
    }
    build() {
      const tabs = this.tabs;
      if (!tabs.length) return;
      const want = this.getAttribute("value") ?? this._value ?? tabs.find((t) => t.hasAttribute("selected"))?.getAttribute("value");
      this.btns = tabs.map((t, i) => {
        t.dataset.value ||= t.getAttribute("value") ?? String(i);
        const val = t.dataset.value;
        const id = t.id || (t.id = uid("ui-tab"));
        const bid = `${id}-btn`;
        t.setAttribute("role", "tabpanel");
        t.setAttribute("aria-labelledby", bid);
        t.tabIndex = 0;
        const b = h("button", { class: "ui-tab-btn", role: "tab", id: bid, type: "button", "aria-controls": id, "data-value": val, disabled: t.hasAttribute("disabled") }, t.getAttribute("icon") && icon(t.getAttribute("icon")), t.getAttribute("label") || `Tab ${i + 1}`);
        b.addEventListener("click", () => this.select(val));
        return b;
      });
      this.list.replaceChildren(...this.btns);
      if (this.list.parentNode !== this) this.prepend(this.list);
      this.select(tabs.some((t) => t.dataset.value === want) ? want : (tabs.find((t) => !t.hasAttribute("disabled")) || tabs[0]).dataset.value, false);
    }
    select(value, fire = true) {
      value = String(value);
      this._value = value;
      let sel;
      this.tabs.forEach((t, i) => {
        const on = t.dataset.value === value;
        t.hidden = !on;
        const b = this.btns[i];
        b.setAttribute("aria-selected", on);
        b.tabIndex = on ? 0 : -1;
        if (on) sel = t;
      });
      if (this.getAttribute("value") !== value) this.setAttribute("value", value);
      if (fire && sel) emit(this, "ui-change", { value, tab: sel });
    }
    get value() {
      return this._value;
    }
    set value(v) {
      this.select(v);
    }
    key(e) {
      const en = this.btns.filter((b2) => !b2.disabled);
      const i = en.indexOf(document.activeElement);
      if (i < 0) return;
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: en.length - 1 }[e.key];
      if (to == null) return;
      e.preventDefault();
      const b = en[(to + en.length) % en.length];
      b.focus();
      this.select(b.dataset.value);
    }
  };
  define("ui-tabs", UITabs);

  // src/js/components/pagination.js
  var UIPagination = class extends HTMLElement {
    static observedAttributes = ["total", "page", "siblings"];
    connectedCallback() {
      this.render();
    }
    attributeChangedCallback() {
      if (this.isConnected) this.render();
    }
    get total() {
      return Math.max(1, +this.getAttribute("total") || 1);
    }
    get page() {
      return Math.min(this.total, Math.max(1, +this.getAttribute("page") || 1));
    }
    set page(v) {
      this.go(v);
    }
    go(p) {
      p = Math.min(this.total, Math.max(1, +p));
      if (p === this.page) return;
      this.setAttribute("page", p);
      emit(this, "ui-change", { page: p });
      this.querySelector('[aria-current="page"]')?.focus();
    }
    range() {
      const t = this.total, p = this.page, s = Math.max(0, +(this.getAttribute("siblings") ?? 1));
      const keep = /* @__PURE__ */ new Set([1, t]);
      for (let i = p - s; i <= p + s; i++) if (i > 0 && i <= t) keep.add(i);
      const out = [];
      let prev = 0;
      [...keep].sort((a, b) => a - b).forEach((n) => {
        if (n - prev === 2) out.push(n - 1);
        else if (n - prev > 2) out.push("\u2026");
        out.push(n);
        prev = n;
      });
      return out;
    }
    render() {
      const p = this.page, t = this.total;
      const btn = (label, aria, go, extra = {}) => h("button", { class: "ui-page-btn", type: "button", "aria-label": aria, onclick: () => this.go(go), ...extra }, label);
      this.replaceChildren(h(
        "nav",
        { class: "ui-pagination", "aria-label": this.getAttribute("label") || "Pagination" },
        btn(icon("chevron-left"), "Previous page", p - 1, { disabled: p === 1 }),
        ...this.range().map((n) => n === "\u2026" ? h("span", { class: "ui-page-gap", "aria-hidden": "true" }, "\u2026") : btn(String(n), `Page ${n}`, n, n === p ? { "aria-current": "page" } : {})),
        btn(icon("chevron-right"), "Next page", p + 1, { disabled: p === t })
      ));
    }
  };
  define("ui-pagination", UIPagination);

  // src/js/components/command-palette.js
  var registry2 = /* @__PURE__ */ new Map();
  var palettes = /* @__PURE__ */ new Set();
  var hotkeyScope = null;
  var commands = {
    register(cmds) {
      const list = [].concat(cmds);
      list.forEach((command) => {
        if (!command.id) command.id = uid("cmd");
        registry2.set(command.id, command);
      });
      return () => list.forEach((command) => {
        if (registry2.get(command.id) === command) registry2.delete(command.id);
      });
    },
    unregister(id) {
      registry2.delete(id);
    },
    clear() {
      registry2.clear();
    },
    list() {
      return [...registry2.values()];
    }
  };
  var normalizeKey = (value) => {
    const key = String(value ?? "").toLowerCase();
    return {
      esc: "escape",
      return: "enter",
      del: "delete",
      spacebar: "space",
      " ": "space",
      up: "arrowup",
      down: "arrowdown",
      left: "arrowleft",
      right: "arrowright"
    }[key] || key;
  };
  function parseHotkey(value) {
    const parts = String(value ?? "").toLowerCase().split("+").map((part) => part.trim()).filter(Boolean);
    if (!parts.length) return null;
    const key = normalizeKey(parts.pop());
    if (!key || ["none", "off", "false"].includes(key)) return null;
    const aliases = {
      ctrl: "ctrl",
      control: "ctrl",
      meta: "meta",
      cmd: "meta",
      command: "meta",
      alt: "alt",
      option: "alt",
      shift: "shift",
      mod: "mod"
    };
    const modifiers = /* @__PURE__ */ new Set();
    for (const part of parts) {
      const modifier = aliases[part];
      if (!modifier) return null;
      modifiers.add(modifier);
    }
    return { key, modifiers };
  }
  function handleGlobalHotkey(event) {
    if (event.defaultPrevented || event.repeat || event.isComposing || event.keyCode === 229) return;
    const matching = [...palettes].filter(
      (palette2) => palette2.isConnected && !palette2.disabled && palette2.matches_hotkey(event)
    );
    if (!matching.length) return;
    const palette = matching.find((item) => item.isOpen) || matching[matching.length - 1];
    event.preventDefault();
    event.stopPropagation();
    palette.toggle();
  }
  function connectPalette(palette) {
    palettes.add(palette);
    if (!hotkeyScope) {
      hotkeyScope = createLifecycleScope();
      hotkeyScope.listen(window, "keydown", handleGlobalHotkey, true);
    }
  }
  function disconnectPalette(palette) {
    palettes.delete(palette);
    if (!palettes.size && hotkeyScope) {
      hotkeyScope.clear();
      hotkeyScope = null;
    }
  }
  var UICommandPalette = class extends HTMLElement {
    connectedCallback() {
      if (!this.dialog) {
        this.own = [];
        this.active = 0;
        this.view = [];
        this._commandStack = [];
        this.breadcrumb = h("div", { class: "ui-command-breadcrumb", hidden: true });
        this.status = h("div", { class: "ui-command-status", role: "status", "aria-live": "polite", "aria-atomic": "true" });
        const lid = uid("ui-cmd-list");
        this.input = h("input", {
          id: uid("ui-command-search"),
          name: "command-search",
          class: "ui-command-input",
          type: "search",
          role: "combobox",
          "aria-expanded": "true",
          "aria-controls": lid,
          "aria-autocomplete": "list",
          autocomplete: "off",
          spellcheck: "false",
          "aria-label": "Search commands"
        });
        this.list = h("div", { class: "ui-command-list", role: "listbox", id: lid, "aria-label": "Commands" });
        const k = (label) => h("span", { class: "ui-kbd" }, label);
        this.dialog = h(
          "dialog",
          { class: "ui-command", "aria-label": "Command palette" },
          h("div", { class: "ui-command-head" }, icon("search"), this.input, k("Esc")),
          this.breadcrumb,
          this.list,
          this.status,
          h(
            "div",
            { class: "ui-command-foot" },
            h("span", {}, k("\u2191"), k("\u2193"), "Navigate"),
            h("span", {}, k("\u21B5"), "Run"),
            h("span", {}, k("Esc"), "Close")
          )
        );
        this.dialog.addEventListener("close", () => {
          const previous = this._prev;
          this._prev = null;
          if (previous?.isConnected && typeof previous.focus === "function") {
            try {
              previous.focus({ preventScroll: true });
            } catch (_) {
            }
          }
          emit(this, "ui-close");
        });
        this.dialog.addEventListener("pointerdown", (event) => {
          if (event.target !== this.dialog) return;
          const rect = this.dialog.getBoundingClientRect();
          if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) this.close();
        });
        this.input.addEventListener("input", () => {
          this.active = 0;
          this.render();
        });
        this.input.addEventListener("keydown", (event) => this.key(event));
        this.list.addEventListener("pointermove", (event) => {
          const option = event.target.closest(".ui-option");
          if (option && Number(option.dataset.i) !== this.active) this.setActive(Number(option.dataset.i), false);
        });
        this.list.addEventListener("click", (event) => {
          const option = event.target.closest(".ui-option");
          if (option) this.run(this.view[Number(option.dataset.i)]);
        });
      }
      const portal = this.ownerDocument.body || this.ownerDocument.documentElement;
      if (this.dialog.parentNode !== portal) portal.append(this.dialog);
      connectPalette(this);
    }
    disconnectedCallback() {
      disconnectPalette(this);
      if (this.dialog?.open) {
        this._prev = null;
        this.close();
      }
      this.dialog?.remove();
    }
    get disabled() {
      return this.hasAttribute("disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", Boolean(value));
    }
    matches_hotkey(event) {
      const raw = this.getAttribute("hotkey");
      const parsed = parseHotkey(raw == null ? "mod+shift+k" : raw);
      if (!parsed || !event) return false;
      const { key, modifiers } = parsed;
      const wantsMod = modifiers.has("mod");
      const wantsCtrl = modifiers.has("ctrl") || wantsMod && !isMac();
      const wantsMeta = modifiers.has("meta") || wantsMod && isMac();
      const wantsAlt = modifiers.has("alt");
      const wantsShift = modifiers.has("shift");
      const eventKey = normalizeKey(event.key);
      const eventCode = String(event.code || "").toLowerCase();
      const codeMatches = eventCode === key || key.length === 1 && eventCode === "key" + key;
      const legacyMatches = key.length === 1 && event.keyCode === key.toUpperCase().charCodeAt(0);
      return (eventKey === key || codeMatches || legacyMatches) && event.ctrlKey === wantsCtrl && event.metaKey === wantsMeta && event.altKey === wantsAlt && event.shiftKey === wantsShift;
    }
    register(cmds) {
      const list = [].concat(cmds);
      list.forEach((command) => {
        if (!command.id) command.id = uid("cmd");
      });
      this.own.push(...list);
      return () => {
        this.own = this.own.filter((command) => !list.includes(command));
      };
    }
    get commands() {
      return this.own;
    }
    set commands(value) {
      this.own = [].concat(value || []);
    }
    all() {
      const fromDom = [...this.querySelectorAll("ui-command")].map((element) => ({
        id: element.id || element.getAttribute("label"),
        label: element.getAttribute("label") || element.textContent.trim(),
        group: element.getAttribute("group"),
        description: element.getAttribute("description"),
        icon: element.getAttribute("icon"),
        shortcut: element.getAttribute("shortcut"),
        href: element.getAttribute("href"),
        target: element.getAttribute("target"),
        keywords: (element.getAttribute("keywords") || "").split(",").filter(Boolean),
        disabled: element.hasAttribute("disabled"),
        el: element
      }));
      return [...registry2.values(), ...this.own, ...fromDom];
    }
    get isOpen() {
      return Boolean(this.dialog?.open);
    }
    open() {
      if (this.isOpen || this.disabled) return;
      this._prev = this.ownerDocument?.activeElement || document.activeElement;
      this._commandStack = [];
      this.input.value = "";
      this.active = 0;
      this.render();
      if (typeof this.dialog.showModal === "function") {
        try {
          this.dialog.showModal();
        } catch (_) {
          this.dialog.setAttribute("open", "");
        }
      } else {
        this.dialog.setAttribute("open", "");
      }
      if (!this.isOpen) return;
      this.input.placeholder = this.getAttribute("placeholder") || "Type a command or search\u2026";
      try {
        this.input.focus({ preventScroll: true });
      } catch (_) {
        this.input.focus();
      }
      emit(this, "ui-open");
    }
    close() {
      if (!this.isOpen) return;
      if (typeof this.dialog.close === "function") {
        try {
          this.dialog.close();
        } catch (_) {
          this.dialog.removeAttribute("open");
          this.dialog.dispatchEvent(new Event("close"));
        }
      } else {
        this.dialog.removeAttribute("open");
        this.dialog.dispatchEvent(new Event("close"));
      }
    }
    toggle() {
      this.isOpen ? this.close() : this.open();
    }
    currentCommands() {
      return this._commandStack.length ? this._commandStack[this._commandStack.length - 1].children : this.all();
    }
    announce(message) {
      if (this.status) this.status.textContent = message;
    }
    renderBreadcrumb() {
      if (!this.breadcrumb) return;
      this.breadcrumb.hidden = !this._commandStack.length;
      if (!this._commandStack.length) {
        this.breadcrumb.replaceChildren();
        this.list.setAttribute("aria-label", "Commands");
        return;
      }
      const current = this._commandStack[this._commandStack.length - 1];
      const back = h(
        "button",
        { type: "button", class: "ui-command-back", "aria-label": "Back to previous commands" },
        icon("chevron-left"),
        h("span", { text: "Back" })
      );
      back.addEventListener("click", () => this.goBack());
      this.breadcrumb.replaceChildren(
        back,
        h("span", { class: "ui-command-breadcrumb-current", text: current.label || "Commands" })
      );
      this.list.setAttribute("aria-label", current.label ? current.label + " commands" : "Nested commands");
    }
    goBack() {
      if (!this._commandStack.length) return false;
      this._commandStack.pop();
      this.input.value = "";
      this.active = 0;
      this.render();
      this.input.focus({ preventScroll: true });
      this.announce(this.view.length + " commands available.");
      return true;
    }
    filter(query) {
      const cmds = this.currentCommands();
      if (!query.trim()) return cmds.map((command) => ({ c: command, ranges: [] }));
      const out = [];
      for (const command of cmds) {
        const match = fuzzy(command.label || "", query);
        if (match) out.push({ c: command, ranges: match.ranges, score: match.score + 50 });
        else {
          const haystack = [command.description, command.group, ...command.keywords || []].filter(Boolean).join(" ");
          const alternate = fuzzy(haystack, query);
          if (alternate) out.push({ c: command, ranges: [], score: alternate.score });
        }
      }
      return out.sort((a, b) => b.score - a.score);
    }
    render() {
      const query = this.input.value;
      this.renderBreadcrumb();
      const results = this.filter(query);
      this.view = results.map((result) => result.c);
      this.list.replaceChildren();
      if (!results.length) {
        const none = !this.all().length;
        this.list.append(h(
          "div",
          { class: "ui-empty" },
          icon(none ? "command" : "search"),
          h("p", { class: "ui-empty-title" }, none ? "No commands yet" : "No results for \u201C" + query.trim() + "\u201D"),
          h("p", { class: "ui-empty-desc" }, none ? "Add commands with Omorphia.commands.register() or <ui-command> elements." : "Check the spelling or try a broader term.")
        ));
        this.input.removeAttribute("aria-activedescendant");
        this.announce(results.length ? results.length + " commands available." : "No commands found.");
        return;
      }
      let group;
      results.forEach(({ c, ranges }, index) => {
        if (!query.trim() && c.group !== group) {
          group = c.group;
          if (group) this.list.append(h("div", { class: "ui-command-group", role: "presentation" }, group));
        }
        const label = h("div", { class: "ui-option-label" });
        label.append(highlight(c.label || "", ranges));
        const keys = c.shortcut ? h("span", { class: "ui-option-keys" }, String(c.shortcut).split(/\s+/).map((part) => h("span", { class: "ui-kbd" }, part))) : null;
        this.list.append(h(
          "div",
          {
            class: "ui-option",
            role: "option",
            id: this.list.id + "-" + index,
            "data-i": index,
            "aria-selected": "false",
            "aria-disabled": c.disabled ? "true" : null,
            "aria-haspopup": Array.isArray(c.children) && c.children.length ? "listbox" : null,
            "aria-expanded": Array.isArray(c.children) && c.children.length ? "false" : null
          },
          c.icon && icon(c.icon),
          h("div", { class: "ui-option-main" }, label, c.description && h("div", { class: "ui-option-desc", text: c.description })),
          keys,
          Array.isArray(c.children) && c.children.length ? icon("chevron-right") : null
        ));
      });
      this.setActive(Math.min(this.active, this.view.length - 1));
      this.announce(results.length + (results.length === 1 ? " command available." : " commands available."));
    }
    setActive(index, scroll = true) {
      const options = [...this.list.querySelectorAll(".ui-option")];
      if (!options.length) return;
      this.active = Math.max(0, Math.min(index, options.length - 1));
      options.forEach((option, i) => option.setAttribute("aria-selected", String(i === this.active)));
      this.input.setAttribute("aria-activedescendant", options[this.active].id);
      if (scroll) options[this.active].scrollIntoView({ block: "nearest" });
    }
    key(event) {
      const count = this.view.length;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (count) this.setActive((this.active + 1) % count);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (count) this.setActive((this.active - 1 + count) % count);
      } else if (event.key === "PageDown") {
        event.preventDefault();
        if (count) this.setActive(Math.min(count - 1, this.active + 6));
      } else if (event.key === "PageUp") {
        event.preventDefault();
        if (count) this.setActive(Math.max(0, this.active - 6));
      } else if (event.key === "ArrowLeft" && this._commandStack.length) {
        event.preventDefault();
        this.goBack();
      } else if (event.key === "Enter" && !event.isComposing) {
        event.preventDefault();
        this.run(this.view[this.active]);
      }
    }
    run(command) {
      if (!command || command.disabled) return;
      if (Array.isArray(command.children) && command.children.length) {
        this._commandStack.push(command);
        this.input.value = "";
        this.active = 0;
        this.render();
        this.announce(command.label + ", " + command.children.length + (command.children.length === 1 ? " command." : " commands."));
        return;
      }
      this.close();
      emit(this, "ui-command", { command });
      if (command.el) command.el.dispatchEvent(new CustomEvent("select", { bubbles: true }));
      const callback = command.onSelect || command.run;
      if (callback) callback(command);
      if (command.href) {
        command.target === "_blank" ? window.open(command.href, "_blank", "noopener") : location.href = command.href;
      }
    }
  };
  define("ui-command-palette", UICommandPalette);
  define("ui-command", class extends HTMLElement {
  });
  var shortcutLabel = () => isMac() ? "\u2318 + Shift + K" : "Ctrl + Shift + K";

  // src/js/components/search.js
  var norm = (item) => {
    if (typeof item === "string") return { label: item, value: item };
    if (!item || typeof item !== "object") {
      const label2 = String(item ?? "");
      return { label: label2, value: item };
    }
    const label = String(item.label ?? item.value ?? "");
    return { ...item, label, value: item.value ?? label };
  };
  var UISearch = class extends HTMLElement {
    static observedAttributes = ["placeholder", "value", "loading", "name"];
    data = [];
    suggestions = [];
    source = null;
    renderItem = null;
    connectedCallback() {
      if (!this.input) {
        const lid = uid("ui-search-list");
        this.input = h("input", { id: uid("ui-search-input"), name: this.getAttribute("name") || uid("ui-search"), type: "search", role: "combobox", "aria-autocomplete": "list", "aria-expanded": "false", "aria-controls": lid, autocomplete: "off", spellcheck: "false" });
        this.spin = h("span", { class: "ui-spinner", hidden: true, "aria-hidden": "true" });
        this.clearBtn = h("button", { class: "ui-search-clear", type: "button", hidden: true, "aria-label": "Clear search", onclick: () => {
          this.clear();
          this.input.focus();
        } }, icon("x", 14));
        this.field = h("div", { class: "ui-input ui-search-field" }, icon("search"), this.input, this.spin, this.clearBtn);
        this.listEl = h("div", { class: "ui-search-list", role: "listbox", id: lid });
        this.panel = floatEl(h("div", { class: "ui-search-panel" }, this.listEl));
        this.live = h("div", { class: "ui-sr-only", "aria-live": "polite" });
        this.replaceChildren(this.field, this.panel, this.live);
        this.items = [];
        this.active = -1;
        this.state = "idle";
        this.input.addEventListener("input", () => this.onInput());
        this.input.addEventListener("focus", () => bool(this, "autocomplete") && this.query(this.input.value));
        this.input.addEventListener("keydown", (e) => this.key(e));
        this.panel.addEventListener("pointerdown", (e) => e.preventDefault());
        this.listEl.addEventListener("click", (e) => {
          const o = e.target.closest(".ui-option");
          if (o) this.pick(this.items[+o.dataset.i]);
        });
        this.listEl.addEventListener("pointermove", (e) => {
          const o = e.target.closest(".ui-option");
          if (o) this.setActive(+o.dataset.i, false);
        });
        this._q = debounce((v) => this.query(v), +(this.getAttribute("debounce") ?? 150));
      }
      this.sync();
    }
    disconnectedCallback() {
      this._q?.cancel?.();
      this._abort?.abort();
      this._queryId = (this._queryId || 0) + 1;
      this.closePanel();
    }
    attributeChangedCallback() {
      if (this.input) this.sync();
    }
    sync() {
      this.input.placeholder = this.getAttribute("placeholder") || "Search\u2026";
      this.input.setAttribute("aria-label", this.getAttribute("label") || this.getAttribute("placeholder") || "Search");
      this.input.name = this.getAttribute("name") || this.input.name || "ui-search";
      if (this.hasAttribute("value") && this.input.value !== this.getAttribute("value")) this.input.value = this.getAttribute("value");
      this.clearBtn.hidden = !this.input.value;
      this.spin.hidden = !bool(this, "loading");
    }
    get value() {
      return this.input?.value ?? "";
    }
    set value(v) {
      this.input.value = v ?? "";
      this.clearBtn.hidden = !v;
    }
    clear() {
      this._q?.cancel?.();
      this._abort?.abort();
      this._queryId = (this._queryId || 0) + 1;
      this.value = "";
      this.items = [];
      this.closePanel();
      emit(this, "ui-clear");
      emit(this, "ui-input", { value: "" });
      if (bool(this, "autocomplete")) this.query("");
    }
    onInput() {
      this.clearBtn.hidden = !this.input.value;
      this._abort?.abort();
      this._queryId = (this._queryId || 0) + 1;
      emit(this, "ui-input", { value: this.input.value });
      if (bool(this, "autocomplete")) this._q(this.input.value);
    }
    async query(q) {
      const requestId = this._queryId = (this._queryId || 0) + 1;
      const rawMin = Number(this.getAttribute("min-chars") ?? 1);
      const rawMax = Number(this.getAttribute("max") ?? 8);
      const min = Number.isInteger(rawMin) && rawMin >= 0 ? rawMin : 1;
      const max = Number.isInteger(rawMax) && rawMax > 0 ? rawMax : 8;
      this._abort?.abort();
      if (q.trim().length < min) {
        this.items = this.suggestions.map(norm).slice(0, max);
        this.title = "Suggestions";
        this.state = this.items.length ? "ready" : "idle";
        return this.renderPanel();
      }
      this.title = "";
      if (this.source) {
        const ac = this._abort = new AbortController();
        this.state = "loading";
        this.renderPanel();
        try {
          const results = await this.source(q, ac.signal);
          if (ac.signal.aborted || requestId !== this._queryId || !this.isConnected) return;
          if (!Array.isArray(results)) throw new TypeError("Search source must return an array");
          this.items = results.map(norm).slice(0, max);
          this.state = this.items.length ? "ready" : "empty";
        } catch (error) {
          if (ac.signal.aborted || requestId !== this._queryId || !this.isConnected) return;
          this.items = [];
          this.state = "error";
        }
      } else {
        this.items = this.data.map(norm).map((it) => ({ it, m: fuzzy(it.label, q) || fuzzy([it.description, ...it.keywords || []].filter(Boolean).join(" "), q) && { score: 0, ranges: [] } })).filter((x) => x.m).sort((a, b) => b.m.score - a.m.score).slice(0, max).map((x) => x.it);
        this.state = this.items.length ? "ready" : "empty";
      }
      this.active = this.items.length ? 0 : -1;
      this.renderPanel();
    }
    renderPanel() {
      const q = this.input.value.trim();
      this.listEl.replaceChildren();
      const status = (txt, spin) => h("div", { class: "ui-search-status" }, spin && h("span", { class: "ui-spinner" }), txt);
      if (this.state === "idle") return this.closePanel();
      if (this.state === "loading") this.listEl.append(status(this.getAttribute("loading-text") || "Searching\u2026", true));
      else if (this.state === "error") this.listEl.append(status("Search failed. Try again."));
      else if (this.state === "empty") this.listEl.append(status(this.getAttribute("empty-text") || `No matches for \u201C${q}\u201D`));
      else {
        if (this.title) this.listEl.append(h("div", { class: "ui-command-group" }, this.title));
        this.items.forEach((it, i) => {
          const row = h("div", { class: "ui-option", role: "option", id: `${this.listEl.id}-${i}`, "data-i": i, "aria-selected": String(i === this.active) });
          const custom = this.renderItem?.(it, { query: q, highlight });
          if (custom != null) row.append(typeof custom === "string" ? document.createTextNode(custom) : custom);
          else {
            const label = h("div", { class: "ui-option-label" });
            label.append(highlight(it.label, q && !this.title ? fuzzy(it.label, q)?.ranges || [] : []));
            row.append(it.icon && icon(it.icon), h("div", { class: "ui-option-main" }, label, it.description && h("div", { class: "ui-option-desc", text: it.description })));
          }
          this.listEl.append(row);
        });
        this.live.textContent = `${this.items.length} suggestion${this.items.length === 1 ? "" : "s"} available`;
      }
      this.openPanel();
      this.setActive(this.active, false);
    }
    openPanel() {
      if (!this.panel.hasAttribute("data-open")) {
        inheritTheme(this, this.panel);
        showFloat(this.panel);
        this.input.setAttribute("aria-expanded", "true");
        this._off = whileOpen({ escape: false, anchor: this, floating: this.panel, reposition: () => this.pos(), onClose: (why) => {
          if (why === "outside") this.closePanel();
        } });
      }
      this.pos();
    }
    pos() {
      place(this.field, this.panel, { placement: "bottom-start", offset: 6, matchWidth: true });
    }
    closePanel() {
      if (!this.panel) return;
      this._off?.();
      this._off = null;
      hideFloat(this.panel);
      this.input.setAttribute("aria-expanded", "false");
      this.input.removeAttribute("aria-activedescendant");
      this.active = -1;
    }
    setActive(i, scroll = true) {
      this.active = i;
      const opts = [...this.listEl.querySelectorAll(".ui-option")];
      opts.forEach((o, n) => o.setAttribute("aria-selected", String(n === i)));
      if (opts[i]) {
        this.input.setAttribute("aria-activedescendant", opts[i].id);
        if (scroll) opts[i].scrollIntoView({ block: "nearest" });
      } else this.input.removeAttribute("aria-activedescendant");
    }
    pick(it) {
      if (!it) return;
      this.value = it.label;
      this.closePanel();
      emit(this, "ui-select", { item: it, value: it.value });
    }
    key(e) {
      const open = this.panel.hasAttribute("data-open") && this.state === "ready", n = this.items.length;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (!open && bool(this, "autocomplete")) {
          this.active = 0;
          this.query(this.input.value);
        } else if (n) this.setActive((this.active + 1) % n);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (open) this.setActive((this.active - 1 + n) % n);
      } else if (e.key === "Enter") {
        if (open && this.active >= 0) {
          e.preventDefault();
          this.pick(this.items[this.active]);
        } else emit(this, "ui-submit", { value: this.input.value });
      } else if (e.key === "Escape") {
        if (this.panel.hasAttribute("data-open")) {
          e.preventDefault();
          e.stopPropagation();
          this.closePanel();
        } else if (this.input.value) {
          e.preventDefault();
          this.clear();
        }
      } else if (e.key === "Tab") this.closePanel();
    }
  };
  define("ui-search", UISearch);

  // src/js/components/sidebar.js
  var UISidebarItem = class extends HTMLElement {
    static observedAttributes = ["active", "expanded", "disabled"];
    connectedCallback() {
      if (this.link) return;
      const nested = [...this.children].filter((c) => c.localName === "ui-sidebar-item");
      const labelNodes = [...this.childNodes].filter((n) => !nested.includes(n) && !(n.nodeType === 3 && !n.textContent.trim()));
      this.isGroup = nested.length > 0;
      const href = this.getAttribute("href");
      this.link = h(this.isGroup || !href ? "button" : "a", { class: "ui-side-link", ...this.isGroup || !href ? { type: "button" } : { href } });
      const label = h("span", { class: "ui-side-label" }, labelNodes.length ? labelNodes : this.getAttribute("label") || "");
      this.text = label.textContent.trim();
      this.link.append(...[this.getAttribute("icon") && icon(this.getAttribute("icon")), label, this.isGroup && icon("chevron-down", 14)].filter(Boolean));
      if (this.isGroup) this.link.lastChild.classList.add("ui-side-chev");
      this.replaceChildren(this.link);
      if (this.isGroup) {
        this.group = h("div", { class: "ui-side-group", role: "group", id: uid("ui-side-grp"), "aria-label": this.text }, nested);
        this.link.setAttribute("aria-controls", this.group.id);
        this.append(this.group);
        if (nested.some((n) => n.hasAttribute("active") || n.querySelector?.("[active]"))) this.setAttribute("expanded", "");
      }
      this.link.addEventListener("click", (e) => this.onClick(e));
      this.render();
    }
    attributeChangedCallback() {
      if (this.link) this.render();
    }
    render() {
      this.link.toggleAttribute("disabled", bool(this, "disabled"));
      if (this.isGroup) {
        const ex = bool(this, "expanded");
        this.link.setAttribute("aria-expanded", ex);
        this.group.hidden = !ex;
      } else bool(this, "active") ? this.link.setAttribute("aria-current", "page") : this.link.removeAttribute("aria-current");
    }
    onClick(e) {
      const sb = this.closest("ui-sidebar");
      if (this.isGroup) {
        if (sb?.collapsed && !sb.mobile) {
          sb.expand();
          this.setAttribute("expanded", "");
        } else this.toggleAttribute("expanded");
        return;
      }
      sb?.select(this, e);
    }
  };
  define("ui-sidebar-item", UISidebarItem);
  var UISidebar = class extends HTMLElement {
    static observedAttributes = ["collapsed", "open", "width", "breakpoint"];
    connectedCallback() {
      if (!this.nav) {
        const kids = [...this.childNodes];
        const slot = (n) => kids.filter((k) => k.nodeType === 1 && k.getAttribute("slot") === n);
        const head = slot("header"), foot = slot("footer"), items = kids.filter((k) => !head.includes(k) && !foot.includes(k) && !(k.nodeType === 3 && !k.textContent.trim()));
        this.nav = h("nav", { class: "ui-sidebar-panel", "aria-label": this.getAttribute("label") || "Sidebar" });
        const heading = this.getAttribute("heading");
        if (heading || head.length) this.nav.append(h("div", { class: "ui-side-head" }, head.length ? head : [h("span", { class: "ui-side-head-text", text: heading })]));
        this.scroll = h("div", { class: "ui-side-scroll" }, items);
        this.nav.append(this.scroll);
        this.foot = h("div", { class: "ui-side-foot" }, foot);
        if (bool(this, "collapsible")) {
          this.colBtn = h("button", { class: "ui-side-link", type: "button", onclick: () => this.toggle() });
          this.foot.append(this.colBtn);
        }
        if (this.foot.childNodes.length) this.nav.append(this.foot);
        this.replaceChildren(this.nav);
        this.nav.addEventListener("keydown", (e) => this.key(e));
      }
      this._mq = window.matchMedia && matchMedia(`(max-width: ${(+this.getAttribute("breakpoint") || 768) - 1}px)`) || { matches: false, addEventListener() {
      }, removeEventListener() {
      } };
      this._mqh = () => this.applyMode();
      this._mq.addEventListener("change", this._mqh);
      this._esc = (e) => e.key === "Escape" && this.mobile && this.hasAttribute("open") && this.closeMobile();
      document.addEventListener("keydown", this._esc);
      this.applyMode();
      this.sync();
    }
    disconnectedCallback() {
      this._mq?.removeEventListener("change", this._mqh);
      document.removeEventListener("keydown", this._esc);
      this.scrim?.remove();
      this.scrim = null;
      this._mq = null;
      this._mqh = null;
      this._esc = null;
    }
    attributeChangedCallback(n) {
      if (!this.nav) return;
      if (n === "breakpoint") {
        this.disconnectedCallback();
        this.connectedCallback();
      } else this.sync();
    }
    get mobile() {
      return this.hasAttribute("data-mobile");
    }
    get collapsed() {
      return this.hasAttribute("collapsed");
    }
    applyMode() {
      const m = this._mq.matches;
      this.toggleAttribute("data-mobile", m);
      if (!m) this.removeAttribute("open");
      this.sync();
    }
    sync() {
      const w = this.getAttribute("width");
      w ? this.style.setProperty("--ui-sidebar-width", w) : this.style.removeProperty("--ui-sidebar-width");
      const c = this.collapsed && !this.mobile;
      if (this.colBtn) {
        this.colBtn.replaceChildren(icon(c ? "panel-left-open" : "panel-left-close"), h("span", { class: "ui-side-label ui-side-collapse-label", text: "Collapse" }));
        this.colBtn.setAttribute("aria-label", c ? "Expand sidebar" : "Collapse sidebar");
        this.colBtn.setAttribute("aria-expanded", String(!c));
      }
      this.querySelectorAll("ui-sidebar-item").forEach((it) => {
        if (!it.link) return;
        c ? it.link.setAttribute("title", it.text) : it.link.removeAttribute("title");
      });
      if (this.mobile && this.hasAttribute("open")) {
        if (!this.scrim) {
          this.scrim = h("div", { class: "ui-sidebar-scrim", onclick: () => this.closeMobile() });
          document.body.append(this.scrim);
          this._prev = document.activeElement;
          this.querySelector(".ui-side-link")?.focus();
        }
      } else if (this.scrim) {
        this.scrim.remove();
        this.scrim = null;
        this._prev?.focus?.({ preventScroll: true });
      }
    }
    collapse() {
      this.setAttribute("collapsed", "");
      emit(this, "ui-toggle", { collapsed: true, open: false });
    }
    expand() {
      this.removeAttribute("collapsed");
      emit(this, "ui-toggle", { collapsed: false, open: this.hasAttribute("open") });
    }
    openMobile() {
      if (this.mobile) {
        this.setAttribute("open", "");
        emit(this, "ui-toggle", { collapsed: false, open: true });
      }
    }
    closeMobile() {
      this.removeAttribute("open");
      emit(this, "ui-toggle", { collapsed: false, open: false });
    }
    toggle() {
      if (this.mobile) this.hasAttribute("open") ? this.closeMobile() : this.openMobile();
      else this.collapsed ? this.expand() : this.collapse();
    }
    select(item, e) {
      this.querySelectorAll("ui-sidebar-item[active]").forEach((i) => i !== item && i.removeAttribute("active"));
      item.setAttribute("active", "");
      const ev = emit(this, "ui-select", { item, href: item.getAttribute("href") }, true);
      if (ev.defaultPrevented) e?.preventDefault();
      if (this.mobile) this.closeMobile();
    }
    key(e) {
      const links = [...this.nav.querySelectorAll(".ui-side-link")].filter((l) => !l.closest(".ui-side-group[hidden]") && !(this.collapsed && !this.mobile && l.closest(".ui-side-group")));
      const i = links.indexOf(document.activeElement);
      if (i < 0) return;
      const go = (n) => {
        e.preventDefault();
        links[(n + links.length) % links.length]?.focus();
      };
      const item = document.activeElement.closest("ui-sidebar-item");
      if (e.key === "ArrowDown") go(i + 1);
      else if (e.key === "ArrowUp") go(i - 1);
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(links.length - 1);
      else if (e.key === "ArrowRight" && item?.isGroup && !item.hasAttribute("expanded") && !this.collapsed) {
        e.preventDefault();
        item.setAttribute("expanded", "");
      } else if (e.key === "ArrowLeft" && item?.isGroup && item.hasAttribute("expanded")) {
        e.preventDefault();
        item.removeAttribute("expanded");
      }
    }
  };
  define("ui-sidebar", UISidebar);
  if (typeof document !== "undefined" && !window.__omorphiaToggle) {
    window.__omorphiaToggle = true;
    document.addEventListener("click", (e) => {
      const t = e.target.closest?.("[data-ui-toggle]");
      if (!t) return;
      const el = document.querySelector(t.getAttribute("data-ui-toggle"));
      el?.toggle?.();
    });
  }

  // src/js/components/form-controls.js
  var valueOf = (el, name, fallback = "") => el.getAttribute(name) ?? fallback;
  var truth = (el, name) => bool(el, name);
  var hiddenInput = (type, name, value) => {
    const input = h("input", { type, id: uid("ui-form-value"), name: name || "", value: value ?? "", tabindex: "-1", "aria-hidden": "true" });
    input.hidden = true;
    return input;
  };
  var UIInput = class extends HTMLElement {
    static observedAttributes = ["type", "value", "placeholder", "name", "disabled", "readonly", "required", "clearable", "size", "label", "autocomplete", "icon", "min", "max", "minlength", "maxlength", "pattern", "step", "multiple", "inputmode"];
    connectedCallback() {
      if (this.input) {
        this.attachFormReset();
        this.sync();
        return;
      }
      const initial = this.textContent;
      this._defaultValue = valueOf(this, "value", initial);
      const allowed = ["text", "email", "password", "search", "url", "tel", "number"];
      const type = allowed.includes(valueOf(this, "type", "text")) ? valueOf(this, "type", "text") : "text";
      this.input = h("input", {
        class: "ui-input-control",
        type,
        id: this.id ? this.id + "-control" : uid("ui-input"),
        name: valueOf(this, "name"),
        placeholder: valueOf(this, "placeholder"),
        autocomplete: valueOf(this, "autocomplete"),
        min: valueOf(this, "min"),
        max: valueOf(this, "max"),
        minlength: valueOf(this, "minlength"),
        maxlength: valueOf(this, "maxlength"),
        pattern: valueOf(this, "pattern"),
        step: valueOf(this, "step"),
        multiple: truth(this, "multiple"),
        inputmode: valueOf(this, "inputmode"),
        required: truth(this, "required"),
        disabled: truth(this, "disabled"),
        readonly: truth(this, "readonly"),
        "aria-label": valueOf(this, "label") || valueOf(this, "placeholder") || "Text input"
      });
      this.input.value = this._defaultValue;
      this.frame = h("div", { class: "ui-input-frame" });
      this.iconNode = this.hasAttribute("icon") ? h("ui-icon", { name: this.getAttribute("icon") }) : null;
      if (this.iconNode) this.frame.append(this.iconNode);
      this.frame.append(this.input);
      this.clearButton = h("button", { class: "ui-input-clear", type: "button", "aria-label": "Clear input", hidden: true }, h("ui-icon", { name: "x", size: "14" }));
      this.clearButton.addEventListener("click", () => {
        this.input.value = "";
        this.sync();
        this.input.focus();
        this.emitValue("ui-input");
        this.emitValue("ui-change");
      });
      this.frame.append(this.clearButton);
      this.replaceChildren(this.frame);
      this.input.addEventListener("input", () => {
        this.sync();
        this.emitValue("ui-input");
      });
      this.input.addEventListener("change", () => this.emitValue("ui-change"));
      this.sync();
      this.attachFormReset();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => {
        this.input.value = this._defaultValue;
        this.sync();
        emit(this, "ui-reset", { value: this.value });
      });
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
    }
    attributeChangedCallback(name) {
      if (!this.input) return;
      if (name === "value") this.input.value = this.getAttribute("value") || "";
      if (name === "icon") this.syncIcon();
      this.sync();
    }
    syncIcon() {
      const name = this.getAttribute("icon");
      if (name && !this.iconNode) {
        this.iconNode = h("ui-icon", { name });
        this.frame.prepend(this.iconNode);
      } else if (!name && this.iconNode) {
        this.iconNode.remove();
        this.iconNode = null;
      } else if (name && this.iconNode) this.iconNode.setAttribute("name", name);
    }
    sync() {
      const allowed = ["text", "email", "password", "search", "url", "tel", "number"];
      const type = valueOf(this, "type", "text");
      if (allowed.includes(type) && this.input.type !== type) this.input.type = type;
      const attrs = ["placeholder", "name", "autocomplete", "min", "max", "minlength", "maxlength", "pattern", "step", "inputmode", "multiple", "disabled", "readonly", "required", "aria-label"];
      for (const key of attrs) {
        const source = key === "aria-label" ? this.getAttribute("label") || this.getAttribute("placeholder") || "Text input" : this.getAttribute(key);
        if (source == null || source === "false") this.input.removeAttribute(key);
        else this.input.setAttribute(key, source === "" ? "" : source);
      }
      this.classList.toggle("is-disabled", this.input.disabled);
      if (this.clearButton) {
        this.clearButton.hidden = !this.input.value || !truth(this, "clearable");
        this.clearButton.disabled = this.input.disabled;
      }
      const size = this.getAttribute("size");
      this.frame.dataset.size = size === "sm" || size === "lg" ? size : "md";
    }
    emitValue(name) {
      emit(this, name, { value: this.value, input: this.input });
    }
    get value() {
      return this.input?.value ?? valueOf(this, "value");
    }
    set value(value) {
      if (!this.input) this.setAttribute("value", value ?? "");
      else {
        this.input.value = value ?? "";
        this.setAttribute("value", value ?? "");
        this.sync();
      }
    }
    get disabled() {
      return !!this.input?.disabled;
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    get required() {
      return truth(this, "required");
    }
    set required(value) {
      this.toggleAttribute("required", !!value);
    }
    focus(options) {
      this.input?.focus(options);
    }
    select() {
      this.input?.select();
    }
    checkValidity() {
      return this.input?.checkValidity() ?? true;
    }
    reportValidity() {
      return this.input?.reportValidity() ?? true;
    }
  };
  define("ui-input", UIInput);
  var UITextarea = class extends HTMLElement {
    static observedAttributes = ["value", "placeholder", "name", "disabled", "readonly", "required", "rows", "minlength", "maxlength", "resize", "label", "auto-grow"];
    connectedCallback() {
      if (this.textarea) {
        this.attachFormReset();
        this.sync();
        return;
      }
      const initial = this.textContent;
      this._defaultValue = valueOf(this, "value", initial);
      this.textarea = h("textarea", {
        class: "ui-textarea-control",
        name: valueOf(this, "name"),
        placeholder: valueOf(this, "placeholder"),
        rows: valueOf(this, "rows", "3"),
        maxlength: valueOf(this, "maxlength"),
        disabled: truth(this, "disabled"),
        readonly: truth(this, "readonly"),
        required: truth(this, "required"),
        "aria-label": valueOf(this, "label") || valueOf(this, "placeholder") || "Text area"
      });
      this.textarea.value = this._defaultValue;
      this.frame = h("div", { class: "ui-textarea-frame" }, this.textarea);
      this.count = h("span", { class: "ui-textarea-count", "aria-live": "polite" });
      this.append(this.frame, this.count);
      this.textarea.addEventListener("input", () => {
        this.sync();
        emit(this, "ui-input", { value: this.value });
      });
      this.textarea.addEventListener("change", () => emit(this, "ui-change", { value: this.value }));
      this.sync();
      this.attachFormReset();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => {
        this.textarea.value = this._defaultValue;
        this.sync();
        emit(this, "ui-reset", { value: this.value });
      });
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
    }
    attributeChangedCallback(name) {
      if (!this.textarea) return;
      if (name === "value") this.textarea.value = this.getAttribute("value") || "";
      this.sync();
    }
    sync() {
      for (const key of ["placeholder", "name", "rows", "minlength", "maxlength", "disabled", "readonly", "required"]) {
        const v = this.getAttribute(key);
        if (v == null || v === "false") this.textarea.removeAttribute(key);
        else this.textarea.setAttribute(key, v);
      }
      this.textarea.setAttribute("aria-label", this.getAttribute("label") || this.getAttribute("placeholder") || "Text area");
      this.dataset.resize = valueOf(this, "resize", "vertical");
      if (truth(this, "auto-grow")) {
        this.textarea.style.height = "auto";
        this.textarea.style.height = Math.min(this.textarea.scrollHeight, 420) + "px";
      }
      const max = +(this.getAttribute("maxlength") || 0);
      this.count.textContent = max ? this.textarea.value.length + " / " + max : "";
      this.count.hidden = !max;
    }
    get value() {
      return this.textarea?.value ?? valueOf(this, "value");
    }
    set value(value) {
      if (!this.textarea) this.setAttribute("value", value ?? "");
      else {
        this.textarea.value = value ?? "";
        this.setAttribute("value", value ?? "");
        this.sync();
      }
    }
    get disabled() {
      return !!this.textarea?.disabled;
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    get required() {
      return truth(this, "required");
    }
    set required(value) {
      this.toggleAttribute("required", !!value);
    }
    focus(options) {
      this.textarea?.focus(options);
    }
    checkValidity() {
      return this.textarea?.checkValidity() ?? true;
    }
    reportValidity() {
      return this.textarea?.reportValidity() ?? true;
    }
  };
  define("ui-textarea", UITextarea);
  var UIChoice = class extends HTMLElement {
    static observedAttributes = ["checked", "disabled", "name", "value", "label", "required"];
    role = "checkbox";
    connectedCallback() {
      if (this.control) {
        this.attachFormReset();
        this.sync();
        return;
      }
      const label = this.getAttribute("label") || this.textContent.trim();
      this._defaultChecked = this.checked;
      this.control = h("button", { class: "ui-choice-control", type: "button", role: this.role, "aria-checked": "false", "aria-label": label || this.role, disabled: truth(this, "disabled") });
      this.indicator = h("span", { class: "ui-choice-indicator", "aria-hidden": "true" });
      this.text = h("span", { class: "ui-choice-label", text: label });
      this.formValue = hiddenInput("hidden", "", valueOf(this, "value", "on"));
      this.validityProxy = createValidityProxy(this, label || this.role);
      this.replaceChildren(this.control, this.text, this.formValue, this.validityProxy);
      this.attachFormReset();
      this.control.addEventListener("click", () => this.toggle());
      this.text.addEventListener("click", () => {
        if (this.disabled) return;
        this.toggle();
        this.control.focus({ preventScroll: true });
      });
      this.control.addEventListener("keydown", (event) => this.onKey(event));
      this.control.prepend(this.indicator);
      this.sync();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => {
        this.checked = this._defaultChecked;
        this.sync();
        emit(this, "ui-reset", { checked: this.checked, value: valueOf(this, "value", "on") });
      });
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
    }
    attributeChangedCallback() {
      if (this.control) this.sync();
    }
    get checked() {
      return this.hasAttribute("checked");
    }
    set checked(value) {
      this.toggleAttribute("checked", !!value);
    }
    get disabled() {
      return this.hasAttribute("disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    toggle() {
      if (this.disabled) return;
      this.checked = !this.checked;
      this.sync();
      this.changed();
    }
    onKey(event) {
      if (this.role === "radio" && ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"].includes(event.key)) {
        event.preventDefault();
        const name = this.getAttribute("name");
        if (!name) return;
        const scope = this.closest("form") || this.ownerDocument;
        const group = [...scope.querySelectorAll("ui-radio")].filter((item) => item.getAttribute("name") === name && !item.disabled);
        const at = group.indexOf(this);
        const next = group[(at + (event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1) + group.length) % group.length];
        if (next) {
          next.toggle();
          next.control.focus();
        }
      }
    }
    sync() {
      if (this.role === "radio" && this.checked) {
        const name = this.getAttribute("name");
        if (name) {
          const scope = this.closest("form") || this.ownerDocument;
          [...scope.querySelectorAll("ui-radio")].filter((item) => item !== this && item.getAttribute("name") === name && item.checked).forEach((item) => {
            item.checked = false;
            item.sync();
          });
        }
      }
      this.control.setAttribute("aria-checked", String(this.checked));
      this.control.setAttribute("aria-disabled", String(this.disabled));
      this.control.setAttribute("aria-required", String(bool(this, "required")));
      const radioName = this.getAttribute("name");
      const radioScope = this.closest("form") || this.ownerDocument;
      const radioGroup = this.role === "radio" && radioName ? [...radioScope.querySelectorAll("ui-radio")].filter((item) => item.getAttribute("name") === radioName && !item.disabled && !item.validityProxy?.matches(":disabled")) : [this];
      const ownsRequiredProxy = this.role !== "radio" || !radioName || radioGroup[0] === this;
      const groupRequired = this.role === "radio" && radioGroup.some((item) => bool(item, "required"));
      const groupHasValue = this.role === "radio" && radioGroup.some((item) => item.checked);
      const valid = this.checkValidity();
      this.control.setAttribute("aria-invalid", String(!valid));
      syncValidityProxy(this.validityProxy, {
        disabled: this.disabled,
        required: this.role === "radio" ? groupRequired && ownsRequiredProxy : bool(this, "required"),
        value: this.role === "radio" ? groupHasValue : this.checked,
        valid: this.role === "radio" && !ownsRequiredProxy ? true : valid,
        message: this.role === "radio" ? "Choose an option." : "Enable this option to continue."
      });
      if (this.role === "radio" && radioName && radioGroup[0] !== this) {
        const owner = radioGroup[0];
        if (owner?.validityProxy) {
          const groupValid = !groupRequired || groupHasValue;
          syncValidityProxy(owner.validityProxy, {
            disabled: owner.disabled,
            required: groupRequired,
            value: groupHasValue,
            valid: groupValid,
            message: "Choose an option."
          });
          owner.control?.setAttribute("aria-invalid", String(!groupValid));
        }
      }
      this.control.disabled = this.disabled;
      this.control.tabIndex = this.disabled ? -1 : 0;
      this.classList.toggle("is-checked", this.checked);
      this.classList.toggle("is-disabled", this.disabled);
      const label = this.getAttribute("label") || this.text.textContent || this.role;
      this.control.setAttribute("aria-label", label);
      this.formValue.name = this.checked ? this.getAttribute("name") || "" : "";
      this.formValue.value = valueOf(this, "value", "on");
      this.formValue.disabled = this.disabled;
      if (this.text.textContent !== (this.getAttribute("label") || this.text.textContent)) this.text.textContent = this.getAttribute("label");
    }
    checkValidity() {
      if (this.disabled || this.validityProxy?.matches(":disabled")) return true;
      if (this.role !== "radio") return !truth(this, "required") || this.checked;
      const name = this.getAttribute("name"), scope = this.closest("form") || this.ownerDocument;
      const group = name ? [...scope.querySelectorAll("ui-radio")].filter((item) => item.getAttribute("name") === name && !item.disabled && !item.validityProxy?.matches(":disabled")) : [this];
      const required = group.some((item) => truth(item, "required"));
      return !required || group.some((item) => item.checked);
    }
    reportValidity() {
      if (this.checkValidity()) return true;
      this.control?.setAttribute("aria-invalid", "true");
      this.control?.focus();
      emit(this, "ui-invalid", { checked: this.checked, role: this.role, reason: "value-missing" });
      return false;
    }
    get required() {
      return truth(this, "required");
    }
    set required(value) {
      this.toggleAttribute("required", !!value);
    }
    changed() {
      emit(this, "ui-input", { checked: this.checked, value: valueOf(this, "value", "on") });
      emit(this, "ui-change", { checked: this.checked, value: valueOf(this, "value", "on") });
    }
    focus(options) {
      this.control?.focus(options);
    }
  };
  var UICheckbox = class extends UIChoice {
    role = "checkbox";
  };
  define("ui-checkbox", UICheckbox);
  var UIRadio = class extends UIChoice {
    role = "radio";
    toggle() {
      if (this.disabled || this.checked) return;
      this.checked = true;
      this.sync();
      this.changed();
    }
  };
  define("ui-radio", UIRadio);
  var UISwitch = class extends UIChoice {
    role = "switch";
  };
  define("ui-switch", UISwitch);
  var UIRange = class extends HTMLElement {
    static observedAttributes = ["min", "max", "step", "value", "disabled", "name", "label"];
    connectedCallback() {
      if (this.track) {
        this.attachFormReset();
        this.sync();
        return;
      }
      this.min = Number(valueOf(this, "min", "0"));
      if (!Number.isFinite(this.min)) this.min = 0;
      this.max = Number(valueOf(this, "max", "100"));
      if (!Number.isFinite(this.max) || !(this.max > this.min)) this.max = this.min + 1;
      this.step = Math.max(1e-6, Number(valueOf(this, "step", "1")) || 1);
      this._value = this.clamp(Number(valueOf(this, "value", String(this.min))) || this.min);
      this._defaultValue = this._value;
      this.track = h("div", { class: "ui-range-track", role: "slider", tabindex: truth(this, "disabled") ? -1 : 0, "aria-label": valueOf(this, "label", "Range"), "aria-valuemin": this.min, "aria-valuemax": this.max });
      this.fill = h("span", { class: "ui-range-fill" });
      this.thumb = h("span", { class: "ui-range-thumb", "aria-hidden": "true" });
      this.hiddenValue = hiddenInput("hidden", valueOf(this, "name"), this._value);
      this.track.append(this.fill, this.thumb);
      this.replaceChildren(this.track, this.hiddenValue);
      this.track.addEventListener("pointerdown", (e) => this.startDrag(e));
      this.track.addEventListener("keydown", (e) => this.onKey(e));
      this.sync();
      this.attachFormReset();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => {
        this.value = this._defaultValue;
        emit(this, "ui-reset", { value: this.value });
      });
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
      this._dragCleanup?.("disconnect", true);
    }
    attributeChangedCallback(name) {
      if (name === "disabled" && this.hasAttribute("disabled")) this._dragCleanup?.("disabled", true);
      if (this.track) this.sync();
    }
    clamp(value) {
      const stepped = this.min + Math.round((value - this.min) / this.step) * this.step;
      const decimals = Math.min(6, Math.max(0, (String(this.step).split(".")[1] || "").length));
      const rounded = Number(stepped.toFixed(decimals));
      return Math.min(this.max, Math.max(this.min, rounded));
    }
    setFromPointer(event) {
      const rect = this.track.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      this.value = this.min + ratio * (this.max - this.min);
      emit(this, "ui-input", { value: this.value });
    }
    startDrag(event) {
      if (this.hasAttribute("disabled") || event.button !== 0 || this._dragCleanup) return;
      const doc = this.ownerDocument;
      const pointerId = event.pointerId;
      const initialValue = this.value;
      const matchesPointer = (next) => pointerId == null || next.pointerId == null || next.pointerId === pointerId;
      this.track.focus();
      this.setFromPointer(event);
      const cleanup = (reason, rollback = false) => {
        if (this._dragCleanup !== cleanup) return;
        this._dragCleanup = null;
        doc.removeEventListener("pointermove", move);
        doc.removeEventListener("pointerup", up);
        doc.removeEventListener("pointercancel", cancel);
        if (rollback) {
          this.value = initialValue;
          emit(this, "ui-cancel", { value: this.value, reason });
        } else emit(this, "ui-change", { value: this.value });
      };
      const move = (next) => {
        if (matchesPointer(next)) this.setFromPointer(next);
      };
      const up = (next) => {
        if (matchesPointer(next)) cleanup("pointerup");
      };
      const cancel = (next) => {
        if (matchesPointer(next)) cleanup("pointercancel", true);
      };
      this._dragCleanup = cleanup;
      doc.addEventListener("pointermove", move);
      doc.addEventListener("pointerup", up);
      doc.addEventListener("pointercancel", cancel);
    }
    onKey(event) {
      let next = this.value;
      if (event.key === "ArrowRight" || event.key === "ArrowUp") next += this.step;
      else if (event.key === "ArrowLeft" || event.key === "ArrowDown") next -= this.step;
      else if (event.key === "PageUp") next += this.step * 10;
      else if (event.key === "PageDown") next -= this.step * 10;
      else if (event.key === "Home") next = this.min;
      else if (event.key === "End") next = this.max;
      else return;
      event.preventDefault();
      this.value = next;
      emit(this, "ui-input", { value: this.value });
      emit(this, "ui-change", { value: this.value });
    }
    sync() {
      this.min = Number(valueOf(this, "min", "0"));
      if (!Number.isFinite(this.min)) this.min = 0;
      this.max = Number(valueOf(this, "max", "100"));
      if (!Number.isFinite(this.max) || !(this.max > this.min)) this.max = this.min + 1;
      this.step = Math.max(1e-6, Number(valueOf(this, "step", "1")) || 1);
      if (this.hasAttribute("value")) {
        const raw = Number(this.getAttribute("value"));
        this._value = this.clamp(Number.isFinite(raw) ? raw : this.min);
      } else this._value = this.clamp(this._value);
      const ratio = (this._value - this.min) / (this.max - this.min);
      this.style.setProperty("--ui-range-ratio", String(ratio));
      this.track.setAttribute("aria-valuenow", String(this._value));
      this.track.setAttribute("aria-disabled", String(this.hasAttribute("disabled")));
      this.track.tabIndex = this.hasAttribute("disabled") ? -1 : 0;
      this.hiddenValue.name = this.hasAttribute("disabled") ? "" : valueOf(this, "name");
      this.hiddenValue.value = String(this._value);
    }
    get value() {
      return this._value;
    }
    set value(value) {
      this._value = this.clamp(Number(value) || 0);
      this.setAttribute("value", String(this._value));
      if (this.track) this.sync();
    }
    get disabled() {
      return this.hasAttribute("disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    checkValidity() {
      return true;
    }
    reportValidity() {
      return true;
    }
    focus(options) {
      this.track?.focus(options);
    }
  };
  define("ui-range", UIRange);

  // src/js/components/select.js
  function matchPopoverWidth(popover, anchor, minWidth = 232, maxWidth = 380) {
    popover.reposition = () => {
      if (!popover.panel) return;
      const view = anchor.ownerDocument.defaultView;
      const available = Math.max(160, (view?.innerWidth || 1024) - 24);
      const minimum = Math.min(minWidth, available);
      const anchorWidth = anchor.getBoundingClientRect().width || 0;
      const width = Math.min(available, maxWidth, Math.max(minimum, anchorWidth));
      place(anchor, popover.panel, {
        placement: popover.getAttribute("placement") || "bottom-start",
        offset: 6,
        width: Math.round(width)
      });
    };
  }
  var UIOption = class extends HTMLElement {
    static observedAttributes = ["value", "label", "description", "disabled", "selected", "icon"];
    get value() {
      return this.getAttribute("value") ?? this.textContent.trim();
    }
    get label() {
      return this.getAttribute("label") || this.textContent.trim();
    }
    get disabled() {
      return bool(this, "disabled");
    }
  };
  define("ui-option", UIOption);
  var UISelect = class extends HTMLElement {
    static observedAttributes = ["value", "placeholder", "disabled", "multiple", "searchable", "name", "label", "placement", "required"];
    connectedCallback() {
      if (this.popoverElement) {
        this.attachFormReset();
        this.sync();
        return;
      }
      const children = [...this.children];
      this.options = children.filter((child) => child.localName === "ui-option");
      const selected = this.options.filter((option) => option.hasAttribute("selected")).map((option) => option.value);
      const configuredValue = this._value;
      this._value = configuredValue !== void 0 ? this.multiple ? Array.isArray(configuredValue) ? configuredValue.map(String) : configuredValue == null || configuredValue === "" ? [] : [String(configuredValue)] : String(configuredValue ?? "") : this.hasAttribute("value") ? this.multiple ? this.getAttribute("value").split(",").filter(Boolean) : this.getAttribute("value") : this.multiple ? selected : selected[0] || "";
      this._defaultValue = this.multiple ? [...this._value] : this._value;
      const trigger = h("button", { class: "ui-select-trigger", type: "button", slot: "trigger", "aria-label": this.getAttribute("label") || this.getAttribute("placeholder") || "Choose an option" });
      this.trigger = trigger;
      this.valueLabel = h("span", { class: "ui-select-value" });
      trigger.append(this.valueLabel, h("ui-icon", { class: "ui-select-chevron", name: "chevron-down" }));
      this.popoverElement = h("ui-popover", { placement: this.getAttribute("placement") || "bottom-start" }, trigger);
      this.panelContent = h("div", { class: "ui-select-panel", role: "presentation" });
      matchPopoverWidth(this.popoverElement, trigger);
      if (bool(this, "searchable")) {
        this.search = h("ui-input", { class: "ui-select-search", placeholder: "Search options\u2026", label: "Filter options", "aria-label": "Filter options" });
        this.search.addEventListener("ui-input", () => this.filter(this.search.value));
        this.panelContent.append(this.search);
      }
      this.list = h("div", { class: "ui-select-list", role: "listbox", "aria-label": this.getAttribute("label") || "Options" });
      this.formFields = h("span", { class: "ui-sr-only", "aria-hidden": "true" });
      this.validityProxy = createValidityProxy(this, this.getAttribute("label") || "Select an option");
      this.list.addEventListener("click", (event) => {
        const item = event.target.closest("[data-ui-option-index]");
        if (item) this.choose(this.options[Number(item.dataset.uiOptionIndex)]);
      });
      this.list.addEventListener("keydown", (event) => this.onListKey(event));
      this.panelContent.append(this.list, ...this.options);
      this.popoverElement.append(this.panelContent);
      this.popoverElement.addEventListener("ui-open", () => {
        this.renderOptions();
        if (this.search) {
          this.search.value = "";
          this.filter("");
          this.search.focus();
        } else this.focusSelected();
      });
      this.popoverElement.addEventListener("ui-close", () => {
        if (this.search) this.search.value = "";
      });
      trigger.addEventListener("keydown", (event) => {
        if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
          event.preventDefault();
          this.popoverElement.show();
          if (!this.search) this.focusSelected(event.key === "ArrowUp" ? -1 : 1);
        }
      });
      this.replaceChildren(this.popoverElement, this.formFields, this.validityProxy);
      this.attachFormReset();
      this.sync();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
      this.popoverElement?.hide();
    }
    attributeChangedCallback(name) {
      if (!this.popoverElement) return;
      if (name === "value" || name === "multiple") this._value = this.multiple ? (this.getAttribute("value") || "").split(",").filter(Boolean) : this.getAttribute("value") || "";
      this.sync();
    }
    get multiple() {
      return bool(this, "multiple");
    }
    get disabled() {
      return bool(this, "disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    get value() {
      return this._value ?? (this.multiple ? [] : "");
    }
    set value(value) {
      this._value = this.multiple ? Array.isArray(value) ? value.map(String) : value ? [String(value)] : [] : String(value ?? "");
      this.setAttribute("value", this.multiple ? this._value.join(",") : this._value);
      if (this.popoverElement) this.sync();
    }
    get selectedOptions() {
      return this.options.filter((option) => this.multiple ? this.value.includes(option.value) : this.value === option.value);
    }
    sync() {
      if (!this.multiple && Array.isArray(this._value)) this._value = this._value[0] || "";
      if (this.multiple && !Array.isArray(this._value)) this._value = this._value ? [String(this._value)] : [];
      this.trigger.disabled = this.disabled;
      this.trigger.setAttribute("aria-disabled", String(this.disabled));
      this.trigger.setAttribute("aria-required", String(bool(this, "required")));
      const valid = this.checkValidity();
      this.trigger.setAttribute("aria-invalid", String(!valid));
      syncValidityProxy(this.validityProxy, { disabled: this.disabled, required: bool(this, "required"), value: this.multiple ? this.value.length > 0 : !!this.value, valid, message: "Choose an option." });
      this.trigger.setAttribute("aria-haspopup", "listbox");
      this.trigger.setAttribute("aria-expanded", String(this.popoverElement.open));
      this.list.setAttribute("aria-multiselectable", String(this.multiple));
      this.renderLabel();
      this.updateFormFields();
      this.renderOptions();
    }
    renderLabel() {
      const selected = this.selectedOptions;
      this.valueLabel.replaceChildren();
      if (!selected.length) this.valueLabel.textContent = this.getAttribute("placeholder") || "Select an option";
      else if (this.multiple) {
        selected.forEach((option) => this.valueLabel.append(h("span", { class: "ui-select-chip", text: option.label })));
      } else this.valueLabel.textContent = selected[0].label;
      this.trigger.classList.toggle("is-placeholder", !selected.length);
    }
    updateFormFields() {
      const name = this.disabled ? "" : this.getAttribute("name") || "";
      const values = this.multiple ? this.value : this.value ? [this.value] : [];
      this.formFields.replaceChildren(...values.map((value) => h("input", { type: "hidden", id: uid("ui-select-value"), name, value })));
    }
    renderOptions() {
      if (!this.list) return;
      this.list.replaceChildren();
      this.options.forEach((option, index) => {
        const selected = this.multiple ? this.value.includes(option.value) : this.value === option.value;
        const row = h("button", {
          class: "ui-select-option",
          type: "button",
          role: "option",
          "data-ui-option-index": String(index),
          "aria-selected": String(selected),
          "aria-disabled": String(option.disabled),
          disabled: option.disabled
        });
        if (option.hasAttribute("icon")) row.append(h("ui-icon", { name: option.getAttribute("icon") }));
        const content = h("span", { class: "ui-select-option-copy" }, h("span", { class: "ui-select-option-label", text: option.label }));
        if (option.hasAttribute("description")) content.append(h("span", { class: "ui-select-option-desc", text: option.getAttribute("description") }));
        row.append(content, h("ui-icon", { class: "ui-select-option-check", name: "check" }));
        this.list.append(row);
      });
    }
    filter(query) {
      const q = String(query || "").trim().toLowerCase();
      this.list.querySelectorAll("[data-ui-option-index]").forEach((row) => {
        const option = this.options[Number(row.dataset.uiOptionIndex)];
        row.hidden = !!q && !(option.label + " " + (option.getAttribute("description") || "")).toLowerCase().includes(q);
      });
    }
    focusSelected(direction = 1) {
      const rows = [...this.list.querySelectorAll("[data-ui-option-index]:not([hidden]):not(:disabled)")];
      const selected = rows.find((row) => row.getAttribute("aria-selected") === "true");
      (selected || (direction < 0 ? rows.at(-1) : rows[0]))?.focus();
    }
    onListKey(event) {
      const rows = [...this.list.querySelectorAll("[data-ui-option-index]:not([hidden]):not(:disabled)")];
      const at = rows.indexOf(this.ownerDocument.activeElement);
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        rows[(at + (event.key === "ArrowDown" ? 1 : -1) + rows.length) % rows.length]?.focus();
      } else if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        (event.key === "Home" ? rows[0] : rows.at(-1))?.focus();
      } else if (event.key === "Escape") {
        event.preventDefault();
        this.popoverElement.hide();
        this.trigger.focus();
      } else if (event.key === "Tab") this.popoverElement.hide();
    }
    choose(option) {
      if (!option || option.disabled || this.disabled) return;
      let value;
      if (this.multiple) {
        const values = new Set(this.value);
        values.has(option.value) ? values.delete(option.value) : values.add(option.value);
        value = [...values];
      } else value = option.value;
      this.value = value;
      emit(this, "ui-input", { value: this.value, option });
      emit(this, "ui-change", { value: this.value, option, selectedOptions: this.selectedOptions });
      if (!this.multiple) {
        this.popoverElement.hide();
        this.trigger.focus();
      }
    }
    checkValidity() {
      if (this.disabled || this.validityProxy?.matches(":disabled")) return true;
      return !bool(this, "required") || (this.multiple ? this.value.length > 0 : !!this.value);
    }
    reportValidity() {
      if (this.checkValidity()) return true;
      this.trigger?.setAttribute("aria-invalid", "true");
      this.trigger?.focus();
      emit(this, "ui-invalid", { value: this.value, reason: "value-missing" });
      return false;
    }
    focus(options) {
      this.trigger?.focus(options);
    }
    formResetCallback() {
      this._value = this.multiple ? [...this._defaultValue || []] : this._defaultValue ?? "";
      this.sync();
      emit(this, "ui-reset", { value: this.value });
    }
  };
  define("ui-select", UISelect);

  // src/js/core/date.js
  var pad = (value) => String(value).padStart(2, "0");
  var isoDate = (date) => date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
  function parseDate(value) {
    if (value == null || value === "") return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value));
    if (!m) return null;
    const d = /* @__PURE__ */ new Date(0);
    d.setHours(0, 0, 0, 0);
    d.setFullYear(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return d.getFullYear() === Number(m[1]) && d.getMonth() === Number(m[2]) - 1 && d.getDate() === Number(m[3]) ? d : null;
  }
  var dateLabel = (date, locale) => new Intl.DateTimeFormat(locale || void 0, { year: "numeric", month: "short", day: "numeric" }).format(date);
  var yearMonth = (date) => date.getFullYear() * 12 + date.getMonth();
  function weekStartOf(value) {
    const n = Number.parseInt(value ?? "0", 10);
    return Number.isFinite(n) ? Math.min(6, Math.max(0, n)) : 0;
  }
  function shiftMonth(date, amount) {
    const d = new Date(date.getFullYear(), date.getMonth() + amount, 1);
    d.setDate(Math.min(date.getDate(), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()));
    return d;
  }
  function isDateWithinBounds(date, minValue = "", maxValue = "") {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) return false;
    const min = parseDate(minValue), max = parseDate(maxValue);
    if (min && max && min > max) return false;
    const value = isoDate(date);
    return (!min || value >= isoDate(min)) && (!max || value <= isoDate(max));
  }
  function clampDateToBounds(date, minValue = "", maxValue = "") {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) return null;
    const min = parseDate(minValue), max = parseDate(maxValue);
    if (min && max && min > max) return null;
    if (min && isoDate(date) < isoDate(min)) return min;
    if (max && isoDate(date) > isoDate(max)) return max;
    return date;
  }

  // src/js/core/time.js
  function parseTime(value) {
    const m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(value || ""));
    return m ? { hour: Number(m[1]), minute: Number(m[2]) } : null;
  }
  var defaultTime = () => ({ hour: 9, minute: 0 });
  function parseTypedTime(raw) {
    const v = String(raw || "").trim();
    let m = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(v);
    if (m) return { hour: Number(m[1]), minute: Number(m[2]) };
    m = /^(0?[1-9]|1[0-2]):([0-5]\d)\s*(AM|PM)$/i.exec(v);
    return m ? { hour: Number(m[1]) % 12 + (m[3].toUpperCase() === "PM" ? 12 : 0), minute: Number(m[2]) } : null;
  }
  function normalizeTimeStep(value) {
    const n = Number(value || 5);
    return Number.isInteger(n) && n >= 1 && n <= 30 ? n : 5;
  }

  // src/js/components/date-time-picker.js
  var safeDateFormatter = (locale, options) => {
    try {
      return new Intl.DateTimeFormat(locale || void 0, options);
    } catch {
      return new Intl.DateTimeFormat(void 0, options);
    }
  };
  var safeDateLabel = (date, locale) => {
    try {
      return dateLabel(date, locale);
    } catch {
      return date.toDateString();
    }
  };
  var UIDatePicker = class extends HTMLElement {
    static observedAttributes = ["value", "min", "max", "disabled", "required", "placeholder", "locale", "week-start", "placement", "name", "label"];
    connectedCallback() {
      if (this.popoverElement) {
        this.attachFormReset();
        this.sync();
        return;
      }
      const initialValue = parseDate(this.getAttribute("value"));
      this._value = isDateWithinBounds(initialValue, this.getAttribute("min"), this.getAttribute("max")) ? isoDate(initialValue) : "";
      const initial = parseDate(this._value) || /* @__PURE__ */ new Date();
      this._activeDate = this._value || (isDateWithinBounds(initial, this.getAttribute("min"), this.getAttribute("max")) ? isoDate(initial) : "");
      this.view = new Date(initial.getFullYear(), initial.getMonth(), 1);
      this.trigger = h("button", { class: "ui-date-trigger", type: "button", slot: "trigger", "aria-haspopup": "dialog", "aria-label": this.getAttribute("label") || "Choose date" });
      this.valueLabel = h("span", { class: "ui-date-value" });
      this.trigger.append(h("ui-icon", { name: "calendar" }), this.valueLabel, h("ui-icon", { name: "chevron-down", class: "ui-date-chevron" }));
      this.popoverElement = h("ui-popover", { placement: this.getAttribute("placement") || "bottom-start" }, this.trigger);
      this.calendar = h("div", { class: "ui-calendar", role: "dialog", "aria-label": "Choose a date" });
      this.header = h("div", { class: "ui-calendar-head" });
      this.prev = h("button", { class: "ui-calendar-nav", type: "button", "aria-label": "Previous month" }, h("ui-icon", { name: "chevron-left" }));
      this.monthLabel = h("strong", { class: "ui-calendar-month" });
      this.next = h("button", { class: "ui-calendar-nav", type: "button", "aria-label": "Next month" }, h("ui-icon", { name: "chevron-right" }));
      this.header.append(this.prev, this.monthLabel, this.next);
      this.weekdays = h("div", { class: "ui-calendar-weekdays", role: "row" });
      this.days = h("div", { class: "ui-calendar-days", role: "grid", "aria-label": "Calendar days", "aria-roledescription": "calendar" });
      this.footer = h("div", { class: "ui-calendar-footer" });
      this.clearButton = h("button", { class: "ui-calendar-text-action", type: "button", text: "Clear" });
      this.todayButton = h("button", { class: "ui-calendar-text-action", type: "button", text: "Today" });
      this.footer.append(this.clearButton, this.todayButton);
      this.calendar.append(this.header, this.weekdays, this.days, this.footer);
      this.prev.addEventListener("click", () => this.changeMonth(-1));
      this.next.addEventListener("click", () => this.changeMonth(1));
      this.days.addEventListener("click", (event) => {
        const button = event.target.closest("[data-date]");
        if (button && !button.disabled) this.select(button.dataset.date);
      });
      this.days.addEventListener("keydown", (event) => this.onDayKey(event));
      this.clearButton.addEventListener("click", () => this.select(""));
      this.todayButton.addEventListener("click", () => this.select(isoDate(/* @__PURE__ */ new Date())));
      this.popoverElement.addEventListener("ui-open", () => this.focusCurrentDay());
      this.popoverElement.append(this.calendar);
      this.hiddenValue = h("input", { type: "hidden", id: uid("ui-date-value"), name: this.getAttribute("name") || "", value: this._value });
      this.hiddenValue.hidden = true;
      this._defaultValue = this._value;
      this.validityProxy = createValidityProxy(this, this.getAttribute("label") || "Choose date");
      this.replaceChildren(this.popoverElement, this.hiddenValue, this.validityProxy);
      this.sync();
      this.attachFormReset();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
    }
    formResetCallback() {
      this._value = this._defaultValue;
      this._activeDate = this._defaultValue;
      const initial = parseDate(this._defaultValue) || /* @__PURE__ */ new Date();
      this.view = new Date(initial.getFullYear(), initial.getMonth(), 1);
      this.setAttribute("value", this._defaultValue);
      this.sync();
      emit(this, "ui-reset", { value: this.value });
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
    }
    attributeChangedCallback(name, _oldValue, newValue) {
      if (!this.popoverElement) return;
      if (name === "value") {
        const date = parseDate(newValue);
        this._value = isDateWithinBounds(date, this.getAttribute("min"), this.getAttribute("max")) ? isoDate(date) : "";
        this._activeDate = this._value;
        if (date && this._value) this.view = new Date(date.getFullYear(), date.getMonth(), 1);
      } else if (name === "min" || name === "max") {
        const min = parseDate(this.getAttribute("min")), max = parseDate(this.getAttribute("max"));
        if (this._boundsValid && min && max && min > max) this.view = new Date(min.getFullYear(), min.getMonth(), 1);
        else if (this._boundsValid) {
          if (min && yearMonth(this.view) < yearMonth(min)) this.view = new Date(min.getFullYear(), min.getMonth(), 1);
          if (max && yearMonth(this.view) > yearMonth(max)) this.view = new Date(max.getFullYear(), max.getMonth(), 1);
        }
        const current = parseDate(this._value);
        if (!this._boundsValid || current && !isDateWithinBounds(current, this.getAttribute("min"), this.getAttribute("max"))) {
          this._value = "";
          this._activeDate = "";
          if (this.getAttribute("value")) this.setAttribute("value", "");
        }
      }
      this.sync();
    }
    get value() {
      return this._value || "";
    }
    set value(value) {
      const parsed = parseDate(String(value || ""));
      const valid = this._boundsValid && isDateWithinBounds(parsed, this.getAttribute("min"), this.getAttribute("max")) ? parsed : null;
      this._value = valid ? isoDate(valid) : "";
      this._activeDate = this._value;
      if (valid) this.view = new Date(valid.getFullYear(), valid.getMonth(), 1);
      this.setAttribute("value", this._value);
      if (this.calendar) this.sync();
    }
    get date() {
      return parseDate(this.value);
    }
    focus(options) {
      this.trigger?.focus(options);
    }
    get open() {
      return !!this.popoverElement?.open;
    }
    show() {
      this.popoverElement?.show();
    }
    hide() {
      this.popoverElement?.hide();
    }
    toggle() {
      this.popoverElement?.toggle();
    }
    get disabled() {
      return this.hasAttribute("disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    get required() {
      return this.hasAttribute("required");
    }
    set required(value) {
      this.toggleAttribute("required", !!value);
    }
    get _boundsValid() {
      const minRaw = this.getAttribute("min"), maxRaw = this.getAttribute("max");
      const min = parseDate(minRaw), max = parseDate(maxRaw);
      return (!minRaw || !!min) && (!maxRaw || !!max) && (!min || !max || min <= max);
    }
    checkValidity() {
      if (this.disabled || this.validityProxy?.matches(":disabled")) return true;
      return this._boundsValid && (!this.required || !!this.value) && (!this.value || isDateWithinBounds(this.date, this.getAttribute("min"), this.getAttribute("max")));
    }
    reportValidity() {
      if (this.checkValidity()) return true;
      this.trigger?.setAttribute("aria-invalid", "true");
      this.trigger?.focus();
      emit(this, "ui-invalid", { value: this.value, reason: "value-missing" });
      return false;
    }
    isDisabled(date) {
      const iso2 = isoDate(date);
      const minRaw = this.getAttribute("min"), maxRaw = this.getAttribute("max");
      const min = parseDate(minRaw), max = parseDate(maxRaw);
      if (!this._boundsValid) return true;
      return this.disabled || !isDateWithinBounds(date, min ? isoDate(min) : "", max ? isoDate(max) : "");
    }
    sync() {
      this.trigger.disabled = this.disabled;
      this.trigger.setAttribute("aria-disabled", String(this.disabled));
      this.trigger.setAttribute("aria-required", String(this.required));
      this.trigger.setAttribute("aria-invalid", String(!this.checkValidity()));
      this.valueLabel.textContent = this.date ? safeDateLabel(this.date, this.getAttribute("locale")) : this.getAttribute("placeholder") || "Choose date";
      this.trigger.classList.toggle("is-placeholder", !this.value);
      this.trigger.setAttribute("aria-expanded", String(this.popoverElement.open));
      const min = parseDate(this.getAttribute("min")), max = parseDate(this.getAttribute("max"));
      const monthValue = yearMonth(this.view);
      this.prev.disabled = this.disabled || !this._boundsValid || !!(min && monthValue <= yearMonth(min));
      this.next.disabled = this.disabled || !this._boundsValid || !!(max && monthValue >= yearMonth(max));
      this.clearButton.disabled = this.disabled || !this.value;
      this.todayButton.disabled = this.disabled || this.isDisabled(/* @__PURE__ */ new Date());
      this.hiddenValue.name = this.disabled || !this.checkValidity() ? "" : this.getAttribute("name") || "";
      this.hiddenValue.value = this.value;
      syncValidityProxy(this.validityProxy, { disabled: this.disabled, required: this.required, value: !!this.value, valid: this.checkValidity(), message: "Choose a valid date." });
      this.renderCalendar();
    }
    renderCalendar() {
      const year = this.view.getFullYear(), month = this.view.getMonth();
      this.monthLabel.textContent = safeDateFormatter(this.getAttribute("locale"), { month: "long", year: "numeric" }).format(this.view);
      const weekStart = weekStartOf(this.getAttribute("week-start"));
      const base = new Date(year, month, 1);
      const offset = (base.getDay() - weekStart + 7) % 7;
      const start = new Date(year, month, 1 - offset);
      const formatter = safeDateFormatter(this.getAttribute("locale"), { weekday: "short" });
      this.weekdays.replaceChildren(...Array.from({ length: 7 }, (_, i) => {
        const day = new Date(2024, 0, 7 + (weekStart + i) % 7);
        return h("span", { role: "columnheader", text: formatter.format(day) });
      }));
      const dates = Array.from({ length: 42 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
      const enabledDates = dates.filter((date) => !this.isDisabled(date));
      const active = enabledDates.find((date) => isoDate(date) === this._activeDate) || enabledDates.find((date) => isoDate(date) === this.value) || enabledDates.find((date) => isoDate(date) === isoDate(/* @__PURE__ */ new Date())) || enabledDates[0];
      this._activeDate = active ? isoDate(active) : "";
      const items = dates.map((date) => {
        const iso2 = isoDate(date), outside = date.getMonth() !== month, selected = iso2 === this.value;
        const button = h("button", {
          class: "ui-calendar-day" + (outside ? " is-outside" : "") + (selected ? " is-selected" : ""),
          type: "button",
          "data-date": iso2,
          "aria-label": safeDateLabel(date, this.getAttribute("locale")),
          "aria-current": iso2 === isoDate(/* @__PURE__ */ new Date()) ? "date" : null,
          disabled: this.isDisabled(date),
          tabindex: iso2 === this._activeDate ? "0" : "-1"
        }, String(date.getDate()));
        return h("div", { role: "gridcell", "aria-selected": String(selected) }, button);
      });
      const weeks = Array.from(
        { length: 6 },
        (_, index) => h("div", { class: "ui-calendar-week", role: "row" }, ...items.slice(index * 7, index * 7 + 7))
      );
      this.days.replaceChildren(...weeks);
    }
    changeMonth(amount) {
      if (this.disabled) return;
      const target = new Date(this.view.getFullYear(), this.view.getMonth() + amount, 1);
      const min = parseDate(this.getAttribute("min")), max = parseDate(this.getAttribute("max"));
      if (!this._boundsValid) return;
      if (min && max && min > max) return;
      if (min && yearMonth(target) < yearMonth(min)) return;
      if (max && yearMonth(target) > yearMonth(max)) return;
      this.view = target;
      this.renderCalendar();
      this.syncNavigation();
    }
    syncNavigation() {
      if (!this.prev || !this.next) return;
      const min = parseDate(this.getAttribute("min")), max = parseDate(this.getAttribute("max"));
      const month = yearMonth(this.view), invalidRange = !this._boundsValid || !!(min && max && min > max);
      this.prev.disabled = this.disabled || invalidRange || !!(min && month <= yearMonth(min));
      this.next.disabled = this.disabled || invalidRange || !!(max && month >= yearMonth(max));
    }
    focusCurrentDay() {
      const target = this.days.querySelector('[data-date="' + this._activeDate + '"]:not(:disabled)') || this.days.querySelector("button:not(:disabled)");
      target?.focus({ preventScroll: true });
    }
    onDayKey(event) {
      const current = parseDate(event.target.dataset.date);
      if (!current || this.disabled) return;
      let next = null;
      if (event.key === "ArrowLeft") next = new Date(current.getFullYear(), current.getMonth(), current.getDate() - 1);
      else if (event.key === "ArrowRight") next = new Date(current.getFullYear(), current.getMonth(), current.getDate() + 1);
      else if (event.key === "ArrowUp") next = new Date(current.getFullYear(), current.getMonth(), current.getDate() - 7);
      else if (event.key === "ArrowDown") next = new Date(current.getFullYear(), current.getMonth(), current.getDate() + 7);
      else if (event.key === "Home") next = new Date(current.getFullYear(), current.getMonth(), current.getDate() - (current.getDay() - weekStartOf(this.getAttribute("week-start")) + 7) % 7);
      else if (event.key === "End") next = new Date(current.getFullYear(), current.getMonth(), current.getDate() + (6 - (current.getDay() - weekStartOf(this.getAttribute("week-start")) + 7) % 7));
      else if (event.key === "PageUp") next = shiftMonth(current, event.shiftKey ? -12 : -1);
      else if (event.key === "PageDown") next = shiftMonth(current, event.shiftKey ? 12 : 1);
      else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        this.select(event.target.dataset.date);
        return;
      } else return;
      event.preventDefault();
      next = clampDateToBounds(next, this.getAttribute("min"), this.getAttribute("max"));
      if (!next || this.isDisabled(next)) return;
      this._activeDate = isoDate(next);
      if (next.getMonth() !== this.view.getMonth() || next.getFullYear() !== this.view.getFullYear()) this.view = new Date(next.getFullYear(), next.getMonth(), 1);
      this.renderCalendar();
      this.syncNavigation();
      this.days.querySelector('[data-date="' + isoDate(next) + '"]:not(:disabled)')?.focus({ preventScroll: true });
    }
    select(value) {
      if (this.disabled) return;
      const date = parseDate(value);
      if (date && this.isDisabled(date)) return;
      this._value = date ? isoDate(date) : "";
      this._activeDate = this._value;
      this.setAttribute("value", this._value);
      if (date) this.view = new Date(date.getFullYear(), date.getMonth(), 1);
      this.sync();
      emit(this, "ui-input", { value: this.value, date: this.date });
      emit(this, "ui-change", { value: this.value, date: this.date });
      if (date || !value) {
        this.popoverElement.hide();
        this.trigger.focus();
      }
    }
  };
  define("ui-date-picker", UIDatePicker);
  var UITimePicker = class extends HTMLElement {
    static observedAttributes = ["value", "disabled", "required", "placeholder", "format", "step", "placement", "label", "name"];
    connectedCallback() {
      if (this.popoverElement) {
        this.attachFormReset();
        this.sync();
        return;
      }
      this._time = parseTime(this.getAttribute("value")) || defaultTime();
      this._hasValue = !!parseTime(this.getAttribute("value"));
      this._invalidValue = !!this.getAttribute("value") && !parseTime(this.getAttribute("value"));
      this._typedDraft = null;
      this._dialPart = "hour";
      this._dialDragCleanup = null;
      this._dialPointerId = null;
      this._skipDialClick = false;
      this.input = h("input", {
        class: "ui-time-input",
        id: uid("ui-time-input"),
        type: "text",
        inputmode: "text",
        autocomplete: "off",
        spellcheck: "false",
        "aria-label": this.getAttribute("label") || "Time",
        placeholder: this.getAttribute("placeholder") || (this.is12Hour ? "h:mm AM" : "HH:mm")
      });
      this.trigger = h("button", {
        class: "ui-time-trigger",
        type: "button",
        "aria-haspopup": "dialog",
        "aria-label": "Open time options"
      }, h("ui-icon", { name: "clock" }));
      this.field = h("div", { class: "ui-time-field", slot: "trigger" }, this.input, this.trigger);
      this.popoverElement = h("ui-popover", { placement: this.getAttribute("placement") || "bottom-start" }, this.field);
      this.panel = h("div", { class: "ui-time-panel", role: "dialog", "aria-label": "Choose time" });
      this.display = h("div", { class: "ui-time-display", role: "group", "aria-label": "Selected time" });
      this.hourButton = h("button", {
        class: "ui-time-part",
        type: "button",
        "aria-label": "Select hours",
        "aria-pressed": "true"
      });
      this.separator = h("span", { class: "ui-time-separator", text: ":" });
      this.minuteButton = h("button", {
        class: "ui-time-part",
        type: "button",
        "aria-label": "Select minutes",
        "aria-pressed": "false"
      });
      this.period = h("button", {
        class: "ui-time-period",
        type: "button",
        "aria-label": "Toggle AM or PM",
        hidden: true
      });
      this.display.append(this.hourButton, this.separator, this.minuteButton, this.period);
      this.dial = h("div", {
        class: "ui-time-dial",
        role: "slider",
        tabindex: "0",
        "aria-label": "Hours",
        "aria-roledescription": "analog clock face",
        "aria-valuemin": "0",
        "aria-valuemax": "23",
        "aria-valuenow": String(this._time.hour)
      });
      this.hand = h("span", { class: "ui-time-dial-hand", "aria-hidden": "true" });
      this.center = h("span", { class: "ui-time-dial-center", "aria-hidden": "true" });
      this.numbers = h("div", { class: "ui-time-dial-numbers", "aria-hidden": "true" });
      this.dial.append(this.hand, this.center, this.numbers);
      this.panel.append(this.display, this.dial);
      this.popoverElement.append(this.panel);
      this.hourButton.addEventListener("click", () => this.setDialPart("hour"));
      this.minuteButton.addEventListener("click", () => this.setDialPart("minute"));
      this.period.addEventListener("click", () => {
        if (this.disabled) return;
        this._time.hour = (this._time.hour + 12) % 24;
        this.commit("hour");
      });
      this.dial.addEventListener("pointerdown", (event) => this.beginDialPointer(event));
      this.dial.addEventListener("click", (event) => this.onDialClick(event));
      this.dial.addEventListener("keydown", (event) => this.onDialKey(event));
      this.input.addEventListener("click", (event) => {
        event.stopPropagation();
        this.popoverElement.show();
      });
      this.input.addEventListener("input", () => this.handleTypedInput());
      this.input.addEventListener("change", () => this.commitTypedInput());
      this.input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          this.commitTypedInput();
          this.popoverElement.hide();
        } else if (event.key === "ArrowDown") {
          event.preventDefault();
          this.popoverElement.show();
          this.focusDial();
        }
      });
      this.popoverElement.addEventListener("ui-open", () => {
        if (this.ownerDocument.activeElement !== this.input) this.focusDial();
      });
      this.hiddenValue = h("input", {
        type: "hidden",
        id: uid("ui-time-value"),
        name: this.getAttribute("name") || "",
        value: this.value
      });
      this.hiddenValue.hidden = true;
      this._defaultValue = this.getAttribute("value") || "";
      this.validityProxy = createValidityProxy(this, this.getAttribute("label") || "Choose time");
      this.replaceChildren(this.popoverElement, this.hiddenValue, this.validityProxy);
      this.sync();
      this.attachFormReset();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
    }
    formResetCallback() {
      this._typedDraft = null;
      const parsed = parseTime(this._defaultValue);
      this._invalidValue = !!this._defaultValue && !parsed;
      this._hasValue = !!parsed;
      this._time = parsed || defaultTime();
      this.setAttribute("value", this._defaultValue);
      this.sync();
      emit(this, "ui-reset", { value: this.value });
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
      if (this._dialDragCancel) this._dialDragCancel({ pointerId: this._dialPointerId });
      else this._dialDragCleanup?.();
    }
    attributeChangedCallback(name, _oldValue, newValue) {
      if (!this.popoverElement) return;
      if (name === "value") {
        this._typedDraft = null;
        const parsed = parseTime(newValue);
        this._invalidValue = !!newValue && !parsed;
        this._hasValue = !!parsed;
        if (parsed) this._time = parsed;
        else if (!this._invalidValue) this._time = defaultTime();
      }
      this.sync();
    }
    get value() {
      if (this._invalidValue || !this._hasValue) return "";
      const time = this._time || defaultTime();
      return pad(time.hour) + ":" + pad(time.minute);
    }
    set value(value) {
      const raw = String(value ?? "");
      const parsed = parseTime(raw);
      this._typedDraft = null;
      this._invalidValue = raw.trim() !== "" && !parsed;
      this._hasValue = !!parsed;
      this._time = parsed || defaultTime();
      this.setAttribute("value", this._invalidValue ? raw : this.value);
      if (this.popoverElement) this.sync();
    }
    get disabled() {
      return this.hasAttribute("disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    focus(options) {
      this.input?.focus(options);
    }
    get open() {
      return !!this.popoverElement?.open;
    }
    show() {
      this.popoverElement?.show();
    }
    hide() {
      this.popoverElement?.hide();
    }
    toggle() {
      this.popoverElement?.toggle();
    }
    get is12Hour() {
      return this.getAttribute("format") === "12h";
    }
    sync() {
      const hour = this._time.hour;
      const displayHour = this.is12Hour ? (hour + 11) % 12 + 1 : hour;
      this.input.placeholder = this.getAttribute("placeholder") || (this.is12Hour ? "h:mm AM" : "HH:mm");
      this.input.setAttribute("aria-label", this.getAttribute("label") || "Time");
      this.input.disabled = this.disabled;
      this.input.setAttribute("aria-invalid", String(!!this._invalidValue));
      this.input.value = this._invalidValue ? this._typedDraft ?? this.getAttribute("value") ?? "" : (this.is12Hour ? String(displayHour) : pad(displayHour)) + ":" + pad(this._time.minute) + (this.is12Hour ? hour < 12 ? " AM" : " PM" : "");
      this.trigger.disabled = this.disabled;
      this.trigger.setAttribute("aria-disabled", String(this.disabled));
      this.trigger.setAttribute("aria-expanded", String(this.popoverElement.open));
      this.hourButton.textContent = this.is12Hour ? String(displayHour) : pad(displayHour);
      this.minuteButton.textContent = pad(this._time.minute);
      this.hourButton.disabled = this.disabled;
      this.minuteButton.disabled = this.disabled;
      this.hourButton.setAttribute("aria-pressed", String(this._dialPart === "hour"));
      this.minuteButton.setAttribute("aria-pressed", String(this._dialPart === "minute"));
      this.period.hidden = !this.is12Hour;
      this.period.disabled = this.disabled;
      this.period.textContent = hour < 12 ? "AM" : "PM";
      this.hiddenValue.name = this.disabled || this._invalidValue || !this._hasValue ? "" : this.getAttribute("name") || "";
      this.hiddenValue.value = this._hasValue ? this.value : "";
      syncValidityProxy(this.validityProxy, { disabled: this.disabled, required: this.required, value: this._hasValue, valid: this.checkValidity(), message: "Enter a valid time." });
      this.renderDial();
    }
    renderDial() {
      if (!this.dial) return;
      const part = this._dialPart;
      const hour = this._time.hour;
      const hour12 = (hour + 11) % 12 + 1;
      const minute = this._time.minute;
      const size = this.dial.clientWidth || 232;
      const center = size / 2;
      const outerRadius = center - 25;
      const innerRadius = outerRadius * 0.62;
      this.dial.setAttribute("aria-label", part === "hour" ? "Hours" : "Minutes");
      this.dial.setAttribute("aria-disabled", String(this.disabled));
      this.dial.tabIndex = this.disabled ? -1 : 0;
      this.dial.setAttribute("aria-valuemin", part === "hour" ? this.is12Hour ? "1" : "0" : "0");
      this.dial.setAttribute("aria-valuemax", part === "hour" ? this.is12Hour ? "12" : "23" : "59");
      this.dial.setAttribute("aria-valuenow", String(part === "hour" ? this.is12Hour ? hour12 : hour : minute));
      this.dial.setAttribute("aria-valuetext", part === "hour" ? this.is12Hour ? String(hour12) + (hour < 12 ? " AM" : " PM") : pad(hour) : pad(minute) + " minutes");
      this.dial.classList.toggle("is-24-hour", !this.is12Hour);
      this.dial.classList.toggle("is-minute", part === "minute");
      const labels = [];
      const addLabel = (text3, radius, angle, ring, selected) => {
        const label = h("span", {
          class: "ui-time-dial-label ui-time-dial-label--" + ring + (selected ? " is-selected" : ""),
          text: text3
        });
        label.style.left = center + Math.sin(angle) * radius + "px";
        label.style.top = center - Math.cos(angle) * radius + "px";
        labels.push(label);
      };
      let handAngle = 0;
      let handRadius = outerRadius;
      if (part === "hour") {
        const hourIndex = hour % 12;
        handAngle = hourIndex * Math.PI / 6;
        const inner = !this.is12Hour && (hour === 0 || hour > 12);
        handRadius = inner ? innerRadius : outerRadius;
        for (let index = 0; index < 12; index++) {
          const angle = index * Math.PI / 6;
          const outerHour = index === 0 ? 12 : index;
          const outerSelected = !inner && hour12 === outerHour;
          addLabel(this.is12Hour ? String(outerHour) : pad(outerHour), outerRadius, angle, "outer", outerSelected);
          if (!this.is12Hour) {
            const innerHour = index === 0 ? 0 : index + 12;
            const innerSelected = inner && hour === innerHour;
            addLabel(pad(innerHour), innerRadius, angle, "inner", innerSelected);
          }
        }
      } else {
        handAngle = minute * Math.PI / 30;
        for (let value = 0; value < 60; value += 5) {
          const angle = value * Math.PI / 30;
          addLabel(pad(value), outerRadius, angle, "minute", value === minute);
        }
      }
      this.numbers.replaceChildren(...labels);
      this.hand.style.height = handRadius + "px";
      this.hand.style.transform = "translate(-50%, -100%) rotate(" + handAngle * 180 / Math.PI + "deg)";
    }
    setDialPart(part) {
      if (this.disabled || part !== "hour" && part !== "minute") return;
      this._dialPart = part;
      this.sync();
      this.focusDial();
    }
    focusDial() {
      if (!this.disabled) this.dial?.focus({ preventScroll: true });
    }
    pickDialAt(clientX, clientY, part = this._dialPart) {
      if (this.disabled || !Number.isFinite(clientX) || !Number.isFinite(clientY)) return false;
      const rect = this.dial.getBoundingClientRect();
      const size = rect.width || 232;
      const center = size / 2;
      const dx = clientX - rect.left - center;
      const dy = clientY - rect.top - center;
      const radius = Math.hypot(dx, dy);
      const angle = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360;
      if (part === "hour") {
        const index = Math.round(angle / 30) % 12;
        if (this.is12Hour) {
          const selected = index === 0 ? 12 : index;
          this._time.hour = selected % 12 + (this._time.hour >= 12 ? 12 : 0);
        } else {
          const inner = radius < size * 0.32;
          this._time.hour = inner ? index === 0 ? 0 : index + 12 : index === 0 ? 12 : index;
        }
      } else {
        const step = normalizeTimeStep(this.getAttribute("step"));
        const rawMinute = Math.round(angle / 6) % 60;
        const snapped = Math.round(rawMinute / step) * step;
        this._time.minute = snapped >= 60 ? 0 : snapped;
      }
      this._invalidValue = false;
      this._typedDraft = null;
      this.sync();
      return true;
    }
    beginDialPointer(event) {
      if (this.disabled || event.button !== void 0 && event.button !== 0 || this._dialDragCleanup) return;
      event.preventDefault();
      const part = this._dialPart;
      this._dialDragPart = part;
      this._dialStartTime = { hour: this._time.hour, minute: this._time.minute };
      this._dialStartInvalid = this._invalidValue;
      this._dialStartDraft = this._typedDraft;
      this._dialPointerId = Number.isFinite(event.pointerId) ? event.pointerId : null;
      this._skipDialClick = true;
      this.pickDialAt(event.clientX, event.clientY, part);
      const doc = this.ownerDocument;
      const matchesPointer = (moveEvent) => this._dialPointerId === null || moveEvent.pointerId === this._dialPointerId;
      const move = (moveEvent) => {
        if (!matchesPointer(moveEvent)) return;
        moveEvent.preventDefault();
        this.pickDialAt(moveEvent.clientX, moveEvent.clientY, part);
      };
      const finish = (upEvent) => {
        if (!matchesPointer(upEvent)) return;
        this.pickDialAt(upEvent.clientX, upEvent.clientY, part);
        cleanup();
        this.finishDialSelection(part);
        setTimeout(() => {
          this._skipDialClick = false;
        }, 0);
      };
      const cancel = (cancelEvent) => {
        if (!matchesPointer(cancelEvent)) return;
        const startTime = this._dialStartTime;
        const startInvalid = this._dialStartInvalid;
        const startDraft = this._dialStartDraft;
        cleanup();
        this._time = startTime || this._time;
        this._invalidValue = !!startInvalid;
        this._typedDraft = startDraft ?? null;
        this.sync();
        this._skipDialClick = false;
      };
      const cleanup = () => {
        doc.removeEventListener("pointermove", move);
        doc.removeEventListener("pointerup", finish);
        doc.removeEventListener("pointercancel", cancel);
        this._dialDragCleanup = null;
        this._dialPointerId = null;
        this._dialDragPart = null;
        this._dialStartTime = null;
        this._dialStartInvalid = null;
        this._dialStartDraft = null;
        this._dialDragCancel = null;
      };
      this._dialDragCancel = cancel;
      this._dialDragCleanup = cleanup;
      doc.addEventListener("pointermove", move);
      doc.addEventListener("pointerup", finish);
      doc.addEventListener("pointercancel", cancel);
    }
    onDialClick(event) {
      if (this._skipDialClick) {
        this._skipDialClick = false;
        return;
      }
      if (this.pickDialAt(event.clientX, event.clientY, this._dialPart)) {
        this.finishDialSelection(this._dialPart);
      }
    }
    finishDialSelection(part) {
      if (part === "hour") {
        this._dialPart = "minute";
        this.sync();
        this.focusDial();
      } else {
        this.commit("minute");
      }
    }
    onDialKey(event) {
      if (this.disabled) return;
      const part = this._dialPart;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        this.finishDialSelection(part);
        return;
      }
      const step = part === "hour" ? 1 : normalizeTimeStep(this.getAttribute("step"));
      let next;
      if (event.key === "ArrowRight" || event.key === "ArrowUp") next = step;
      else if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = -step;
      else if (event.key === "PageUp") next = step * 5;
      else if (event.key === "PageDown") next = -step * 5;
      else if (event.key === "Home") {
        if (part === "hour") this._time.hour = 0;
        else this._time.minute = 0;
        this._invalidValue = false;
        this.sync();
        this.focusDial();
        event.preventDefault();
        return;
      } else if (event.key === "End") {
        if (part === "hour") this._time.hour = 23;
        else this._time.minute = 60 - normalizeTimeStep(this.getAttribute("step"));
        this._invalidValue = false;
        this.sync();
        this.focusDial();
        event.preventDefault();
        return;
      } else return;
      event.preventDefault();
      if (part === "hour") this._time.hour = (this._time.hour + next + 24) % 24;
      else this._time.minute = ((this._time.minute + next) % 60 + 60) % 60;
      this._invalidValue = false;
      this.sync();
      this.focusDial();
    }
    parseTypedTime(raw) {
      return parseTypedTime(raw);
    }
    handleTypedInput() {
      this._typedDraft = this.input.value;
      const parsed = this.parseTypedTime(this._typedDraft);
      this.input.setAttribute("aria-invalid", String(!parsed));
      if (!parsed) {
        this._invalidValue = true;
        this.hiddenValue.value = "";
        this.hiddenValue.name = "";
        return;
      }
      this._invalidValue = false;
      this._hasValue = true;
      this._time = parsed;
      this.hiddenValue.name = this.disabled ? "" : this.getAttribute("name") || "";
      this.hiddenValue.value = this.value;
      this.renderDial();
      emit(this, "ui-input", { value: this.value });
    }
    get required() {
      return this.hasAttribute("required");
    }
    set required(value) {
      this.toggleAttribute("required", !!value);
    }
    checkValidity() {
      return this.disabled || this.validityProxy?.matches(":disabled") || !this._invalidValue && (!this.required || this._hasValue);
    }
    reportValidity() {
      if (this.checkValidity()) return true;
      this.input?.setAttribute("aria-invalid", "true");
      this.input?.focus();
      emit(this, "ui-invalid", { value: this.input?.value || "", reason: "bad-input" });
      return false;
    }
    commitTypedInput() {
      const raw = this.input.value;
      const parsed = this.parseTypedTime(raw);
      if (!parsed) {
        this._typedDraft = raw;
        this._invalidValue = true;
        this.input.setAttribute("aria-invalid", "true");
        this.hiddenValue.value = "";
        this.hiddenValue.name = "";
        this.sync();
        emit(this, "ui-invalid", { value: raw, reason: "bad-input" });
        return false;
      }
      this._typedDraft = null;
      this._invalidValue = false;
      this._hasValue = true;
      this._time = parsed;
      this.setAttribute("value", this.value);
      this.sync();
      emit(this, "ui-input", { value: this.value });
      emit(this, "ui-change", { value: this.value });
      return true;
    }
    commit() {
      this._typedDraft = null;
      this._invalidValue = false;
      this._hasValue = true;
      this.setAttribute("value", this.value);
      this.sync();
      this.focusDial();
      emit(this, "ui-input", { value: this.value });
      emit(this, "ui-change", { value: this.value });
    }
  };
  define("ui-time-picker", UITimePicker);

  // src/js/components/drawer.js
  var drawers = /* @__PURE__ */ new Set();
  var previousOverflow = "";
  var UIDrawer = class extends HTMLElement {
    static observedAttributes = ["open", "heading", "placement", "size", "persistent"];
    connectedCallback() {
      if (this.panel) {
        this.sync();
        if (bool(this, "open")) this.show();
        else this.hidden = true;
        return;
      }
      const children = [...this.childNodes];
      const headerSlot = children.filter((node) => node.nodeType === 1 && node.getAttribute("slot") === "header");
      const footerSlot = children.filter((node) => node.nodeType === 1 && node.getAttribute("slot") === "footer");
      const bodyNodes = children.filter((node) => !headerSlot.includes(node) && !footerSlot.includes(node));
      this.backdrop = h("div", { class: "ui-drawer-backdrop", "aria-hidden": "true" });
      this.panel = h("section", { class: "ui-drawer-panel", role: "dialog", "aria-modal": "true", tabindex: "-1", "aria-labelledby": uid("ui-drawer-title") });
      this.header = h("header", { class: "ui-drawer-header" });
      this.heading = h("h2", { class: "ui-drawer-title", id: this.panel.getAttribute("aria-labelledby"), text: this.getAttribute("heading") || "" });
      this.closeButton = h("ui-button", { variant: "subtle", icon: "x", label: "Close drawer", size: "sm" });
      this.closeButton.addEventListener("click", () => this.close("dismiss"));
      this.header.append(...headerSlot, this.heading, this.closeButton);
      this.body = h("div", { class: "ui-drawer-body" }, bodyNodes);
      this.footer = h("footer", { class: "ui-drawer-footer" }, footerSlot);
      this.panel.append(this.header, this.body, this.footer);
      this.append(this.backdrop, this.panel);
      this.backdrop.addEventListener("click", () => {
        if (!bool(this, "persistent")) this.close("backdrop");
      });
      this.addEventListener("keydown", (event) => this.onKey(event));
      this.sync();
      if (bool(this, "open")) this.show();
      else this.hidden = true;
    }
    attributeChangedCallback(name) {
      if (!this.panel) return;
      if (name === "open") {
        if (bool(this, "open")) this.show();
        else this.close("attribute");
      } else this.sync();
    }
    sync() {
      this.heading.textContent = this.getAttribute("heading") || this.heading.textContent;
      this.dataset.placement = ["left", "right", "top", "bottom"].includes(this.getAttribute("placement")) ? this.getAttribute("placement") : "right";
      this.dataset.size = this.getAttribute("size") || "md";
      this.closeButton.hidden = bool(this, "persistent");
    }
    get open() {
      return this.dataset.state === "open";
    }
    set open(value) {
      value ? this.show() : this.close();
    }
    show() {
      if (this.open || !this.panel) return;
      clearTimeout(this._closeTimer);
      this._previousFocus = this.ownerDocument.activeElement;
      if (!drawers.size) {
        previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
      }
      drawers.add(this);
      this.hidden = false;
      this.dataset.state = "open";
      this.setAttribute("open", "");
      requestAnimationFrame(() => {
        if (!this.open) return;
        const target = this.panel.querySelector('[autofocus],ui-button:not([disabled]),ui-input:not([disabled]),ui-textarea:not([disabled]),ui-select:not([disabled]),ui-date-picker:not([disabled]),ui-time-picker:not([disabled]),ui-checkbox:not([disabled]),ui-radio:not([disabled]),ui-switch:not([disabled]),ui-range:not([disabled]),ui-accordion-item:not([disabled]),[href],[tabindex]:not([tabindex="-1"])');
        (target || this.panel).focus?.({ preventScroll: true });
      });
      emit(this, "ui-open");
    }
    close(reason = "") {
      if (!this.panel || !this.dataset.state || this.dataset.state === "closing") return;
      this.dataset.state = "closing";
      this.removeAttribute("open");
      drawers.delete(this);
      if (!drawers.size) document.body.style.overflow = previousOverflow;
      clearTimeout(this._closeTimer);
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      this._closeTimer = setTimeout(() => {
        if (this.dataset.state !== "closing") return;
        delete this.dataset.state;
        this.hidden = true;
        this._previousFocus?.isConnected && this._previousFocus.focus?.({ preventScroll: true });
        emit(this, "ui-close", { reason });
      }, reduced ? 0 : 240);
    }
    toggle() {
      this.open ? this.close() : this.show();
    }
    onKey(event) {
      if (event.key === "Escape" && !bool(this, "persistent")) {
        event.preventDefault();
        this.close("escape");
        return;
      }
      if (event.key !== "Tab" || !this.open) return;
      const focusable = [...this.panel.querySelectorAll('ui-button:not([disabled]),ui-input:not([disabled]),ui-textarea:not([disabled]),ui-select:not([disabled]),ui-date-picker:not([disabled]),ui-time-picker:not([disabled]),ui-checkbox:not([disabled]),ui-radio:not([disabled]),ui-switch:not([disabled]),ui-range:not([disabled]),ui-accordion-item:not([disabled]),[href],[tabindex]:not([tabindex="-1"])')].filter((node) => !node.hidden && node.getAttribute("aria-hidden") !== "true");
      if (!focusable.length) {
        event.preventDefault();
        this.panel.focus();
        return;
      }
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !this.panel.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !this.panel.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    }
    disconnectedCallback() {
      clearTimeout(this._closeTimer);
      if (drawers.delete(this) && !drawers.size) document.body.style.overflow = previousOverflow;
      delete this.dataset.state;
      this.hidden = true;
      this._previousFocus = null;
    }
  };
  define("ui-drawer", UIDrawer);

  // src/js/components/accordion.js
  var UIAccordionItem = class extends HTMLElement {
    static observedAttributes = ["open", "heading", "disabled", "value"];
    connectedCallback() {
      if (this.trigger) return;
      const content = [...this.childNodes];
      this.trigger = h("button", { class: "ui-accordion-trigger", type: "button", "aria-expanded": "false", "aria-controls": uid("ui-accordion-panel") });
      this.heading = h("span", { class: "ui-accordion-heading", text: this.getAttribute("heading") || "" });
      this.chevron = icon("chevron-down");
      this.trigger.append(this.heading, this.chevron);
      this.panel = h("div", { class: "ui-accordion-panel", id: this.trigger.getAttribute("aria-controls"), role: "region", "aria-label": this.getAttribute("heading") || "Accordion content" });
      this.inner = h("div", { class: "ui-accordion-inner" }, content);
      this.panel.append(this.inner);
      this.replaceChildren(this.trigger, this.panel);
      this.trigger.addEventListener("click", () => this.toggle());
      this.trigger.addEventListener("keydown", (event) => this.onKey(event));
      this.sync();
      queueMicrotask(() => this.closest("ui-accordion")?.sync());
    }
    attributeChangedCallback() {
      if (this.trigger) this.sync();
      queueMicrotask(() => this.closest("ui-accordion")?.sync());
    }
    get open() {
      return bool(this, "open");
    }
    set open(value) {
      this.toggleAttribute("open", !!value);
    }
    get disabled() {
      return bool(this, "disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    get value() {
      return this.getAttribute("value") || this.getAttribute("heading") || "";
    }
    sync() {
      const heading = this.getAttribute("heading");
      if (heading != null) this.heading.textContent = heading;
      this.trigger.disabled = this.disabled;
      this.trigger.setAttribute("aria-expanded", String(this.open));
      this.trigger.setAttribute("aria-disabled", String(this.disabled));
      this.panel.setAttribute("aria-hidden", String(!this.open));
      this.inner.inert = !this.open;
      this.dataset.state = this.open ? "open" : "closed";
      this.panel.dataset.state = this.open ? "open" : "closed";
    }
    toggle() {
      if (this.disabled) return;
      if (!this.open) this.closest("ui-accordion")?._beforeOpen(this);
      this.open = !this.open;
      this.sync();
      emit(this, "ui-change", { value: this.value, open: this.open, item: this });
      this.closest("ui-accordion")?._itemChanged(this);
    }
    onKey(event) {
      const root = this.closest("ui-accordion");
      const items = root ? root.items.filter((item) => !item.disabled) : [this];
      const at = items.indexOf(this);
      let target = null;
      if (event.key === "ArrowDown") target = items[(at + 1) % items.length];
      else if (event.key === "ArrowUp") target = items[(at - 1 + items.length) % items.length];
      else if (event.key === "Home") target = items[0];
      else if (event.key === "End") target = items.at(-1);
      if (target) {
        event.preventDefault();
        target.trigger.focus();
      }
    }
    focus(options) {
      this.trigger?.focus(options);
    }
    show() {
      if (!this.open && !this.disabled) this.toggle();
    }
    hide() {
      if (this.open) this.toggle();
    }
  };
  define("ui-accordion-item", UIAccordionItem);
  var UIAccordion = class extends HTMLElement {
    static observedAttributes = ["multiple", "value"];
    connectedCallback() {
      if (!this._observer) {
        this._observer = new MutationObserver(() => this.sync());
        this._observer.observe(this, { childList: true });
      }
      this.sync();
    }
    disconnectedCallback() {
      this._observer?.disconnect();
    }
    attributeChangedCallback() {
      if (this.isConnected) this.sync();
    }
    get items() {
      return [...this.children].filter((child) => child.localName === "ui-accordion-item");
    }
    get multiple() {
      return bool(this, "multiple");
    }
    _beforeOpen(item) {
      if (!this.multiple) this.items.forEach((other) => {
        if (other !== item && other.open) {
          other.open = false;
          other.sync();
        }
      });
    }
    _itemChanged(item) {
      if (!this.multiple) {
        if (item.open) this.setAttribute("value", item.value);
        else if (this.getAttribute("value") === item.value) this.removeAttribute("value");
      }
      emit(this, "ui-change", { value: this.multiple ? this.items.filter((entry) => entry.open).map((entry) => entry.value) : item.open ? item.value : "", item, open: item.open });
    }
    sync() {
      const items = this.items;
      if (this.multiple) return;
      const wanted = this.getAttribute("value");
      let kept = false;
      items.forEach((item) => {
        if (wanted != null && item.value === wanted) {
          item.open = true;
          kept = true;
        } else if (item.open && kept) item.open = false;
        else if (item.open && wanted != null && item.value !== wanted) item.open = false;
        if (item.trigger) item.sync();
      });
      if (wanted == null) {
        const first = items.find((item) => item.open);
        if (first) {
          first.open = true;
          items.filter((item) => item !== first).forEach((item) => {
            item.open = false;
            if (item.trigger) item.sync();
          });
        }
      }
    }
  };
  define("ui-accordion", UIAccordion);

  // src/js/components/menu-item.js
  var UIMenuItem = class extends HTMLElement {
    static observedAttributes = ["value", "label", "icon", "shortcut", "disabled", "destructive"];
    connectedCallback() {
      if (this.labelNode) return;
      const label = this.getAttribute("label") || this.textContent.trim();
      this.classList.add("ui-menu-item");
      this.setAttribute("role", "menuitem");
      this.tabIndex = -1;
      this.labelNode = h("span", { class: "ui-menu-item-label", text: label });
      this.replaceChildren(
        this.hasAttribute("icon") ? icon(this.getAttribute("icon")) : null,
        this.labelNode,
        this.hasAttribute("shortcut") ? h("span", { class: "ui-menu-shortcut", text: this.getAttribute("shortcut") }) : null
      );
      this.addEventListener("keydown", (event) => {
        if (this.hasAttribute("disabled")) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          this.click();
        }
      });
      this.sync();
    }
    attributeChangedCallback() {
      if (this.labelNode) this.sync();
    }
    sync() {
      const disabled = this.hasAttribute("disabled");
      this.setAttribute("aria-disabled", String(disabled));
      this.tabIndex = -1;
      this.classList.toggle("ui-menu-item--danger", this.hasAttribute("destructive"));
      if (this.labelNode && this.hasAttribute("label")) this.labelNode.textContent = this.getAttribute("label");
    }
    get value() {
      return this.getAttribute("value") ?? this.getAttribute("label") ?? this.textContent.trim();
    }
    get disabled() {
      return this.hasAttribute("disabled");
    }
  };
  define("ui-menu-item", UIMenuItem);

  // src/js/components/advanced-inputs.js
  var valueAttr = (el, key, fallback = "") => el.getAttribute(key) ?? fallback;
  var hiddenField = (name, value = "") => h("input", { type: "hidden", id: uid("ui-advanced-value"), name: name || "", value: value == null ? "" : String(value) });
  var clamp = (n, min, max) => Math.min(max, Math.max(min, Number.isFinite(n) ? n : min));
  var dispatchValue = (el, value, input = true) => {
    if (input) emit(el, "ui-input", { value, color: el.color });
    emit(el, "ui-change", { value, color: el.color });
  };
  function normalizeColor(input) {
    const raw = String(input || "").trim().toLowerCase();
    let hex = raw;
    if (/^rgba?\(/.test(raw)) {
      const match = raw.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/);
      if (!match) return null;
      const rgb = match.slice(1, 4).map((v) => Math.round(clamp(Number(v), 0, 255)));
      let alpha = 255;
      if (match[4] != null) {
        const a = match[4].endsWith("%") ? Number(match[4].slice(0, -1)) / 100 : Number(match[4]);
        alpha = Math.round(clamp(a, 0, 1) * 255);
      }
      hex = "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("") + (alpha < 255 ? alpha.toString(16).padStart(2, "0") : "");
    }
    if (!hex.startsWith("#")) return null;
    hex = hex.slice(1);
    if (/^[0-9a-f]{3,4}$/.test(hex)) hex = [...hex].map((c) => c + c).join("");
    if (!/^(?:[0-9a-f]{6}|[0-9a-f]{8})$/.test(hex)) return null;
    return "#" + hex;
  }
  function hexToRgba(hex) {
    const value = normalizeColor(hex) || "#000000";
    const raw = value.slice(1);
    return {
      r: parseInt(raw.slice(0, 2), 16),
      g: parseInt(raw.slice(2, 4), 16),
      b: parseInt(raw.slice(4, 6), 16),
      a: raw.length === 8 ? parseInt(raw.slice(6, 8), 16) / 255 : 1
    };
  }
  function rgbaToHex({ r, g, b, a = 1 }, includeAlpha = true) {
    const rgb = [r, g, b].map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, "0")).join("");
    const alpha = Math.round(clamp(a, 0, 1) * 255).toString(16).padStart(2, "0");
    return "#" + rgb + (includeAlpha && alpha !== "ff" ? alpha : "");
  }
  function rgbToHsv({ r, g, b }) {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), delta = max - min;
    let hue = 0;
    if (delta) {
      if (max === r) hue = 60 * ((g - b) / delta % 6);
      else if (max === g) hue = 60 * ((b - r) / delta + 2);
      else hue = 60 * ((r - g) / delta + 4);
    }
    return { h: (hue + 360) % 360, s: max === 0 ? 0 : delta / max, v: max };
  }
  function hsvToRgb(hue, saturation, value) {
    const h2 = (hue % 360 + 360) % 360 / 60;
    const s = clamp(saturation, 0, 1), v = clamp(value, 0, 1);
    const c = v * s, x = c * (1 - Math.abs(h2 % 2 - 1)), m = v - c;
    const rgb = h2 < 1 ? [c, x, 0] : h2 < 2 ? [x, c, 0] : h2 < 3 ? [0, c, x] : h2 < 4 ? [0, x, c] : h2 < 5 ? [x, 0, c] : [c, 0, x];
    return { r: (rgb[0] + m) * 255, g: (rgb[1] + m) * 255, b: (rgb[2] + m) * 255 };
  }
  var UIColorPicker = class extends HTMLElement {
    static observedAttributes = ["value", "name", "disabled", "alpha", "label", "presets", "placement"];
    connectedCallback() {
      if (this.popoverElement) {
        this.attachFormReset();
        this.sync();
        return;
      }
      this._value = normalizeColor(valueAttr(this, "value", "#8b8b8b")) || "#8b8b8b";
      this._defaultValue = this._value;
      this._hue = 0;
      this.formValue = hiddenField(valueAttr(this, "name"), this._value);
      this.trigger = h("button", { type: "button", class: "ui-color-trigger", "aria-label": valueAttr(this, "label", "Choose color"), "aria-haspopup": "dialog" });
      this.swatch = h("span", { class: "ui-color-swatch", "aria-hidden": "true" });
      this.valueText = h("span", { class: "ui-color-value" });
      this.trigger.append(this.swatch, this.valueText);
      this.panel = h("div", { class: "ui-color-panel" });
      this.wheel = h("div", { class: "ui-color-wheel", role: "group", "aria-label": "Color wheel" });
      this.hueWheel = h("div", {
        class: "ui-color-hue-wheel",
        role: "slider",
        tabindex: "0",
        "aria-label": "Hue",
        "aria-valuemin": "0",
        "aria-valuemax": "359",
        "aria-valuenow": "0"
      });
      this.hueThumb = h("span", { class: "ui-color-hue-thumb", "aria-hidden": "true" });
      this.hueWheel.append(this.hueThumb);
      this.saturation = h("div", {
        class: "ui-color-saturation",
        role: "slider",
        tabindex: "0",
        "aria-label": "Color saturation and brightness",
        "aria-valuemin": "0",
        "aria-valuemax": "100"
      });
      this.saturationThumb = h("span", { class: "ui-color-saturation-thumb", "aria-hidden": "true" });
      this.saturation.append(this.saturationThumb);
      this.wheel.append(this.hueWheel, this.saturation);
      this.alphaInput = h("input", { id: uid("ui-color-alpha"), type: "range", class: "ui-color-alpha", min: "0", max: "100", step: "1", value: "100", "aria-label": "Opacity" });
      this.hexInput = h("input", { id: uid("ui-color-hex"), type: "text", class: "ui-color-hex", spellcheck: "false", "aria-label": "Hex color", maxlength: "9" });
      this.alphaRow = h("label", { class: "ui-color-alpha-row" }, h("span", { text: "Opacity" }), this.alphaInput);
      this.presetRow = h("div", { class: "ui-color-presets", role: "group", "aria-label": "Color presets" });
      this.renderPresets();
      this.panel.append(
        this.wheel,
        this.alphaRow,
        h("label", { class: "ui-color-hex-row" }, h("span", { text: "Hex" }), this.hexInput),
        this.presetRow
      );
      this.popoverElement = h("ui-popover", { placement: valueAttr(this, "placement", "bottom-start") }, this.trigger, this.panel);
      this.replaceChildren(this.popoverElement, this.formValue);
      this.hueWheel.addEventListener("pointerdown", (event) => this.pickHue(event));
      this.hueWheel.addEventListener("keydown", (event) => this.hueKey(event));
      this.saturation.addEventListener("pointerdown", (event) => this.pickSaturation(event));
      this.saturation.addEventListener("keydown", (event) => this.saturationKey(event));
      this.alphaInput.addEventListener("input", () => this.updateAlpha());
      this.hexInput.addEventListener("change", () => {
        if (!this.setColor(this.hexInput.value)) {
          this.hexInput.value = this._value;
          this.classList.add("is-invalid");
        } else this.classList.remove("is-invalid");
      });
      this.sync();
      this.attachFormReset();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
    }
    formResetCallback() {
      this._value = this._defaultValue;
      this.setAttribute("value", this._defaultValue);
      this.sync();
      emit(this, "ui-reset", { value: this.value });
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
      this._dragCleanup?.();
    }
    attributeChangedCallback(name) {
      if (!this.popoverElement) return;
      if (name === "value") this._value = normalizeColor(this.getAttribute("value")) || this._value;
      else if (name === "presets") this.renderPresets();
      else if (name === "placement" && this.popoverElement) this.popoverElement.setAttribute("placement", valueAttr(this, "placement", "bottom-start"));
      else if (name === "label" && this.trigger) this.trigger.setAttribute("aria-label", valueAttr(this, "label", "Choose color"));
      this.sync();
    }
    get presets() {
      if (Array.isArray(this._presets)) return [...this._presets];
      const raw = valueAttr(this, "presets");
      return raw ? raw.split(/[\s,]+/).map(normalizeColor).filter(Boolean) : ["#0a0a0a", "#737373", "#d4d4d4", "#f5f5f5", "#b58bbf", "#8aa1bd", "#a4b89c", "#d7b477"];
    }
    set presets(value) {
      this._presets = Array.from(value || []).map(normalizeColor).filter(Boolean);
      this.renderPresets();
      this.sync();
    }
    renderPresets() {
      if (!this.presetRow) return;
      this.presetRow.replaceChildren(...this.presets.map((color) => {
        const swatch = h("button", {
          type: "button",
          class: "ui-color-preset",
          title: color,
          "data-color": color,
          "aria-label": "Choose " + color,
          "aria-pressed": String(color === this.value)
        });
        swatch.style.backgroundColor = color;
        swatch.addEventListener("click", () => this.setColor(color));
        return swatch;
      }));
    }
    get value() {
      return this._value || normalizeColor(valueAttr(this, "value", "#8b8b8b"));
    }
    set value(value) {
      this.setColor(value, false);
    }
    get color() {
      const c = hexToRgba(this.value);
      return c.a < 1 ? "rgba(" + c.r + ", " + c.g + ", " + c.b + ", " + Number(c.a.toFixed(3)) + ")" : this.value;
    }
    get disabled() {
      return bool(this, "disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    show() {
      if (!this.disabled) this.popoverElement?.show();
    }
    hide() {
      this.popoverElement?.hide();
    }
    focus(options) {
      this.trigger?.focus(options);
    }
    setColor(value, notify = true) {
      const normalized = normalizeColor(value);
      if (!normalized) {
        emit(this, "ui-error", { value, reason: "invalid-color" });
        return false;
      }
      this._value = normalized;
      this.setAttribute("value", normalized);
      this.sync();
      if (notify) dispatchValue(this, this.value);
      return true;
    }
    updateFromHsv() {
      const rgb = hsvToRgb(this._hue ?? 0, this._satX ?? 1, 1 - (this._satY ?? 0));
      this.setColor(rgbaToHex({ ...rgb, a: hexToRgba(this.value).a }), true);
    }
    updateAlpha() {
      const c = hexToRgba(this.value);
      this.setColor(rgbaToHex({ ...c, a: Number(this.alphaInput.value) / 100 }), true);
    }
    trackPointer(event, update) {
      this._dragCleanup?.();
      const doc = this.ownerDocument;
      const pointerId = Number.isFinite(event.pointerId) ? event.pointerId : null;
      const matchesPointer = (next) => pointerId == null || !Number.isFinite(next.pointerId) || next.pointerId === pointerId;
      const move = (next) => {
        if (matchesPointer(next)) update(next);
      };
      const end = (next) => {
        if (matchesPointer(next)) cleanup();
      };
      const cleanup = () => {
        doc.removeEventListener("pointermove", move);
        doc.removeEventListener("pointerup", end);
        doc.removeEventListener("pointercancel", end);
        if (this._dragCleanup === cleanup) this._dragCleanup = null;
      };
      this._dragCleanup = cleanup;
      doc.addEventListener("pointermove", move);
      doc.addEventListener("pointerup", end);
      doc.addEventListener("pointercancel", end);
      event.preventDefault?.();
      update(event);
    }
    pickHue(event) {
      if (this.disabled) return;
      const update = (next) => {
        const rect = this.hueWheel.getBoundingClientRect();
        if (rect.width < 1 || rect.height < 1) return;
        const dx = next.clientX - (rect.left + rect.width / 2);
        const dy = next.clientY - (rect.top + rect.height / 2);
        if (Math.hypot(dx, dy) < Math.min(rect.width, rect.height) * 0.34) return;
        this._hue = (Math.atan2(dy, dx) * 180 / Math.PI + 90 + 360) % 360;
        this.updateFromHsv();
      };
      this.trackPointer(event, update);
    }
    pickSaturation(event) {
      if (this.disabled) return;
      const update = (next) => {
        const rect = this.saturation.getBoundingClientRect();
        if (rect.width < 1 || rect.height < 1) return;
        this._satX = clamp((next.clientX - rect.left) / rect.width, 0, 1);
        this._satY = clamp((next.clientY - rect.top) / rect.height, 0, 1);
        this.updateFromHsv();
      };
      this.trackPointer(event, update);
    }
    hueKey(event) {
      if (this.disabled) return;
      const step = event.shiftKey ? 15 : 1;
      let hue = this._hue ?? 0;
      if (event.key === "ArrowRight" || event.key === "ArrowUp") hue += step;
      else if (event.key === "ArrowLeft" || event.key === "ArrowDown") hue -= step;
      else if (event.key === "PageUp") hue += 15;
      else if (event.key === "PageDown") hue -= 15;
      else if (event.key === "Home") hue = 0;
      else if (event.key === "End") hue = 359;
      else return;
      event.preventDefault();
      this._hue = (hue % 360 + 360) % 360;
      this.updateFromHsv();
    }
    saturationKey(event) {
      if (this.disabled) return;
      const step = event.shiftKey ? 0.1 : 0.02;
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
      event.preventDefault();
      this._satX = clamp((this._satX ?? 1) + (event.key === "ArrowRight" ? step : event.key === "ArrowLeft" ? -step : 0), 0, 1);
      this._satY = clamp((this._satY ?? 0) + (event.key === "ArrowDown" ? step : event.key === "ArrowUp" ? -step : 0), 0, 1);
      this.updateFromHsv();
    }
    sync() {
      if (!this.swatch) return;
      const c = hexToRgba(this.value);
      const hsv = rgbToHsv(c);
      if (hsv.s > 1e-4) this._hue = hsv.h;
      this._satX = hsv.s;
      this._satY = 1 - hsv.v;
      const hue = Math.round(this._hue ?? 0) % 360;
      const angle = (this._hue ?? 0) * Math.PI / 180;
      this.trigger.disabled = this.disabled;
      this.trigger.setAttribute("aria-disabled", String(this.disabled));
      this.wheel.setAttribute("aria-disabled", String(this.disabled));
      this.hueWheel.setAttribute("aria-disabled", String(this.disabled));
      this.saturation.setAttribute("aria-disabled", String(this.disabled));
      this.hueWheel.tabIndex = this.disabled ? -1 : 0;
      this.saturation.tabIndex = this.disabled ? -1 : 0;
      this.hueWheel.setAttribute("aria-valuenow", String(hue));
      this.hueWheel.setAttribute("aria-valuetext", hue + " degrees");
      this.saturation.setAttribute("aria-valuenow", String(Math.round(this._satX * 100)));
      this.saturation.setAttribute("aria-valuetext", "Saturation " + Math.round(this._satX * 100) + "%, brightness " + Math.round((1 - this._satY) * 100) + "%");
      this.hueThumb.style.left = 50 + 46 * Math.sin(angle) + "%";
      this.hueThumb.style.top = 50 - 46 * Math.cos(angle) + "%";
      this.swatch.style.setProperty("--ui-color-preview", this.color);
      this.valueText.textContent = this.value;
      this.hexInput.value = this.value;
      this.formValue.name = this.disabled ? "" : valueAttr(this, "name");
      this.formValue.value = this.value;
      this.alphaRow.hidden = !this.hasAttribute("alpha");
      this.alphaInput.value = String(Math.round(c.a * 100));
      this.saturation.style.setProperty("--ui-color-hue", "hsl(" + hue + " 100% 50%)");
      this.saturationThumb.style.left = this._satX * 100 + "%";
      this.saturationThumb.style.top = this._satY * 100 + "%";
      this.presetRow?.querySelectorAll(".ui-color-preset").forEach((swatch) => {
        swatch.setAttribute("aria-pressed", String(swatch.dataset.color === this.value));
      });
    }
  };
  define("ui-color-picker", UIColorPicker);
  var UIFileUpload = class extends HTMLElement {
    static observedAttributes = ["name", "accept", "multiple", "disabled", "required", "max-files", "max-size", "label", "capture", "hint"];
    connectedCallback() {
      if (this.input) {
        this.attachFormReset();
        this.sync();
        return;
      }
      this._files = [];
      this.formValue = hiddenField(valueAttr(this, "name"));
      this.input = h("input", { id: uid("ui-file-native"), type: "file", class: "ui-file-native", name: valueAttr(this, "name"), accept: valueAttr(this, "accept"), capture: valueAttr(this, "capture") || null, multiple: bool(this, "multiple"), disabled: bool(this, "disabled"), "aria-label": valueAttr(this, "label", "Choose files") });
      this.trigger = h("ui-button", { variant: "secondary", icon: "upload" }, valueAttr(this, "label", "Choose files"));
      this.dropZone = h("div", { class: "ui-file-dropzone", role: "group", tabindex: "0", "aria-label": "File drop area" });
      this.hintNode = h("span", { class: "ui-file-hint", text: valueAttr(this, "hint") });
      this.hintNode.hidden = !valueAttr(this, "hint");
      this.dropZone.append(h("ui-icon", { name: "upload", size: "20" }), h("span", { class: "ui-file-drop-copy", text: "Drop files here or choose from your device" }), this.trigger, this.hintNode);
      this.fileList = h("ul", { class: "ui-file-list", "aria-live": "polite" });
      this.error = h("p", { class: "ui-file-error", role: "alert", hidden: true });
      this.trigger.addEventListener("click", () => this.openPicker());
      this.input.addEventListener("change", () => {
        this.addFiles(Array.from(this.input.files || []));
        this.syncNativeFiles();
      });
      this.dropZone.addEventListener("dragover", (e) => {
        e.preventDefault();
        this.dropZone.classList.add("is-dragging");
      });
      this.dropZone.addEventListener("dragleave", (e) => {
        if (!this.dropZone.contains(e.relatedTarget)) this.dropZone.classList.remove("is-dragging");
      });
      this.dropZone.addEventListener("drop", (e) => {
        e.preventDefault();
        this.dropZone.classList.remove("is-dragging");
        this.addFiles(Array.from(e.dataTransfer?.files || []));
      });
      this.dropZone.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.openPicker();
        }
      });
      this.replaceChildren(this.dropZone, this.fileList, this.error, this.input, this.formValue);
      this.attachFormReset();
      this.sync();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
    }
    formResetCallback() {
      this._files = [];
      if (this.input) this.input.value = "";
      this.showErrors([]);
      this.sync();
      emit(this, "ui-reset", { files: [] });
    }
    attributeChangedCallback() {
      if (this.input) this.sync();
    }
    get files() {
      return this._files ? [...this._files] : [];
    }
    get disabled() {
      return bool(this, "disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    get required() {
      return bool(this, "required");
    }
    set required(value) {
      this.toggleAttribute("required", !!value);
    }
    checkValidity() {
      return this.input?.checkValidity() ?? true;
    }
    reportValidity() {
      return this.input?.reportValidity() ?? this.checkValidity();
    }
    openPicker() {
      if (!this.disabled) this.input?.click();
    }
    accepts(file) {
      const accept = valueAttr(this, "accept").split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
      if (!accept.length) return true;
      const name = String(file.name || "").toLowerCase(), type = String(file.type || "").toLowerCase();
      return accept.some((rule) => rule.startsWith(".") ? name.endsWith(rule) : rule.endsWith("/*") ? type.startsWith(rule.slice(0, -1)) : type === rule || !type && name.endsWith("." + rule.split("/").at(-1)));
    }
    addFiles(files) {
      if (this.disabled) return [];
      const incoming = Array.from(files || []);
      const multiple = bool(this, "multiple");
      const maxFiles = Math.max(1, Number(valueAttr(this, "max-files", multiple ? "Infinity" : "1")) || (multiple ? Infinity : 1));
      const maxSize = Number(valueAttr(this, "max-size", "0")) || 0;
      const errors = [], valid = [];
      incoming.forEach((file) => {
        if (!this.accepts(file)) errors.push(file.name + ": unsupported file type");
        else if (maxSize > 0 && Number(file.size || 0) > maxSize) errors.push(file.name + ": file exceeds the size limit");
        else valid.push(file);
      });
      let added = [];
      if (multiple) {
        const room = Math.max(0, maxFiles - this._files.length);
        if (valid.length > room) errors.push("Only " + maxFiles + " files can be selected");
        added = valid.slice(0, room);
        this._files = [...this._files, ...added];
      } else if (valid.length) {
        if (valid.length > 1) errors.push("Only one file can be selected");
        added = [valid[0]];
        this._files = added.slice();
      }
      this.showErrors(errors);
      this.sync();
      if (added.length) {
        const detail = { files: this.files, added };
        emit(this, "ui-input", detail);
        emit(this, "ui-change", detail);
        emit(this, "ui-files", detail);
      }
      return added;
    }
    syncNativeFiles() {
      if (!this.input) return;
      const current = Array.from(this.input.files || []);
      const same = current.length === this._files.length && current.every((file, index) => file === this._files[index]);
      if (same) return;
      try {
        if (typeof DataTransfer !== "undefined") {
          const transfer = new DataTransfer();
          this._files.forEach((file) => transfer.items.add(file));
          this.input.files = transfer.files;
        } else if (current.length) this.input.value = "";
      } catch {
        if (current.length) this.input.value = "";
      }
    }
    showErrors(errors) {
      this.error.textContent = errors.join(". ");
      this.error.hidden = !errors.length;
      if (errors.length) emit(this, "ui-error", { errors });
    }
    removeFile(index) {
      if (!Number.isInteger(index) || index < 0 || index >= this._files.length) return false;
      this._files.splice(index, 1);
      this.sync();
      const detail = { files: this.files, removed: index };
      emit(this, "ui-input", detail);
      emit(this, "ui-change", detail);
      emit(this, "ui-files", detail);
      return true;
    }
    sync() {
      if (!this.input) return;
      this.input.accept = valueAttr(this, "accept");
      if (valueAttr(this, "capture")) this.input.setAttribute("capture", valueAttr(this, "capture"));
      else this.input.removeAttribute("capture");
      this.hintNode.textContent = valueAttr(this, "hint");
      this.hintNode.hidden = !valueAttr(this, "hint");
      this.input.multiple = bool(this, "multiple");
      this.input.required = bool(this, "required");
      this.input.disabled = this.disabled;
      this.input.name = this.disabled ? "" : valueAttr(this, "name");
      this.input.required = bool(this, "required");
      this.trigger.disabled = this.disabled;
      this.dropZone.setAttribute("aria-disabled", String(this.disabled));
      this.formValue.name = "";
      this.formValue.value = this.files.map((file) => file.name).join(",");
      this.syncNativeFiles();
      this.fileList.replaceChildren(...this.files.map((file, index) => {
        const row = h("li", { class: "ui-file-item" }, h("span", { class: "ui-file-name", text: file.name }), h("span", { class: "ui-file-size", text: this.formatSize(file.size) }));
        const remove = h("button", { type: "button", class: "ui-file-remove", "aria-label": "Remove " + file.name }, h("ui-icon", { name: "x", size: "14" }));
        remove.disabled = this.disabled;
        remove.addEventListener("click", () => this.removeFile(index));
        row.append(remove);
        return row;
      }));
    }
    formatSize(bytes) {
      const n = Number(bytes || 0);
      if (n < 1024) return n + " B";
      if (n < 1048576) return (n / 1024).toFixed(1) + " KB";
      return (n / 1048576).toFixed(1) + " MB";
    }
  };
  define("ui-file-upload", UIFileUpload);
  var UICombobox = class extends HTMLElement {
    static observedAttributes = ["value", "name", "disabled", "placeholder", "allow-create", "min-chars", "label", "required"];
    connectedCallback() {
      if (this.popoverElement) {
        this.attachFormReset();
        this.sync();
        return;
      }
      this.data = this.data || [];
      this._results = [];
      this._value = valueAttr(this, "value");
      this._defaultValue = this._value;
      this.formValue = hiddenField(valueAttr(this, "name"), this._value);
      this.hiddenValue = this.formValue;
      this.input = h("ui-input", { class: "ui-combobox-input", label: valueAttr(this, "label", "Search options"), placeholder: valueAttr(this, "placeholder", "Search options") });
      this.input.value = this._value;
      this.trigger = h("span", { slot: "trigger", class: "ui-combobox-anchor" }, this.input);
      this.list = h("div", { class: "ui-combobox-list", role: "listbox", "aria-label": valueAttr(this, "label", "Suggestions") });
      this.list.addEventListener("keydown", (event) => this.onListKey(event));
      this.panel = h("div", { class: "ui-combobox-panel" }, this.list);
      this.popoverElement = h("ui-popover", { placement: "bottom-start" }, this.trigger, this.panel);
      matchPopoverWidth(this.popoverElement, this.trigger);
      this.input.addEventListener("ui-input", () => this.search(this.input.value));
      this.input.addEventListener("click", (event) => event.stopPropagation());
      this.input.addEventListener("keydown", (e) => this.onKey(e));
      this.popoverElement.addEventListener("ui-open", () => this.input.setAttribute("aria-expanded", "true"));
      this.popoverElement.addEventListener("ui-close", () => this.input.setAttribute("aria-expanded", "false"));
      this.replaceChildren(this.popoverElement, this.formValue);
      this.sync();
      this.attachFormReset();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
    }
    formResetCallback() {
      this._controller?.abort();
      this._controller = null;
      this._value = this._defaultValue;
      this.setAttribute("value", this._defaultValue);
      if (this.input) this.input.value = this._defaultValue;
      if (this.formValue) this.formValue.value = this._defaultValue;
      this.close();
      this.sync();
      emit(this, "ui-reset", { value: this.value });
    }
    attributeChangedCallback() {
      if (this.input) this.sync();
    }
    get value() {
      return this._value || "";
    }
    set value(value) {
      this._value = String(value ?? "");
      if (this.input) this.input.value = this._value;
      if (this.formValue) this.formValue.value = this._value;
      this.setAttribute("value", this._value);
    }
    get disabled() {
      return bool(this, "disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    get required() {
      return bool(this, "required");
    }
    set required(value) {
      this.toggleAttribute("required", !!value);
    }
    checkValidity() {
      return this.disabled || (this.input?.checkValidity() ?? true);
    }
    reportValidity() {
      return this.disabled ? true : this.input?.reportValidity() ?? this.checkValidity();
    }
    sync() {
      if (!this.input) return;
      this.input.disabled = this.disabled;
      this.input.setAttribute("placeholder", valueAttr(this, "placeholder", "Search options"));
      this.input.setAttribute("aria-expanded", String(this.popoverElement.open));
      if (bool(this, "required")) this.input.setAttribute("required", "");
      else this.input.removeAttribute("required");
      this.formValue.name = this.disabled ? "" : valueAttr(this, "name");
      this.formValue.value = this.value;
    }
    async search(query) {
      const q = String(query || "");
      emit(this, "ui-input", { value: q, query: q });
      if (this._controller) this._controller.abort();
      const controller = new AbortController();
      this._controller = controller;
      const min = Math.max(0, Number(valueAttr(this, "min-chars", "0")) || 0);
      if (q.length < min) {
        this._results = [];
        this.renderResults();
        this.close();
        return;
      }
      try {
        let results;
        if (typeof this.source === "function") results = await this.source(q, controller.signal);
        else results = (this.data || []).filter((item) => (String(item.label ?? item.text ?? item.value) + " " + String(item.description || "")).toLowerCase().includes(q.toLowerCase()));
        if (controller.signal.aborted) return;
        this._results = Array.from(results || []);
        this.renderResults();
        if (this._results.length || bool(this, "allow-create")) this.popoverElement.show();
        else this.close();
      } catch (error) {
        if (!controller.signal.aborted) emit(this, "ui-error", { error });
      }
    }
    renderResults() {
      if (!this.list) return;
      this.list.replaceChildren();
      this._results.forEach((item, index) => {
        const value = String(item.value ?? item.label ?? item.text ?? "");
        const selected = value === this.value;
        const row = h("button", { type: "button", role: "option", class: "ui-combobox-option", "data-index": String(index), "aria-selected": String(selected) });
        const copy = h("span", { class: "ui-combobox-option-copy" }, h("span", { class: "ui-combobox-option-label", text: item.label ?? item.text ?? item.value }));
        if (item.description) copy.append(h("span", { class: "ui-combobox-option-desc", text: item.description }));
        row.append(copy, h("ui-icon", { class: "ui-combobox-option-check", name: "check" }));
        row.disabled = !!item.disabled;
        row.addEventListener("click", () => this.choose(item));
        this.list.append(row);
      });
      if (!this._results.length && bool(this, "allow-create")) {
        const create = h("button", { type: "button", class: "ui-combobox-create" }, h("ui-icon", { name: "plus", size: "14" }), "Create \u201C" + (this.input?.value || "") + "\u201D");
        create.addEventListener("click", () => this.create(this.input.value));
        this.list.append(create);
      }
    }
    onKey(event) {
      if (event.key === "ArrowDown" && this.popoverElement.open) {
        event.preventDefault();
        this.list.querySelector("button:not(:disabled)")?.focus();
      } else if (event.key === "Escape") {
        this.close();
        this.focus();
      } else if (event.key === "Enter" && this.popoverElement.open) {
        event.preventDefault();
        this.list.querySelector("button:not(:disabled)")?.click();
      }
    }
    onListKey(event) {
      const options = [...this.list.querySelectorAll("button:not(:disabled)")];
      if (!options.length) return;
      const current = options.indexOf(this.ownerDocument.activeElement);
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        options[(current + direction + options.length) % options.length]?.focus();
      } else if (event.key === "Home") {
        event.preventDefault();
        options[0].focus();
      } else if (event.key === "End") {
        event.preventDefault();
        options.at(-1).focus();
      } else if (event.key === "Escape") {
        event.preventDefault();
        this.close();
        this.focus();
      }
    }
    choose(item) {
      if (!item || item.disabled || this.disabled) return;
      this.value = item.value ?? item.label ?? item.text ?? "";
      this.selectedItem = item;
      this.close();
      emit(this, "ui-input", { value: this.value, item });
      emit(this, "ui-change", { value: this.value, item });
    }
    create(label) {
      const value = String(label || "").trim();
      if (!value || this.disabled) return false;
      this.value = value;
      this.close();
      emit(this, "ui-create", { value, label: value });
      emit(this, "ui-input", { value, created: true });
      emit(this, "ui-change", { value, created: true });
      return true;
    }
    close() {
      this.popoverElement?.hide();
    }
    focus(options) {
      this.input?.focus(options);
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
      this._controller?.abort();
      this._controller = null;
      this.close();
    }
  };
  define("ui-combobox", UICombobox);
  var UIMultiSelect = class extends UISelect {
    connectedCallback() {
      if (this.popoverElement) {
        this.attachFormReset();
        this.sync();
        return;
      }
      this.chipBar = h("div", { class: "ui-multi-chipbar", "aria-label": "Selected options" });
      super.connectedCallback();
      this.insertBefore(this.chipBar, this.popoverElement);
      this.renderChips();
    }
    get multiple() {
      return true;
    }
    renderLabel() {
      if (!this.valueLabel) return;
      const selected = this.selectedOptions;
      this.valueLabel.textContent = selected.length ? selected.length + " selected" : this.getAttribute("placeholder") || "Select options";
      this.trigger.classList.toggle("is-placeholder", !selected.length);
      this.renderChips();
    }
    renderChips() {
      if (!this.chipBar || !this.options) return;
      this.chipBar.replaceChildren(...this.selectedOptions.map((option) => {
        const chip = h("span", { class: "ui-multi-chip" }, h("span", { text: option.label }));
        const remove = h("button", { type: "button", "aria-label": "Remove " + option.label, disabled: this.disabled }, h("ui-icon", { name: "x", size: "12" }));
        remove.addEventListener("click", () => this.removeValue(option.value));
        chip.append(remove);
        return chip;
      }));
      this.chipBar.hidden = !this.selectedOptions.length;
    }
    renderOptions() {
      if (!this.list || !this.options) return;
      this.list.replaceChildren();
      let lastGroup = null;
      this.options.forEach((option, index) => {
        const group = option.getAttribute("group") || "";
        if (group && group !== lastGroup) this.list.append(h("div", { class: "ui-select-group", text: group, role: "presentation" }));
        lastGroup = group;
        const selected = this.value.includes(option.value);
        const row = h("button", { class: "ui-select-option", type: "button", role: "option", "data-ui-option-index": String(index), "aria-selected": String(selected), disabled: option.disabled });
        if (option.hasAttribute("icon")) row.append(h("ui-icon", { name: option.getAttribute("icon") }));
        const content = h("span", { class: "ui-select-option-copy" }, h("span", { class: "ui-select-option-label", text: option.label }));
        if (option.hasAttribute("description")) content.append(h("span", { class: "ui-select-option-desc", text: option.getAttribute("description") }));
        row.append(content, h("ui-icon", { class: "ui-select-option-check", name: "check" }));
        this.list.append(row);
      });
    }
    removeValue(value) {
      if (this.disabled || !this.value.includes(value)) return false;
      this.value = this.value.filter((item) => item !== value);
      this.sync();
      emit(this, "ui-input", { value: this.value, option: null });
      emit(this, "ui-change", { value: this.value, option: null, selectedOptions: this.selectedOptions });
      return true;
    }
  };
  define("ui-multi-select", UIMultiSelect);
  var UINumberInput = class extends HTMLElement {
    static observedAttributes = ["value", "min", "max", "step", "precision", "disabled", "readonly", "required", "name", "label", "placeholder"];
    connectedCallback() {
      if (this.input) {
        this.attachFormReset();
        this.sync();
        return;
      }
      this._value = this.clamp(Number(valueAttr(this, "value", "0")));
      this._defaultValue = this._value;
      this.input = h("input", { id: uid("ui-number-input"), type: "number", class: "ui-number-control", min: valueAttr(this, "min"), max: valueAttr(this, "max"), step: valueAttr(this, "step", "1"), disabled: bool(this, "disabled"), readonly: bool(this, "readonly"), required: bool(this, "required"), placeholder: valueAttr(this, "placeholder"), "aria-label": valueAttr(this, "label", "Number") });
      this.input.value = String(this._value);
      this.decrement = h("button", { type: "button", class: "ui-number-step", "aria-label": "Decrease value" }, h("ui-icon", { name: "minus", size: "14" }));
      this.increment = h("button", { type: "button", class: "ui-number-step", "aria-label": "Increase value" }, h("ui-icon", { name: "plus", size: "14" }));
      this.field = h("div", { class: "ui-number-field" }, this.decrement, this.input, this.increment);
      this.hiddenValue = hiddenField(valueAttr(this, "name"), this._value);
      this.replaceChildren(this.field, this.hiddenValue);
      this.decrement.addEventListener("click", () => this.stepBy(-1));
      this.increment.addEventListener("click", () => this.stepBy(1));
      this.input.addEventListener("input", () => {
        const raw = this.input.value;
        this._value = raw === "" ? null : Number.isFinite(Number(raw)) ? Number(raw) : this._value;
        this.sync(true);
        emit(this, "ui-input", { value: raw === "" ? null : Number(raw) });
      });
      this.input.addEventListener("change", () => {
        const raw = this.input.value;
        this._value = this.clamp(raw === "" ? Number.isFinite(this.min) ? this.min : 0 : Number(raw));
        this.sync();
        emit(this, "ui-change", { value: this.value });
      });
      this.sync();
      this.attachFormReset();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
    }
    formResetCallback() {
      this._value = this._defaultValue;
      this.setAttribute("value", String(this._defaultValue));
      this.sync();
      emit(this, "ui-reset", { value: this.value });
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
    }
    attributeChangedCallback(name) {
      if (!this.input) return;
      if (name === "value") this._value = this.clamp(Number(this.getAttribute("value")));
      this.sync();
    }
    get min() {
      return Number(valueAttr(this, "min", "-Infinity"));
    }
    get max() {
      return Number(valueAttr(this, "max", "Infinity"));
    }
    get step() {
      return Math.max(1e-6, Number(valueAttr(this, "step", "1")) || 1);
    }
    get precision() {
      return clamp(Number(valueAttr(this, "precision", String((String(this.step).split(".")[1] || "").length))), 0, 8);
    }
    get value() {
      return this._value ?? 0;
    }
    set value(value) {
      this._value = this.clamp(Number(value));
      this.setAttribute("value", String(this._value));
      this.sync();
    }
    get disabled() {
      return bool(this, "disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    clamp(value) {
      const min = Number(valueAttr(this, "min", "-Infinity")), max = Number(valueAttr(this, "max", "Infinity"));
      const step = Math.max(1e-6, Number(valueAttr(this, "step", "1")) || 1);
      const precision = clamp(Number(valueAttr(this, "precision", String((String(step).split(".")[1] || "").length))), 0, 8);
      const safe = Number.isFinite(value) ? value : Number.isFinite(min) ? min : 0;
      const stepped = Math.round((safe - (Number.isFinite(min) ? min : 0)) / step) * step + (Number.isFinite(min) ? min : 0);
      return Number(clamp(stepped, min, max).toFixed(precision));
    }
    stepBy(direction) {
      if (this.disabled || bool(this, "readonly")) return;
      this.value = this.value + this.step * direction;
      emit(this, "ui-input", { value: this.value });
      emit(this, "ui-change", { value: this.value });
    }
    sync(preserveInput = false) {
      if (!this.input) return;
      this.input.min = valueAttr(this, "min", "");
      this.input.max = valueAttr(this, "max", "");
      this.input.step = valueAttr(this, "step", "1");
      this.input.disabled = this.disabled;
      this.input.readOnly = bool(this, "readonly");
      this.input.required = bool(this, "required");
      this.input.setAttribute("aria-label", valueAttr(this, "label", "Number"));
      if (!preserveInput) this.input.value = String(this.value);
      this.decrement.disabled = this.disabled || bool(this, "readonly") || this.value <= this.min;
      this.increment.disabled = this.disabled || bool(this, "readonly") || this.value >= this.max;
      this.hiddenValue.name = this.disabled ? "" : valueAttr(this, "name");
      this.hiddenValue.value = preserveInput && this.input.value === "" ? "" : String(this.value);
    }
    focus(options) {
      this.input?.focus(options);
    }
    checkValidity() {
      if (this.input) return this.input.checkValidity();
      const value = Number(this.value);
      const required = bool(this, "required");
      return (!required || this.value !== null) && (!Number.isFinite(this.min) || value >= this.min) && (!Number.isFinite(this.max) || value <= this.max);
    }
    reportValidity() {
      return this.input?.reportValidity() ?? this.checkValidity();
    }
  };
  define("ui-number-input", UINumberInput);
  var UIOtpInput = class extends HTMLElement {
    static observedAttributes = ["length", "value", "name", "disabled", "required", "mask", "label", "inputmode", "autofocus"];
    connectedCallback() {
      if (this.inputs) {
        this.attachFormReset();
        this.sync();
        return;
      }
      this._value = String(this._value ?? valueAttr(this, "value"));
      this._defaultValue = this._value;
      this.group = h("div", { class: "ui-otp-group", role: "group", "aria-label": valueAttr(this, "label", "Verification code") });
      this.hiddenValue = hiddenField(valueAttr(this, "name"), this._value);
      this.validityProxy = createValidityProxy(this, valueAttr(this, "label", "Verification code"));
      this.replaceChildren(this.group, this.hiddenValue, this.validityProxy);
      this.buildInputs();
      this.attachFormReset();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
    }
    formResetCallback() {
      this.setValue(this._defaultValue, false);
      emit(this, "ui-reset", { value: this.value });
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
    }
    attributeChangedCallback(name) {
      if (!this.group) return;
      if (name === "length") this.buildInputs();
      else this.sync();
    }
    get length() {
      return clamp(Number(valueAttr(this, "length", "6")), 1, 12);
    }
    get value() {
      return this._value || "";
    }
    set value(value) {
      this.setValue(value, false);
    }
    get disabled() {
      return bool(this, "disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    buildInputs() {
      if (!this.group) return;
      const old = this.value;
      this.inputs = Array.from({ length: this.length }, (_, index) => {
        const input = h("input", { id: uid("ui-otp-digit"), type: "text", class: "ui-otp-cell", inputmode: valueAttr(this, "inputmode", "numeric"), maxlength: "1", autocomplete: index === 0 ? "one-time-code" : "off", "aria-label": "Digit " + (index + 1) + " of " + this.length });
        input.addEventListener("input", () => {
          let value = input.value;
          if (valueAttr(this, "inputmode", "numeric") === "numeric") value = value.replace(/\D/g, "");
          input.value = value.slice(-1);
          this._value = this.inputs.map((item) => item.value).join("");
          this.sync();
          emit(this, "ui-input", { value: this.value });
          if (input.value && this.inputs[index + 1]) this.inputs[index + 1].focus();
          if (this.value.length === this.length) emit(this, "ui-change", { value: this.value });
        });
        input.addEventListener("keydown", (event) => this.onKey(event, index));
        input.addEventListener("paste", (event) => {
          const text3 = event.clipboardData?.getData("text") || "";
          if (!text3) return;
          event.preventDefault();
          this.setValue(text3, true);
        });
        return input;
      });
      this.group.replaceChildren(...this.inputs);
      this.setValue(old, false);
      this.sync();
      if (bool(this, "autofocus")) this.inputs[0]?.focus();
    }
    setValue(value, notify = false) {
      let next = String(value ?? "");
      if (valueAttr(this, "inputmode", "numeric") === "numeric") next = next.replace(/\D/g, "");
      this._value = next.slice(0, this.length);
      if (this.inputs) this.inputs.forEach((input, index) => {
        input.value = this._value[index] || "";
      });
      this.sync();
      if (notify) {
        emit(this, "ui-input", { value: this.value });
        emit(this, "ui-change", { value: this.value });
      }
    }
    onKey(event, index) {
      if (event.key === "ArrowLeft" && index > 0) {
        event.preventDefault();
        this.inputs[index - 1].focus();
      } else if (event.key === "ArrowRight" && index < this.length - 1) {
        event.preventDefault();
        this.inputs[index + 1].focus();
      } else if (event.key === "Home") {
        event.preventDefault();
        this.inputs[0].focus();
      } else if (event.key === "End") {
        event.preventDefault();
        this.inputs.at(-1).focus();
      } else if (event.key === "Backspace" && !this.inputs[index].value && index > 0) {
        event.preventDefault();
        this.inputs[index - 1].value = "";
        this.inputs[index - 1].focus();
        this._value = this.inputs.map((i) => i.value).join("");
        this.sync();
        emit(this, "ui-input", { value: this.value });
      }
    }
    sync() {
      if (!this.inputs) return;
      this.inputs.forEach((input, index) => {
        input.disabled = this.disabled;
        input.type = bool(this, "mask") ? "password" : "text";
        input.setAttribute("aria-label", "Digit " + (index + 1) + " of " + this.length);
      });
      this.group.setAttribute("aria-disabled", String(this.disabled));
      this.hiddenValue.name = this.disabled ? "" : valueAttr(this, "name");
      this.hiddenValue.value = this.value;
      const valid = this.checkValidity();
      this.group.setAttribute("aria-invalid", String(!valid));
      syncValidityProxy(this.validityProxy, { disabled: this.disabled, required: bool(this, "required"), value: this.value.length === this.length, valid, message: "Enter the complete verification code." });
    }
    checkValidity() {
      return this.disabled || this.validityProxy?.matches(":disabled") || !bool(this, "required") || this.value.length === this.length;
    }
    reportValidity() {
      if (this.checkValidity()) return true;
      this.group?.setAttribute("aria-invalid", "true");
      this.focus();
      emit(this, "ui-invalid", { value: this.value, reason: "value-missing" });
      return false;
    }
    get required() {
      return bool(this, "required");
    }
    set required(value) {
      this.toggleAttribute("required", !!value);
    }
    focus(options) {
      (this.inputs || [])[0]?.focus(options);
    }
  };
  define("ui-otp-input", UIOtpInput);
  var allowedTags = /* @__PURE__ */ new Set(["P", "BR", "STRONG", "B", "EM", "I", "U", "H2", "H3", "UL", "OL", "LI", "BLOCKQUOTE", "A"]);
  function safeEditorHref(value) {
    const href = String(value ?? "").trim();
    try {
      const url = new URL(href);
      if (url.protocol === "mailto:") return url.href;
      if ((url.protocol === "http:" || url.protocol === "https:") && url.hostname && !url.username && !url.password) return url.href;
    } catch {
    }
    return "";
  }
  function sanitizeHtml(value) {
    const template = document.createElement("template");
    template.innerHTML = String(value ?? "");
    const clean = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 8) {
          child.remove();
          return;
        }
        if (child.nodeType !== 1) return;
        if (!allowedTags.has(child.tagName)) {
          if (["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "SVG", "MATH", "TEMPLATE", "NOSCRIPT"].includes(child.tagName)) {
            child.remove();
            return;
          }
          clean(child);
          child.replaceWith(...child.childNodes);
          return;
        }
        const href = child.tagName === "A" ? safeEditorHref(child.getAttribute("href")) : "";
        [...child.attributes].forEach((attribute) => child.removeAttribute(attribute.name));
        if (child.tagName === "A") {
          if (href) {
            child.setAttribute("href", href);
            child.setAttribute("target", "_blank");
            child.setAttribute("rel", "noopener noreferrer");
          }
        }
        clean(child);
        if (child.tagName === "A" && !href) child.replaceWith(...child.childNodes);
      });
    };
    clean(template.content);
    return template.innerHTML;
  }
  var UIRichTextEditor = class extends HTMLElement {
    static observedAttributes = ["value", "placeholder", "name", "disabled", "readonly", "required", "label"];
    connectedCallback() {
      if (this.editor) {
        if (!this._onSelectionChange) {
          this._onSelectionChange = () => this.saveSelection();
          this.ownerDocument.addEventListener("selectionchange", this._onSelectionChange);
        }
        this.attachFormReset();
        this.sync(false);
        return;
      }
      const initial = this._value ?? valueAttr(this, "value", this.innerHTML);
      this._defaultValue = sanitizeHtml(initial);
      this._savedRange = null;
      this.toolbar = h("div", { class: "ui-rich-toolbar", role: "toolbar", "aria-label": "Text formatting" });
      [["bold", "Bold", "B"], ["italic", "Italic", "I"], ["underline", "Underline", "U"], ["insertUnorderedList", "Bulleted list", "\u2022"], ["insertOrderedList", "Numbered list", "1."], ["formatBlock", "Heading", "H"], ["createLink", "Link", "\u2197"]].forEach(([command, label, glyph]) => {
        const button = h("button", { type: "button", class: "ui-rich-tool", title: label, "aria-label": label }, h("span", { text: glyph }));
        button.addEventListener("mousedown", (event) => {
          if (event.button === 0) event.preventDefault();
          this.saveSelection();
        });
        button.addEventListener("click", () => {
          if (command === "formatBlock") this.exec(command, "h3");
          else if (command === "createLink") {
            const prompt = this.ownerDocument.defaultView?.prompt;
            const url = prompt?.("Link URL");
            if (url) this.setLink(url);
          } else this.exec(command);
        });
        this.toolbar.append(button);
      });
      this.editor = h("div", { class: "ui-rich-content", contenteditable: "true", role: "textbox", "aria-multiline": "true", "aria-label": valueAttr(this, "label", "Rich text editor"), "data-placeholder": valueAttr(this, "placeholder", "Write something\u2026") });
      this.editor.innerHTML = sanitizeHtml(initial);
      this.hiddenValue = hiddenField(valueAttr(this, "name"), this.editor.innerHTML);
      this.validityProxy = createValidityProxy(this, valueAttr(this, "label", "Rich text editor"));
      this.editor.addEventListener("input", () => {
        this.saveSelection();
        this.sync(true);
      });
      this.editor.addEventListener("mouseup", () => this.saveSelection());
      this.editor.addEventListener("pointerup", () => this.saveSelection());
      this.editor.addEventListener("keyup", () => this.saveSelection());
      this.editor.addEventListener("paste", (event) => this.onPaste(event));
      this.editor.addEventListener("keydown", (event) => {
        if ((event.ctrlKey || event.metaKey) && ["b", "i", "u"].includes(event.key.toLowerCase())) {
          event.preventDefault();
          this.exec({ b: "bold", i: "italic", u: "underline" }[event.key.toLowerCase()]);
        }
      });
      this._onSelectionChange = () => this.saveSelection();
      this.ownerDocument.addEventListener("selectionchange", this._onSelectionChange);
      this.replaceChildren(this.toolbar, this.editor, this.hiddenValue, this.validityProxy);
      this.sync(false);
      this.attachFormReset();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
    }
    formResetCallback() {
      this._value = this._defaultValue;
      this._savedRange = null;
      if (this.editor) this.editor.innerHTML = this._defaultValue;
      this.sync(false);
      emit(this, "ui-reset", { value: this.value });
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
      if (this._onSelectionChange) this.ownerDocument.removeEventListener("selectionchange", this._onSelectionChange);
      this._onSelectionChange = null;
      this._savedRange = null;
    }
    attributeChangedCallback(name) {
      if (!this.editor) return;
      if (name === "value") this.value = this.getAttribute("value") || "";
      else this.sync(false);
    }
    get value() {
      return this.editor ? sanitizeHtml(this.editor.innerHTML) : sanitizeHtml(this._value || valueAttr(this, "value"));
    }
    set value(value) {
      this._value = sanitizeHtml(value);
      this._savedRange = null;
      if (this.editor) {
        this.editor.innerHTML = this._value;
        this.sync(false);
      }
    }
    get readonly() {
      return bool(this, "readonly");
    }
    get textContentValue() {
      return this.editor?.textContent || "";
    }
    getHTML() {
      return this.value;
    }
    saveSelection() {
      const selection = this.ownerDocument.getSelection?.();
      if (!selection?.rangeCount || !this.editor) return false;
      const range = selection.getRangeAt(0);
      if (!this.editor.contains(range.startContainer) || !this.editor.contains(range.endContainer)) return false;
      this._savedRange = range.cloneRange();
      return true;
    }
    restoreSelection() {
      if (!this._savedRange || !this.editor?.contains(this._savedRange.commonAncestorContainer)) return false;
      const selection = this.ownerDocument.getSelection?.();
      if (!selection) return false;
      selection.removeAllRanges();
      selection.addRange(this._savedRange);
      return true;
    }
    onPaste(event) {
      if (this.disabled || this.readonly) {
        event.preventDefault();
        return;
      }
      const clipboard = event.clipboardData;
      if (!clipboard) return;
      const html = clipboard.getData("text/html");
      const plain = clipboard.getData("text/plain");
      event.preventDefault();
      const template = this.ownerDocument.createElement("template");
      const safe = sanitizeHtml(html);
      if (safe) template.innerHTML = safe;
      else template.content.append(this.ownerDocument.createTextNode(plain));
      const selection = this.ownerDocument.getSelection?.();
      let range = selection?.rangeCount ? selection.getRangeAt(0) : null;
      if (!range || !this.editor.contains(range.commonAncestorContainer)) {
        range = this.ownerDocument.createRange();
        range.selectNodeContents(this.editor);
        range.collapse(false);
      }
      range.deleteContents();
      const fragment = template.content;
      const last = fragment.lastChild;
      range.insertNode(fragment);
      if (last) range.setStartAfter(last);
      range.collapse(true);
      selection?.removeAllRanges();
      selection?.addRange(range);
      this.saveSelection();
      this.sync(true);
    }
    setLink(url) {
      const value = safeEditorHref(url);
      if (!value || !this.editor || !this.saveSelection() && !this.restoreSelection()) return false;
      return this.exec("createLink", value);
    }
    exec(command, value) {
      if (this.disabled || this.readonly || !this.editor) return false;
      this.restoreSelection();
      this.editor.focus();
      try {
        const result = this.ownerDocument.execCommand(command, false, value) !== false;
        this.saveSelection();
        return result;
      } catch {
        return false;
      }
    }
    get disabled() {
      return bool(this, "disabled");
    }
    get required() {
      return bool(this, "required");
    }
    set required(value) {
      this.toggleAttribute("required", !!value);
    }
    checkValidity() {
      return this.disabled || this.validityProxy?.matches(":disabled") || !bool(this, "required") || !!this.textContentValue.trim();
    }
    reportValidity() {
      if (this.checkValidity()) return true;
      this.editor?.setAttribute("aria-invalid", "true");
      this.editor?.focus();
      emit(this, "ui-invalid", { value: this.value, reason: "value-missing" });
      return false;
    }
    focus(options) {
      this.editor?.focus(options);
    }
    sync(notify) {
      if (!this.editor) return;
      const blocked = this.disabled || this.readonly;
      this.editor.contentEditable = blocked ? "false" : "true";
      this.editor.setAttribute("aria-label", valueAttr(this, "label", "Rich text editor"));
      this.editor.setAttribute("aria-disabled", String(this.disabled));
      this.editor.setAttribute("aria-readonly", String(this.readonly));
      this.editor.setAttribute("data-placeholder", valueAttr(this, "placeholder", "Write something\u2026"));
      this.toolbar.querySelectorAll("button").forEach((button) => {
        button.disabled = blocked;
      });
      this.hiddenValue.name = this.disabled ? "" : valueAttr(this, "name");
      this.hiddenValue.value = this.value;
      const valid = this.checkValidity();
      this.editor.setAttribute("aria-invalid", String(!valid));
      syncValidityProxy(this.validityProxy, { disabled: this.disabled, required: bool(this, "required"), value: !!this.textContentValue.trim(), valid, message: "Enter some text." });
      if (notify) {
        emit(this, "ui-input", { value: this.value });
        emit(this, "ui-change", { value: this.value });
      }
    }
  };
  define("ui-rich-text-editor", UIRichTextEditor);

  // src/js/components/breadcrumbs.js
  var safeHref = (value) => {
    const href = String(value || "").trim();
    if (!href || /^(?:javascript|data|vbscript):/i.test(href)) return "";
    try {
      const url = new URL(href, document.baseURI);
      return ["http:", "https:"].includes(url.protocol) ? href : "";
    } catch {
      return "";
    }
  };
  var UIBreadcrumbs = class extends HTMLElement {
    static observedAttributes = ["label", "separator"];
    connectedCallback() {
      if (this.nav) return;
      this.nav = h("nav", { class: "ui-breadcrumbs__nav", "aria-label": this.getAttribute("label") || "Breadcrumb" });
      this.list = h("ol", { class: "ui-breadcrumbs__list" });
      this.nav.append(this.list);
      this.replaceChildren(this.nav);
      this.sync();
    }
    attributeChangedCallback(name) {
      if (!this.nav) return;
      if (name === "label") this.nav.setAttribute("aria-label", this.getAttribute("label") || "Breadcrumb");
      this.sync();
    }
    get items() {
      if (Array.isArray(this._items)) return this._items.map((item) => ({ ...item }));
      try {
        const value = JSON.parse(this.getAttribute("items") || "[]");
        return Array.isArray(value) ? value : [];
      } catch {
        return [];
      }
    }
    set items(value) {
      this._items = Array.isArray(value) ? value.map((item) => ({ ...item })) : [];
      this.sync();
    }
    sync() {
      if (!this.list) return;
      const items = this.items.filter((item) => item && typeof item === "object" && String(item.label || "").trim());
      const explicitCurrent = items.reduce((last, item, index) => item.current === true ? index : last, -1);
      const currentIndex = explicitCurrent >= 0 ? explicitCurrent : items.length - 1;
      this.list.replaceChildren(...items.flatMap((item, index) => {
        const current = index === currentIndex;
        const label = String(item.label).trim();
        const content = current || !safeHref(item.href) ? h("span", { class: "ui-breadcrumbs__current", text: label, ...current ? { "aria-current": "page" } : {} }) : h("a", { class: "ui-breadcrumbs__link", href: safeHref(item.href) }, label);
        const row = h("li", { class: "ui-breadcrumbs__item" }, content);
        if (index === items.length - 1) return [row];
        const separator = h("li", { class: "ui-breadcrumbs__separator", "aria-hidden": "true", text: this.getAttribute("separator") || "/" });
        return [row, separator];
      }));
      this.hidden = !items.length;
    }
  };
  define("ui-breadcrumbs", UIBreadcrumbs);

  // src/js/components/navigation.js
  var SAFE_PROTOCOLS = /* @__PURE__ */ new Set(["http:", "https:"]);
  var safeHref2 = (value) => {
    const href = String(value ?? "").trim();
    if (!href || /^(?:javascript|data|vbscript):/i.test(href)) return "";
    try {
      return SAFE_PROTOCOLS.has(new URL(href, document.baseURI).protocol) ? href : "";
    } catch {
      return "";
    }
  };
  var unavailable = (element) => element.disabled || element.getAttribute("aria-disabled") === "true" || element.closest('[hidden],[inert],[aria-hidden="true"]');
  var MENU_ITEMS = 'ui-menu-item,[role="menuitem"],a[href],button:not([disabled])';
  var UIToolbar = class extends HTMLElement {
    static observedAttributes = ["orientation", "label"];
    connectedCallback() {
      this.setAttribute("role", "toolbar");
      this.setAttribute("aria-orientation", this.getAttribute("orientation") === "vertical" ? "vertical" : "horizontal");
      this.setAttribute("aria-label", this.getAttribute("label") || "Toolbar");
      if (!this._scope) {
        this._scope = createLifecycleScope();
        this._scope.listen(this, "keydown", (event) => this.onKey(event));
        const observer = new MutationObserver(() => this.syncItems());
        observer.observe(this, { childList: true, subtree: true, attributes: true, attributeFilter: ["disabled", "hidden", "aria-disabled"] });
        this._scope.observe(observer);
      }
      this.syncItems();
    }
    disconnectedCallback() {
      this._scope?.clear();
      this._scope = null;
      this.restoreItems();
    }
    attributeChangedCallback() {
      if (!this.isConnected) return;
      this.setAttribute("aria-orientation", this.getAttribute("orientation") === "vertical" ? "vertical" : "horizontal");
      this.setAttribute("aria-label", this.getAttribute("label") || "Toolbar");
    }
    restoreItems() {
      for (const [item, value] of this._savedTabs || []) {
        if (value == null) item.removeAttribute("tabindex");
        else item.setAttribute("tabindex", value);
      }
      this._savedTabs = /* @__PURE__ */ new Map();
      this._items = [];
    }
    syncItems() {
      const selector = 'button:not([disabled]),a[href],input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[contenteditable]:not([contenteditable="false"]),[role="button"]:not([aria-disabled="true"]),[tabindex]:not([tabindex="-1"])';
      const next = [...this.querySelectorAll(selector)].filter((item) => !item.closest("ui-toolbar ui-toolbar") && !unavailable(item));
      const focused = next.includes(this.ownerDocument.activeElement) ? this.ownerDocument.activeElement : null;
      const active = focused || (this._activeItem && next.includes(this._activeItem) && this.ownerDocument.activeElement === this._activeItem ? this._activeItem : next[0]);
      this.restoreItems();
      this._items = next;
      this._savedTabs = /* @__PURE__ */ new Map();
      for (const item of next) {
        this._savedTabs.set(item, item.getAttribute("tabindex"));
        item.tabIndex = item === active ? 0 : -1;
      }
      this._activeItem = active || null;
    }
    onKey(event) {
      const editable = event.target.closest?.('input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]),textarea,select,[contenteditable]:not([contenteditable="false"]),[role="slider"],[role="spinbutton"]');
      if (editable) return;
      const vertical = this.getAttribute("orientation") === "vertical";
      const forward = vertical ? "ArrowDown" : "ArrowRight";
      const backward = vertical ? "ArrowUp" : "ArrowLeft";
      const active = event.target.closest?.('button,a[href],input,select,textarea,[role="button"],[tabindex]') || this.ownerDocument.activeElement;
      const index = this._items.indexOf(active);
      let next = -1;
      if (event.key === forward) next = (index + 1) % this._items.length;
      else if (event.key === backward) next = (index - 1 + this._items.length) % this._items.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = this._items.length - 1;
      else return;
      if (!this._items.length) return;
      event.preventDefault();
      this._items.forEach((item, i) => {
        item.tabIndex = i === next ? 0 : -1;
      });
      this._activeItem = this._items[next];
      this._activeItem.focus({ preventScroll: true });
    }
  };
  var UIContextMenu = class extends HTMLElement {
    static observedAttributes = ["for", "label"];
    connectedCallback() {
      if (!this.panel) {
        const content = [...this.childNodes];
        this.panel = floatEl(h("div", { class: "ui-context-menu-panel", role: "menu", "aria-label": this.getAttribute("label") || "Context menu", id: uid("ui-context-menu"), tabindex: "-1", hidden: true }));
        this.panel.append(...content);
        this.append(this.panel);
        this.panel.addEventListener("click", (event) => this.onSelect(event));
      }
      this.panel.setAttribute("aria-label", this.getAttribute("label") || "Context menu");
      if (!this._scope) {
        this._scope = createLifecycleScope();
        this._scope.listen(this.panel, "keydown", (event) => this.key(event));
        this.bindTarget();
        const targetObserver = new MutationObserver(() => {
          if (this.resolveTarget() !== this._triggerTarget) this.bindTarget();
        });
        targetObserver.observe(this.ownerDocument.documentElement, { childList: true, subtree: true });
        this._scope.observe(targetObserver);
      }
    }
    resolveTarget() {
      const selector = this.getAttribute("for");
      if (!selector) return this;
      try {
        return this.ownerDocument.querySelector(selector) || this;
      } catch {
        return this;
      }
    }
    restoreTargetAttributes() {
      if (!this._triggerTarget || !this._triggerAttributes) return;
      for (const [name, value] of this._triggerAttributes) {
        if (value == null) this._triggerTarget.removeAttribute(name);
        else this._triggerTarget.setAttribute(name, value);
      }
      this._triggerAttributes = null;
    }
    bindTarget() {
      if (!this._scope) return;
      this._targetOff?.();
      this._keyOff?.();
      this.restoreTargetAttributes();
      this._triggerTarget = this.resolveTarget();
      this._triggerAttributes = new Map(["aria-haspopup", "aria-controls", "aria-expanded", "tabindex"].map((name) => [name, this._triggerTarget.getAttribute(name)]));
      this._triggerTarget.setAttribute("aria-haspopup", "menu");
      this._triggerTarget.setAttribute("aria-controls", this.panel.id);
      this._triggerTarget.setAttribute("aria-expanded", String(this.open));
      const hasFocusableDescendant = this._triggerTarget.querySelector?.('a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]:not([contenteditable="false"])');
      if (this._triggerTarget !== this && !hasFocusableDescendant && !this._triggerTarget.matches('a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]:not([contenteditable="false"])')) {
        this._triggerTarget.setAttribute("tabindex", "0");
      }
      this._targetOff = this._scope.listen(this._triggerTarget, "contextmenu", (event) => {
        event.preventDefault();
        this.openAt(event.clientX, event.clientY, event.target);
      });
      this._keyOff = this._scope.listen(this._triggerTarget, "keydown", (event) => {
        if (event.key === "F10" && event.shiftKey || event.key === "ContextMenu") {
          event.preventDefault();
          const rect = event.target.getBoundingClientRect?.() || this.getBoundingClientRect();
          this.openAt(rect.left, rect.bottom, event.target);
        }
      });
    }
    disconnectedCallback() {
      this._off?.();
      this._off = null;
      this._scope?.clear();
      this._scope = null;
      if (this.open) this.hide();
      else if (this.panel?._uiFloatMode) hideFloat(this.panel);
      if (this.panel) this.panel.hidden = true;
      this.restoreTargetAttributes();
      this._triggerTarget = null;
    }
    attributeChangedCallback(name) {
      if (!this.isConnected) return;
      if (name === "label" && this.panel) this.panel.setAttribute("aria-label", this.getAttribute("label") || "Context menu");
      if (name === "for") {
        this.disconnectedCallback();
        this.connectedCallback();
      }
    }
    get open() {
      return !!this.panel?.hasAttribute("data-open");
    }
    get items() {
      return [...this.panel?.querySelectorAll(MENU_ITEMS) || []].filter((item) => !unavailable(item));
    }
    reposition() {
      if (!this.panel || !this._point) return;
      const width = this.panel.offsetWidth || 200, height = this.panel.offsetHeight || 120;
      const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
      const viewportHeight = document.documentElement.clientHeight || window.innerHeight;
      this.panel.style.left = Math.round(Math.max(8, Math.min(this._point.x, viewportWidth - width - 8))) + "px";
      this.panel.style.top = Math.round(Math.max(8, Math.min(this._point.y, viewportHeight - height - 8))) + "px";
    }
    openAt(x, y, origin = this.ownerDocument.activeElement) {
      if (this.open) this.hide();
      if (!this.panel) return false;
      this._origin = origin;
      this._point = { x: Number(x) || 0, y: Number(y) || 0 };
      this.panel.hidden = false;
      inheritTheme(this, this.panel);
      showFloat(this.panel);
      this.reposition();
      this._triggerTarget?.setAttribute("aria-expanded", "true");
      this._off = whileOpen({
        anchor: this._triggerTarget || this,
        floating: this.panel,
        escape: true,
        reposition: () => this.reposition(),
        onClose: (reason) => {
          this.hide();
          if (reason === "escape") this._origin?.focus?.({ preventScroll: true });
        }
      });
      (this.items[0] || this.panel).focus?.({ preventScroll: true });
      emit(this, "ui-open", { x: this._point.x, y: this._point.y });
      return true;
    }
    hide() {
      if (!this.open) return;
      this._off?.();
      this._off = null;
      this._triggerTarget?.setAttribute("aria-expanded", "false");
      hideFloat(this.panel);
      this.panel.hidden = true;
      emit(this, "ui-close");
    }
    onSelect(event) {
      const item = event.target.closest?.(MENU_ITEMS);
      if (!item || !this.panel.contains(item) || unavailable(item)) return;
      const value = item.getAttribute("value") ?? item.dataset.value ?? item.textContent.trim();
      const selection = emit(this, "ui-select", { item, value }, true);
      if (!selection.defaultPrevented) {
        this.hide();
        this._origin?.focus?.({ preventScroll: true });
      }
    }
    key(event) {
      const items = this.items;
      const current = items.indexOf(event.target.closest?.(MENU_ITEMS) || this.ownerDocument.activeElement);
      const focus = (index) => {
        if (!items.length) return;
        event.preventDefault();
        items[(index + items.length) % items.length]?.focus();
      };
      if (event.key === "ArrowDown") focus(current + 1);
      else if (event.key === "ArrowUp") focus(current - 1);
      else if (event.key === "Home") focus(0);
      else if (event.key === "End") focus(items.length - 1);
      else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
        this._typeahead = (this._typeahead || "") + event.key.toLowerCase();
        clearTimeout(this._typeaheadTimer);
        this._typeaheadTimer = setTimeout(() => {
          this._typeahead = "";
        }, 650);
        items.find((item) => item.textContent.trim().toLowerCase().startsWith(this._typeahead))?.focus();
      }
    }
  };
  var UIMenubar = class extends HTMLElement {
    static observedAttributes = ["label"];
    connectedCallback() {
      this.setAttribute("role", "menubar");
      this.setAttribute("aria-label", this.getAttribute("label") || "Menu bar");
      if (!this._scope) {
        this._scope = createLifecycleScope();
        this._scope.listen(this, "keydown", (event) => this.onKey(event));
        this._scope.listen(this, "ui-open", (event) => this._focusTarget(event.target)?.setAttribute("aria-expanded", "true"));
        this._scope.listen(this, "ui-close", (event) => this._focusTarget(event.target)?.setAttribute("aria-expanded", "false"));
        const observer = new MutationObserver(() => this.sync());
        observer.observe(this, { childList: true, subtree: true });
        this._scope.observe(observer);
      }
      this.sync();
    }
    disconnectedCallback() {
      this._scope?.clear();
      this._scope = null;
      this.restore();
    }
    attributeChangedCallback() {
      if (this.isConnected) this.setAttribute("aria-label", this.getAttribute("label") || "Menu bar");
    }
    _menus() {
      return [...this.children].filter((item) => item.localName === "ui-dropdown" || item.matches('[role="menuitem"],ui-button,button,a[href]'));
    }
    _focusTarget(menu) {
      if (!menu) return null;
      const trigger = menu.trigger || menu;
      return trigger.querySelector?.("button,[tabindex]") || trigger;
    }
    restore() {
      for (const [item, values] of this._saved || []) {
        for (const [name, value] of Object.entries(values)) {
          if (value == null) item.removeAttribute(name);
          else item.setAttribute(name, value);
        }
      }
      this._saved = /* @__PURE__ */ new Map();
    }
    sync() {
      const menus = this._menus();
      this.restore();
      this._targets = menus.map((menu) => {
        const target = this._focusTarget(menu);
        if (!target || target.disabled || target.getAttribute("aria-disabled") === "true") return null;
        this._saved.set(target, Object.fromEntries(["tabindex", "role", "aria-haspopup", "aria-expanded"].map((name) => [name, target.getAttribute(name)])));
        target.tabIndex = -1;
        target.setAttribute("role", "menuitem");
        if (menu.localName === "ui-dropdown" || menu.localName === "ui-context-menu") {
          target.setAttribute("aria-haspopup", "menu");
          target.setAttribute("aria-expanded", String(!!menu.open));
        }
        return target;
      }).filter(Boolean);
      const active = this._targets.includes(this._active) ? this._active : this._targets.includes(this.ownerDocument.activeElement) ? this.ownerDocument.activeElement : this._targets[0];
      if (active) {
        active.tabIndex = 0;
        this._active = active;
      }
    }
    onKey(event) {
      const menus = this._menus();
      const entries = menus.map((menu) => ({ menu, target: this._focusTarget(menu) })).filter(({ target }) => target && !target.disabled && target.getAttribute("aria-disabled") !== "true");
      const targets = entries.map((entry) => entry.target);
      const active = event.target.closest?.('button,[role="menuitem"],a[href]') || this.ownerDocument.activeElement;
      let index = targets.indexOf(active);
      if (index < 0) index = targets.indexOf(this._active);
      const move = (next) => {
        if (!targets.length) return;
        event.preventDefault();
        index = (next + targets.length) % targets.length;
        targets.forEach((target, i) => {
          target.tabIndex = i === index ? 0 : -1;
        });
        this._active = targets[index];
        this._active.focus({ preventScroll: true });
      };
      if (event.key === "ArrowRight") move(index + 1);
      else if (event.key === "ArrowLeft") move(index - 1);
      else if (event.key === "Home") move(0);
      else if (event.key === "End") move(targets.length - 1);
      else if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
        const menu = entries[index]?.menu;
        if (menu?.localName === "ui-dropdown") {
          event.preventDefault();
          menu.show();
        } else if (menu?.localName === "ui-context-menu") {
          event.preventDefault();
          const rect = this._active.getBoundingClientRect();
          menu.openAt(rect.left, rect.bottom, this._active);
        } else if (event.key !== "ArrowDown") this._active?.click();
      } else if (event.key === "Escape") {
        const menu = entries.find((entry) => entry.menu.open)?.menu;
        if (menu) {
          event.preventDefault();
          menu.hide?.();
          this._active?.focus();
        }
      }
    }
  };
  var UINavigationMenu = class extends HTMLElement {
    static observedAttributes = ["label", "orientation", "items"];
    connectedCallback() {
      if (!this.nav) {
        this.nav = h("nav", { class: "ui-navigation-menu", "aria-label": this.getAttribute("label") || "Primary navigation" });
        this.list = h("ul", { class: "ui-navigation-menu__list", role: "list" });
        this.nav.append(this.list);
        this.replaceChildren(this.nav);
      }
      this._scope ||= createLifecycleScope();
      this._scope.listen(this.nav, "keydown", (event) => this.onKey(event));
      this.render();
    }
    disconnectedCallback() {
      this._scope?.clear();
      this._scope = null;
    }
    attributeChangedCallback(name) {
      if (!this.nav) return;
      this.nav.setAttribute("aria-label", this.getAttribute("label") || "Primary navigation");
      this.nav.dataset.orientation = this.getAttribute("orientation") === "vertical" ? "vertical" : "horizontal";
      if (name === "items") {
        this._items = null;
        this.render();
      }
    }
    get items() {
      if (Array.isArray(this._items)) return [...this._items];
      try {
        const parsed = JSON.parse(this.getAttribute("items") || "[]");
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }
    set items(value) {
      this._items = Array.isArray(value) ? [...value] : [];
      this.render();
    }
    renderItems(items, parent = this.list, visited = /* @__PURE__ */ new WeakSet()) {
      const fragment = document.createDocumentFragment();
      for (const item of items) {
        if (!item || typeof item !== "object" || visited.has(item) || !String(item.label || "").trim()) continue;
        visited.add(item);
        const label = String(item.label).trim();
        const children = Array.isArray(item.children) ? item.children : [];
        const li = h("li", { class: "ui-navigation-menu__item" });
        let control;
        if (children.length) {
          const id = uid("ui-nav-group");
          control = h("button", { type: "button", class: "ui-navigation-menu__trigger", "aria-expanded": "false", "aria-controls": id }, label);
          const sub = h("ul", { class: "ui-navigation-menu__sublist", id, role: "list", hidden: true });
          this.renderItems(children, sub, visited);
          control.addEventListener("click", () => {
            const open = control.getAttribute("aria-expanded") !== "true";
            control.setAttribute("aria-expanded", String(open));
            sub.hidden = !open;
          });
          li.append(control, sub);
        } else {
          const href = safeHref2(item.href);
          control = href ? h("a", { class: "ui-navigation-menu__link", href, ...item.current ? { "aria-current": "page" } : {} }, label) : h("span", { class: "ui-navigation-menu__label" }, label);
          li.append(control);
        }
        if (item.disabled) {
          control.setAttribute("aria-disabled", "true");
          if (control.localName === "a") control.removeAttribute("href");
          if (control.localName === "button") control.disabled = true;
        }
        if (item.icon) control.prepend(h("ui-icon", { name: String(item.icon), size: "15" }));
        fragment.append(li);
      }
      parent.replaceChildren(fragment);
    }
    render() {
      if (!this.list) return;
      this.nav.setAttribute("aria-label", this.getAttribute("label") || "Primary navigation");
      this.nav.dataset.orientation = this.getAttribute("orientation") === "vertical" ? "vertical" : "horizontal";
      this.renderItems(this.items);
    }
    onKey(event) {
      const target = event.target.closest?.("a,button");
      if (!target) return;
      const inSubmenu = !!target.closest(".ui-navigation-menu__sublist");
      const vertical = this.getAttribute("orientation") === "vertical";
      const forward = vertical || inSubmenu ? "ArrowDown" : "ArrowRight";
      const backward = vertical || inSubmenu ? "ArrowUp" : "ArrowLeft";
      const openKey = vertical || inSubmenu ? "ArrowRight" : "ArrowDown";
      const items = [...this.nav.querySelectorAll("a[href],button:not([disabled])")].filter((item) => !item.closest("[hidden]") && item.getAttribute("aria-disabled") !== "true");
      const current = items.indexOf(target);
      if (current < 0) return;
      const focus = (index) => {
        if (!items.length) return;
        event.preventDefault();
        items[(index + items.length) % items.length]?.focus({ preventScroll: true });
      };
      if (event.key === "Escape" || event.key === "ArrowLeft" && inSubmenu) {
        const sublist = target.closest(".ui-navigation-menu__sublist");
        const trigger = sublist?.previousElementSibling;
        if (trigger) {
          event.preventDefault();
          trigger.setAttribute("aria-expanded", "false");
          sublist.hidden = true;
          trigger.focus({ preventScroll: true });
        }
      } else if (event.key === forward) focus(current + 1);
      else if (event.key === backward) focus(current - 1);
      else if (event.key === "Home") focus(0);
      else if (event.key === "End") focus(items.length - 1);
      else if (event.key === openKey) {
        const button = target.closest("button[aria-controls]");
        if (!button || button.disabled) return;
        event.preventDefault();
        const sublist = button.nextElementSibling;
        if (button.getAttribute("aria-expanded") !== "true") button.click();
        sublist?.querySelector("a[href],button:not([disabled])")?.focus({ preventScroll: true });
      }
    }
  };
  var UIShortcut = class extends HTMLElement {
    static observedAttributes = ["shortcut", "label"];
    connectedCallback() {
      this.render();
    }
    attributeChangedCallback() {
      this.render();
    }
    get shortcut() {
      return this.getAttribute("shortcut") || "";
    }
    set shortcut(value) {
      this.setAttribute("shortcut", String(value ?? ""));
    }
    render() {
      const parts = formatShortcutParts(this.shortcut);
      this.setAttribute("aria-label", this.getAttribute("label") || parts.join(" ") || "Keyboard shortcut");
      this.setAttribute("role", "img");
      this.replaceChildren(...parts.map((part) => h("kbd", { class: "ui-shortcut__key" }, part)));
      this.hidden = !parts.length;
    }
  };
  define("ui-toolbar", UIToolbar);
  define("ui-context-menu", UIContextMenu);
  define("ui-menubar", UIMenubar);
  define("ui-navigation-menu", UINavigationMenu);
  define("ui-shortcut", UIShortcut);

  // src/js/components/data-widgets.js
  var NS = "http://www.w3.org/2000/svg";
  var svgNode = (tag, attrs = {}) => {
    const node = document.createElementNS(NS, tag);
    for (const [key, value] of Object.entries(attrs)) if (value != null) node.setAttribute(key, String(value));
    return node;
  };
  var clamp2 = (value, min, max) => Math.min(max, Math.max(min, value));
  var safeLocale = (locale, options) => {
    try {
      return new Intl.DateTimeFormat(locale || void 0, options);
    } catch {
      return new Intl.DateTimeFormat(void 0, options);
    }
  };
  var UIChart = class extends HTMLElement {
    static observedAttributes = ["type", "label", "height", "locale"];
    connectedCallback() {
      this._data ||= [];
      this._series ||= [{ key: "value", label: "Value" }];
      this.render();
    }
    attributeChangedCallback() {
      if (this.isConnected) this.render();
    }
    get data() {
      return this._data.map((item) => ({ ...item }));
    }
    set data(value) {
      this._data = Array.isArray(value) ? value.filter((item) => item != null).map((item, index) => {
        if (typeof item === "number") return { label: String(index + 1), value: item };
        return { ...item, label: String(item.label ?? item.x ?? index + 1) };
      }) : [];
      this.render();
    }
    get series() {
      return this._series.map((item) => ({ ...item }));
    }
    set series(value) {
      const next = Array.isArray(value) ? value.filter((item) => item && item.key != null).map((item) => ({ key: String(item.key), label: String(item.label || item.key) })).filter((item, index, all) => all.findIndex((candidate) => candidate.key === item.key) === index) : [];
      this._series = next.length ? next : [{ key: "value", label: "Value" }];
      this.render();
    }
    get type() {
      return ["line", "bar", "area"].includes(this.getAttribute("type")) ? this.getAttribute("type") : "line";
    }
    set type(value) {
      this.setAttribute("type", value);
    }
    render() {
      if (!this.isConnected) return;
      const width = 640, height = clamp2(Number(this.getAttribute("height")) || 240, 140, 520);
      const pad2 = { top: 16, right: 16, bottom: 36, left: 44 };
      const plotW = width - pad2.left - pad2.right, plotH = height - pad2.top - pad2.bottom;
      const data = this._data || [], series = this._series || [{ key: "value", label: "Value" }];
      let min = Infinity, max = -Infinity;
      for (const row of data) for (const item of series) {
        const raw = row[item.key];
        const value = raw == null || raw === "" ? NaN : Number(raw);
        if (Number.isFinite(value)) {
          min = Math.min(min, value);
          max = Math.max(max, value);
        }
      }
      const hasValues = Number.isFinite(min) && Number.isFinite(max);
      if (!hasValues) {
        min = 0;
        max = 1;
      }
      if (this.type === "bar") {
        min = Math.min(0, min);
        max = Math.max(0, max);
      }
      if (min === max) {
        min = Math.min(0, min);
        max = max || 1;
      }
      const span = max - min || 1;
      const x = (index) => pad2.left + (data.length <= 1 ? plotW / 2 : index / (data.length - 1) * plotW);
      const y = (value) => pad2.top + (max - value) / span * plotH;
      const root = h("figure", { class: "ui-chart__figure" });
      const graphic = svgNode("svg", { class: "ui-chart__svg", viewBox: `0 0 ${width} ${height}`, role: "img", "aria-label": this.getAttribute("label") || "Data chart", focusable: "false" });
      const grid = svgNode("g", { class: "ui-chart__grid" });
      const numberFormatter = (() => {
        try {
          return new Intl.NumberFormat(this.getAttribute("locale") || void 0, { maximumFractionDigits: 1 });
        } catch {
          return new Intl.NumberFormat(void 0, { maximumFractionDigits: 1 });
        }
      })();
      for (let tick = 0; tick <= 4; tick++) {
        const value = max - span * tick / 4;
        const py = pad2.top + plotH * tick / 4;
        grid.append(svgNode("line", { x1: pad2.left, y1: py, x2: width - pad2.right, y2: py }));
        const text3 = svgNode("text", { x: pad2.left - 9, y: py + 4, "text-anchor": "end" });
        text3.textContent = numberFormatter.format(value);
        grid.append(text3);
      }
      graphic.append(grid);
      if (hasValues) {
        const sampleCount = Math.min(data.length, 240);
        const sampleIndexes = Array.from({ length: sampleCount }, (_, i) => sampleCount === 1 ? 0 : Math.round(i * (data.length - 1) / (sampleCount - 1)));
        if (this.type === "bar") {
          const groupWidth = plotW / Math.max(1, data.length);
          const barWidth = Math.max(1, Math.min(28, groupWidth * 0.72 / series.length));
          series.forEach((item, seriesIndex) => {
            const bars = svgNode("g", { class: "ui-chart__bars", "data-series": seriesIndex % 6 + 1 });
            sampleIndexes.forEach((dataIndex) => {
              const raw = data[dataIndex][item.key];
              const value = raw == null || raw === "" ? NaN : Number(raw);
              if (!Number.isFinite(value)) return;
              const zeroY = y(0), valueY = y(value);
              const offset = (seriesIndex - (series.length - 1) / 2) * barWidth;
              bars.append(svgNode("rect", { x: x(dataIndex) - barWidth / 2 + offset, y: Math.min(zeroY, valueY), width: Math.max(1, barWidth - 1), height: Math.max(1, Math.abs(zeroY - valueY)), rx: 2 }));
            });
            graphic.append(bars);
          });
        } else {
          series.forEach((item, seriesIndex) => {
            const points = sampleIndexes.map((index) => ({ index, raw: data[index][item.key] })).map((point) => ({ index: point.index, value: point.raw == null || point.raw === "" ? NaN : Number(point.raw) })).filter((point) => Number.isFinite(point.value));
            if (!points.length) return;
            const d = points.map((point, index) => (index ? "L" : "M") + x(point.index).toFixed(2) + " " + y(point.value).toFixed(2)).join(" ");
            const group = svgNode("g", { class: "ui-chart__series", "data-series": seriesIndex % 6 + 1 });
            if (this.type === "area" && seriesIndex === 0) {
              const first = points[0], last = points[points.length - 1];
              group.append(svgNode("path", { class: "ui-chart__area", d: d + ` L ${x(last.index)} ${y(min)} L ${x(first.index)} ${y(min)} Z` }));
            }
            group.append(svgNode("path", { class: "ui-chart__line", d }));
            if (sampleIndexes.length <= 36) {
              for (const point of points) group.append(svgNode("circle", { class: "ui-chart__point", cx: x(point.index), cy: y(point.value), r: 2.5 }));
            }
            graphic.append(group);
          });
        }
        const ticks = Math.min(5, data.length);
        for (let tick = 0; tick < ticks; tick++) {
          const index = Math.round(tick * (data.length - 1) / Math.max(1, ticks - 1));
          const label = svgNode("text", { class: "ui-chart__x-label", x: x(index), y: height - 10, "text-anchor": tick === 0 ? "start" : tick === ticks - 1 ? "end" : "middle" });
          label.textContent = data[index].label.slice(0, 18);
          graphic.append(label);
        }
      } else {
        const empty = svgNode("text", { class: "ui-chart__empty", x: width / 2, y: height / 2, "text-anchor": "middle" });
        empty.textContent = "No chart data";
        graphic.append(empty);
      }
      root.append(graphic);
      const table = h("table", { class: "ui-chart__data ui-sr-only" });
      const head = h("tr", {}, h("th", { scope: "col", text: "Category" }), ...series.map((item) => h("th", { scope: "col", text: item.label })));
      table.append(h("thead", {}, head));
      table.append(h("tbody", {}, ...data.map((row) => h("tr", {}, h("th", { scope: "row", text: row.label }), ...series.map((item) => h("td", { text: row[item.key] != null && row[item.key] !== "" && Number.isFinite(Number(row[item.key])) ? String(row[item.key]) : "Not available" }))))));
      root.append(table);
      this.setAttribute("role", "group");
      this.setAttribute("aria-label", this.getAttribute("label") || "Data chart");
      this.dataset.type = this.type;
      this.replaceChildren(root);
    }
  };
  define("ui-chart", UIChart);
  var localDate = (year, month, day) => {
    const date = /* @__PURE__ */ new Date(0);
    date.setHours(0, 0, 0, 0);
    date.setFullYear(year, month, day);
    return date;
  };
  var parseISO = (value) => {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ""));
    if (!match) return null;
    const date = localDate(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    return date.getFullYear() === Number(match[1]) && date.getMonth() === Number(match[2]) - 1 && date.getDate() === Number(match[3]) ? date : null;
  };
  var isValidDate = (value) => {
    if (!value || typeof value.getTime !== "function") return false;
    try {
      return Number.isFinite(value.getTime()) && typeof value.getFullYear === "function" && typeof value.getMonth === "function" && typeof value.getDate === "function";
    } catch {
      return false;
    }
  };
  var iso = (date) => String(date.getFullYear()).padStart(4, "0") + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  var monthShift = (date, amount) => {
    const year = date.getFullYear(), month = date.getMonth() + amount;
    return localDate(year, month, Math.min(date.getDate(), localDate(year, month + 1, 0).getDate()));
  };
  var UICalendar = class extends HTMLElement {
    static observedAttributes = ["value", "min", "max", "week-start", "locale", "label", "show-outside-days"];
    connectedCallback() {
      this._scope ||= createLifecycleScope();
      this._scope.listen(this, "keydown", (event) => this.onKey(event));
      this._viewDate = parseISO(this.getAttribute("value")) || this._viewDate || /* @__PURE__ */ new Date();
      this._viewDate = new Date(this._viewDate.getFullYear(), this._viewDate.getMonth(), 1);
      this.render();
    }
    disconnectedCallback() {
      this._scope?.clear();
      this._scope = null;
    }
    attributeChangedCallback(name, oldValue, value) {
      if (!this.isConnected || oldValue === value) return;
      if (!this._viewDate) return;
      if (name === "value" && parseISO(value)) this._viewDate = monthShift(parseISO(value), 0);
      this.render();
    }
    get value() {
      return this.getAttribute("value") || "";
    }
    set value(value) {
      if (value == null || value === "") this.removeAttribute("value");
      else if (parseISO(value)) this.setAttribute("value", String(value));
    }
    get viewDate() {
      return this._viewDate ? new Date(this._viewDate) : /* @__PURE__ */ new Date();
    }
    set viewDate(value) {
      const date = isValidDate(value) ? value : parseISO(value);
      if (!date || !Number.isFinite(date.getTime())) return;
      this._viewDate = new Date(date.getFullYear(), date.getMonth(), 1);
      this.render();
    }
    get min() {
      return this.getAttribute("min") || "";
    }
    get max() {
      return this.getAttribute("max") || "";
    }
    get weekStart() {
      return clamp2(Math.floor(Number(this.getAttribute("week-start")) || 0), 0, 6);
    }
    get locale() {
      return this.getAttribute("locale") || void 0;
    }
    isDisabled(date) {
      if (!isValidDate(date)) return true;
      const key = iso(date);
      const min = parseISO(this.min), max = parseISO(this.max);
      return !!(min && key < iso(min) || max && key > iso(max) || (this.disabledDates || []).includes(key));
    }
    changeMonth(amount) {
      const months = Number(amount);
      if (!Number.isInteger(months) || !Number.isFinite(months)) return false;
      this._viewDate = monthShift(this._viewDate, months);
      this.render();
      emit(this, "ui-month-change", { value: iso(this._viewDate) });
      return true;
    }
    select(date) {
      if (this.isDisabled(date)) return false;
      const selected = localDate(date.getFullYear(), date.getMonth(), date.getDate());
      const value = iso(selected);
      this._viewDate = monthShift(selected, 0);
      this.value = value;
      emit(this, "ui-input", { value, date: new Date(selected) });
      emit(this, "ui-change", { value, date: new Date(selected) });
      return true;
    }
    render() {
      if (!this.isConnected) return;
      const locale = this.locale;
      const month = this._viewDate;
      const monthLabel = safeLocale(locale, { month: "long", year: "numeric" }).format(month);
      const weekdayFormatter = safeLocale(locale, { weekday: "short" });
      const fullDateFormatter = safeLocale(locale, { dateStyle: "full" });
      const weekdays = Array.from({ length: 7 }, (_, i) => {
        const day = new Date(2024, 0, 7 + (i + this.weekStart) % 7);
        return { short: weekdayFormatter.format(day), long: safeLocale(locale, { weekday: "long" }).format(day) };
      });
      const first = new Date(month.getFullYear(), month.getMonth(), 1);
      const start = new Date(month.getFullYear(), month.getMonth(), 1 - (first.getDay() - this.weekStart + 7) % 7);
      const selected = parseISO(this.value);
      const today = /* @__PURE__ */ new Date();
      const todayKey = iso(today);
      const root = h("div", { class: "ui-calendar" });
      const header = h(
        "div",
        { class: "ui-calendar__header" },
        h("button", { type: "button", class: "ui-calendar__nav", "aria-label": "Previous month", "data-month-shift": "-1" }, h("ui-icon", { name: "chevron-left" })),
        h("h3", { class: "ui-calendar__month", "aria-live": "polite", text: monthLabel }),
        h("button", { type: "button", class: "ui-calendar__nav", "aria-label": "Next month", "data-month-shift": "1" }, h("ui-icon", { name: "chevron-right" }))
      );
      header.querySelectorAll("[data-month-shift]").forEach((button) => button.addEventListener("click", () => this.changeMonth(Number(button.dataset.monthShift))));
      const grid = h("div", { class: "ui-calendar__grid", role: "grid", "aria-label": monthLabel });
      const head = h("div", { class: "ui-calendar__week", role: "row" }, ...weekdays.map((day) => h("span", { role: "columnheader", "aria-label": day.long, text: day.short })));
      grid.append(head);
      const cells = [];
      for (let index = 0; index < 42; index++) {
        const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
        const key = iso(date);
        const outside = date.getMonth() !== month.getMonth();
        const disabled = this.isDisabled(date) || outside && !this.hasAttribute("show-outside-days");
        const current = selected && key === iso(selected);
        const day = h("button", {
          type: "button",
          class: "ui-calendar__day",
          "data-date": key,
          "aria-label": fullDateFormatter.format(date),
          "aria-current": key === todayKey ? "date" : null,
          disabled,
          tabindex: !disabled && (current || !selected && key === todayKey) ? "0" : "-1"
        }, String(date.getDate()));
        if (outside) day.classList.add("is-outside");
        if (key === todayKey) day.classList.add("is-today");
        if (current) day.classList.add("is-selected");
        day.addEventListener("click", () => {
          if (this.select(date)) this._grid?.querySelector('[data-date="' + key + '"]')?.focus({ preventScroll: true });
        });
        cells.push(h("div", { role: "gridcell", "aria-selected": String(!!current), "aria-disabled": String(!!disabled) }, day));
      }
      if (!cells.some((cell) => cell.querySelector(".ui-calendar__day").tabIndex === 0)) {
        const firstEnabled = cells.map((cell) => cell.querySelector(".ui-calendar__day")).find((button) => !button.disabled);
        if (firstEnabled) firstEnabled.tabIndex = 0;
      }
      for (let week = 0; week < 6; week++) grid.append(h("div", { class: "ui-calendar__week", role: "row" }, ...cells.slice(week * 7, week * 7 + 7)));
      root.append(header, grid);
      this.setAttribute("role", "group");
      this.setAttribute("aria-label", this.getAttribute("label") || "Calendar");
      this.replaceChildren(root);
      this._grid = grid;
    }
    onKey(event) {
      const target = event.target.closest?.("[data-date]");
      if (!target || !this._grid?.contains(target)) return;
      const date = parseISO(target.dataset.date);
      if (!date) return;
      let next = null;
      if (event.key === "ArrowRight") next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
      else if (event.key === "ArrowLeft") next = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1);
      else if (event.key === "ArrowDown") next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 7);
      else if (event.key === "ArrowUp") next = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 7);
      else if (event.key === "Home") next = new Date(date.getFullYear(), date.getMonth(), date.getDate() - (date.getDay() - this.weekStart + 7) % 7);
      else if (event.key === "End") next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + (6 - (date.getDay() - this.weekStart + 7) % 7));
      else if (event.key === "PageUp") next = monthShift(date, event.shiftKey ? -12 : -1);
      else if (event.key === "PageDown") next = monthShift(date, event.shiftKey ? 12 : 1);
      else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        if (this.select(date)) {
          const selected = this._grid?.querySelector('[data-date="' + iso(date) + '"]');
          this._grid?.querySelectorAll("[data-date]").forEach((button) => {
            button.tabIndex = button === selected ? 0 : -1;
          });
          selected?.focus({ preventScroll: true });
        }
        return;
      } else return;
      event.preventDefault();
      if (next.getMonth() !== this._viewDate.getMonth() || next.getFullYear() !== this._viewDate.getFullYear()) {
        this._viewDate = monthShift(next, 0);
        this.render();
      }
      const nextButton = [...this._grid.querySelectorAll("[data-date]")].find((button) => button.dataset.date === iso(next));
      if (nextButton && !nextButton.disabled) {
        this._grid.querySelectorAll("[data-date]").forEach((button) => {
          button.tabIndex = button === nextButton ? 0 : -1;
        });
        nextButton.focus();
      } else {
        const enabled = [...this._grid.querySelectorAll("[data-date]:not(:disabled)")];
        enabled[0]?.focus();
      }
    }
  };
  define("ui-calendar", UICalendar);
  var UIKanban = class extends HTMLElement {
    static observedAttributes = ["label", "empty-label"];
    connectedCallback() {
      this._data ||= [];
      this.setAttribute("role", "region");
      this.setAttribute("aria-label", this.getAttribute("label") || "Kanban board");
      if (!this._wired) {
        this._wired = true;
        this.addEventListener("click", (event) => this.onAction(event));
        this.addEventListener("dragstart", (event) => this.onDragStart(event));
        this.addEventListener("dragover", (event) => this.onDragOver(event));
        this.addEventListener("drop", (event) => this.onDrop(event));
      }
      this.render();
    }
    attributeChangedCallback() {
      if (this.isConnected) this.render();
    }
    get data() {
      return (this._data || []).map((column) => ({ ...column, items: column.items.map((item) => ({ ...item })) }));
    }
    set data(value) {
      if (!Array.isArray(value)) {
        this._data = [];
        this.render();
        return;
      }
      const seen = /* @__PURE__ */ new Set();
      const columnIds = /* @__PURE__ */ new Set();
      this._data = value.map((column) => {
        if (!column || column.id == null || !String(column.id).trim()) throw new TypeError("Every Kanban column requires a non-empty ID.");
        const id = String(column.id);
        if (columnIds.has(id)) throw new TypeError("Kanban column IDs must be unique.");
        columnIds.add(id);
        const items = Array.isArray(column.items) ? column.items.filter(Boolean).map((item, index) => {
          const candidate = item.id == null ? id + "-item-" + index : String(item.id);
          if (!candidate.trim()) throw new TypeError("Every Kanban card requires a non-empty ID.");
          const itemId = candidate;
          if (seen.has(itemId)) throw new TypeError("Kanban card IDs must be unique across the board.");
          seen.add(itemId);
          return { ...item, id: itemId, title: String(item.title ?? "Untitled") };
        }) : [];
        return { ...column, id, title: String(column.title ?? id), items };
      });
      this.render();
    }
    moveCard(cardId, targetColumnId, targetIndex) {
      const source = this._data.find((column) => column.items.some((item) => item.id === String(cardId)));
      const target = this._data.find((column) => column.id === String(targetColumnId));
      if (!source || !target) return false;
      const sourceIndex = source.items.findIndex((item) => item.id === String(cardId));
      const [card] = source.items.splice(sourceIndex, 1);
      const index = targetIndex == null ? target.items.length : clamp2(Math.floor(Number(targetIndex) || 0), 0, target.items.length);
      target.items.splice(index, 0, card);
      this.render();
      emit(this, "ui-move", { card, from: source.id, to: target.id, index });
      return true;
    }
    onAction(event) {
      const button = event.target.closest?.("[data-kanban-action]");
      if (!button) return;
      const card = button.closest("[data-card-id]");
      if (!card) return;
      const itemId = card.dataset.cardId;
      const column = this._data.find((entry) => entry.items.some((item) => item.id === itemId));
      if (!column) return;
      const columnIndex = this._data.indexOf(column);
      const itemIndex = column.items.findIndex((item) => item.id === itemId);
      const action = button.dataset.kanbanAction;
      if (action === "left" && columnIndex > 0) this.moveCard(itemId, this._data[columnIndex - 1].id);
      else if (action === "right" && columnIndex < this._data.length - 1) this.moveCard(itemId, this._data[columnIndex + 1].id);
      else if (action === "up" && itemIndex > 0) this.moveCard(itemId, column.id, itemIndex - 1);
      else if (action === "down" && itemIndex < column.items.length - 1) this.moveCard(itemId, column.id, itemIndex + 1);
      const movedCard = [...this.querySelectorAll("[data-card-id]")].find((element) => element.dataset.cardId === itemId);
      const preferredAction = { left: "right", right: "left", up: "down", down: "up" }[action];
      const controls = [...movedCard?.querySelectorAll("[data-kanban-action]") || []];
      const focusTarget = controls.find((control) => control.dataset.kanbanAction === preferredAction && !control.disabled) || controls.find((control) => !control.disabled) || movedCard;
      focusTarget?.focus?.({ preventScroll: true });
    }
    onDragStart(event) {
      const card = event.target.closest?.("[data-card-id]");
      if (!card || !event.dataTransfer) return;
      event.dataTransfer.setData("text/plain", card.dataset.cardId);
      event.dataTransfer.effectAllowed = "move";
    }
    onDragOver(event) {
      if (event.target.closest?.(".ui-kanban__list")) {
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
      }
    }
    onDrop(event) {
      const list = event.target.closest?.(".ui-kanban__list");
      if (!list) return;
      event.preventDefault();
      const cardId = event.dataTransfer?.getData("text/plain");
      if (!cardId) return;
      const before = event.target.closest?.("[data-card-id]");
      if (before?.dataset.cardId === cardId) return;
      const cards = [...list.querySelectorAll(":scope > [data-card-id]")];
      let index = before ? cards.indexOf(before) : cards.length;
      const source = this._data.find((column) => column.items.some((item) => item.id === cardId));
      if (source?.id === list.dataset.columnId) {
        const sourceIndex = source.items.findIndex((item) => item.id === cardId);
        if (sourceIndex >= 0 && sourceIndex < index) index--;
      }
      this.moveCard(cardId, list.dataset.columnId, index < 0 ? cards.length : index);
    }
    render() {
      if (!this.isConnected) return;
      const columns = this._data || [];
      const board = h("div", { class: "ui-kanban__board" });
      for (const column of columns) {
        const list = h("div", { class: "ui-kanban__list", role: "list", "aria-label": column.title, "data-column-id": column.id });
        const heading = h(
          "header",
          { class: "ui-kanban__column-head" },
          h("h3", { text: column.title }),
          h("span", { class: "ui-kanban__count", text: String(column.items.length) })
        );
        for (const item of column.items) {
          const card = h("article", { class: "ui-kanban__card", role: "listitem", draggable: "true", "data-card-id": item.id });
          card.append(h("h4", { text: item.title }));
          if (item.description) card.append(h("p", { text: String(item.description) }));
          const actions = h("div", { class: "ui-kanban__actions", role: "group", "aria-label": "Move " + item.title });
          const columnIndex = columns.indexOf(column), itemIndex = column.items.indexOf(item);
          const controls = [
            ["up", "Move up", itemIndex === 0],
            ["down", "Move down", itemIndex === column.items.length - 1],
            ["left", "Move to previous column", columnIndex === 0],
            ["right", "Move to next column", columnIndex === columns.length - 1]
          ];
          for (const [action, label, disabled] of controls) {
            actions.append(h("ui-button", { size: "sm", variant: "subtle", icon: { up: "chevron-up", down: "chevron-down", left: "chevron-left", right: "chevron-right" }[action], label, "aria-label": label + ": " + item.title, "data-kanban-action": action, disabled }));
          }
          card.append(actions);
          list.append(card);
        }
        board.append(h(
          "section",
          { class: "ui-kanban__column", role: "group", "aria-label": column.title },
          heading,
          list,
          !column.items.length ? h("p", { class: "ui-kanban__empty", role: "status", text: this.getAttribute("empty-label") || "No cards" }) : null
        ));
      }
      if (!columns.length) board.append(h("p", { class: "ui-kanban__empty-board", role: "status", text: this.getAttribute("empty-label") || "No columns" }));
      this.setAttribute("aria-label", this.getAttribute("label") || "Kanban board");
      this.replaceChildren(board);
    }
  };
  define("ui-kanban", UIKanban);

  // src/js/components/data-visualization.js
  var numberAttr = (element, name, fallback) => {
    const value = Number(element.getAttribute(name));
    return Number.isFinite(value) ? value : fallback;
  };
  var clamp3 = (value, min, max) => Math.min(max, Math.max(min, value));
  var UIProgressRing = class extends HTMLElement {
    static observedAttributes = ["value", "max", "label", "show-value", "size", "thickness"];
    connectedCallback() {
      if (this.track) return;
      this.track = h("span", { class: "ui-progress-ring__track", "aria-hidden": "true" });
      this.valueNode = h("span", { class: "ui-progress-ring__value" });
      this.track.append(this.valueNode);
      this.caption = h("span", { class: "ui-progress-ring__label" });
      this.replaceChildren(this.track, this.caption);
      this.sync();
    }
    attributeChangedCallback() {
      this.sync();
    }
    get value() {
      return numberAttr(this, "value", 0);
    }
    set value(value) {
      this.setAttribute("value", String(value));
    }
    get max() {
      return Math.max(1e-6, numberAttr(this, "max", 100));
    }
    set max(value) {
      this.setAttribute("max", String(value));
    }
    sync() {
      if (!this.track) return;
      const max = this.max, value = clamp3(this.value, 0, max);
      const percent = value / max * 100;
      const label = this.getAttribute("label") || "Progress";
      const size = clamp3(numberAttr(this, "size", 64), 28, 240);
      const thickness = clamp3(numberAttr(this, "thickness", 6), 2, size / 3);
      this.style.setProperty("--ui-progress-size", size + "px");
      this.style.setProperty("--ui-progress-thickness", thickness + "px");
      this.track.style.setProperty("--ui-progress-value", percent + "%");
      this.setAttribute("role", "progressbar");
      this.setAttribute("aria-label", label);
      this.setAttribute("aria-valuemin", "0");
      this.setAttribute("aria-valuemax", String(max));
      this.setAttribute("aria-valuenow", String(value));
      this.valueNode.textContent = this.hasAttribute("show-value") ? Math.round(percent) + "%" : "";
      this.valueNode.hidden = !this.hasAttribute("show-value");
      this.caption.textContent = label;
      this.caption.hidden = !this.hasAttribute("label");
    }
  };
  define("ui-progress-ring", UIProgressRing);
  var UISparkline = class extends HTMLElement {
    static observedAttributes = ["label", "min", "max", "stroke-width"];
    connectedCallback() {
      if (this.svg) return;
      this.svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      this.svg.setAttribute("class", "ui-sparkline__svg");
      this.svg.setAttribute("viewBox", "0 0 100 32");
      this.svg.setAttribute("preserveAspectRatio", "none");
      this.svg.setAttribute("aria-hidden", "true");
      this.line = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
      this.line.setAttribute("class", "ui-sparkline__line");
      this.line.setAttribute("fill", "none");
      this.svg.append(this.line);
      this.replaceChildren(this.svg);
      this.sync();
    }
    attributeChangedCallback() {
      this.sync();
    }
    get values() {
      return [...this._values || []];
    }
    set values(input) {
      this._values = Array.isArray(input) ? input.map(Number).filter(Number.isFinite) : [];
      this.sync();
    }
    sync() {
      if (!this.svg) return;
      const values = this.values;
      const minAttr = this.hasAttribute("min") ? numberAttr(this, "min", 0) : values.length ? Math.min(...values) : 0;
      const maxAttr = this.hasAttribute("max") ? numberAttr(this, "max", 1) : values.length ? Math.max(...values) : 1;
      const min = Math.min(minAttr, maxAttr);
      const max = Math.max(maxAttr, min + 1e-6);
      const points = values.map((value, index) => {
        const x = values.length < 2 ? 50 : index / (values.length - 1) * 96 + 2;
        const y = 28 - (clamp3(value, min, max) - min) / (max - min) * 24;
        return x.toFixed(2) + "," + y.toFixed(2);
      }).join(" ");
      this.line.setAttribute("points", points);
      this.line.setAttribute("stroke-width", String(clamp3(numberAttr(this, "stroke-width", 2), 1, 5)));
      const label = this.getAttribute("label") || "Trend";
      this.setAttribute("role", "img");
      this.setAttribute("aria-label", values.length ? label + ": " + values.join(", ") : label + ": no data");
    }
  };
  define("ui-sparkline", UISparkline);
  var UIStatCard = class extends HTMLElement {
    static observedAttributes = ["label", "value", "description", "trend", "trend-label"];
    connectedCallback() {
      if (this.content) return;
      this.content = h("div", { class: "ui-stat-card__content" });
      this.labelNode = h("span", { class: "ui-stat-card__label" });
      this.valueNode = h("strong", { class: "ui-stat-card__value" });
      this.descriptionNode = h("span", { class: "ui-stat-card__description" });
      this.trendNode = h("span", { class: "ui-stat-card__trend" });
      this.content.append(this.labelNode, this.valueNode, this.descriptionNode);
      this.replaceChildren(this.content, this.trendNode);
      this.sync();
    }
    attributeChangedCallback() {
      this.sync();
    }
    get value() {
      return this.getAttribute("value") || "";
    }
    set value(value) {
      this.setAttribute("value", String(value ?? ""));
    }
    sync() {
      if (!this.content) return;
      this.labelNode.textContent = this.getAttribute("label") || "";
      this.valueNode.textContent = this.value;
      this.descriptionNode.textContent = this.getAttribute("description") || "";
      this.descriptionNode.hidden = !this.descriptionNode.textContent;
      const trend = this.getAttribute("trend"), trendLabel = this.getAttribute("trend-label") || "";
      this.trendNode.textContent = [trendLabel, trend].filter(Boolean).join(" ");
      this.trendNode.hidden = !this.trendNode.textContent;
      this.trendNode.dataset.direction = trend === "up" || trend === "down" ? trend : "neutral";
    }
  };
  define("ui-stat-card", UIStatCard);

  // src/js/components/advanced-data.js
  var attr = (el, key, fallback = "") => el.getAttribute(key) ?? fallback;
  var hiddenField2 = (name, value = "") => h("input", { type: "hidden", id: uid("ui-data-value"), name: name || "", value: String(value ?? "") });
  var clamp4 = (value, min, max) => Math.min(max, Math.max(min, Number.isFinite(Number(value)) ? Number(value) : min));
  var normalizePageSize = (value) => {
    if (value == null || String(value).trim() === "") return 10;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? clamp4(parsed, 1, 500) : 10;
  };
  var isTreeText = (value) => typeof value === "string" && value.trim() !== "" && !/^(null|undefined)$/i.test(value.trim()) || typeof value === "number" && Number.isFinite(value);
  var normalizeTreeNodes = (nodes, parentPath = "root", ancestors = /* @__PURE__ */ new WeakSet(), usedIds = /* @__PURE__ */ new Set(), depth = 0) => {
    if (!Array.isArray(nodes) || depth >= 100) return [];
    return nodes.flatMap((source, index) => {
      if (!source || typeof source !== "object" || Array.isArray(source) || ancestors.has(source)) return [];
      ancestors.add(source);
      const path = parentPath + "-" + (index + 1);
      const suppliedId = isTreeText(source.id) ? String(source.id).trim() : "";
      const baseId = suppliedId && suppliedId.toLowerCase() !== "null" && suppliedId.toLowerCase() !== "undefined" ? suppliedId : "tree-" + path;
      let id = baseId;
      let suffix = 2;
      while (usedIds.has(id)) id = baseId + "-" + suffix++;
      usedIds.add(id);
      const labelValue = [source.label, source.name, source.title, source.value].find(isTreeText);
      const label = labelValue === void 0 ? id : String(labelValue).trim();
      const children = normalizeTreeNodes(source.children, path, ancestors, usedIds, depth + 1);
      ancestors.delete(source);
      const { children: ignoredChildren, ...fields } = source;
      return [{ ...fields, id, label, children }];
    });
  };
  var UIDataTable = class extends HTMLElement {
    static observedAttributes = ["page-size", "page", "sortable", "filterable", "selectable", "empty-label", "row-key"];
    connectedCallback() {
      if (this.table) return;
      this._data = this._data || [];
      this._columns = this._columns || [];
      this.validateRowKeys(this._data);
      this._page = Math.max(1, Number(attr(this, "page", "1")) || 1);
      this._pageSize = normalizePageSize(this.getAttribute("page-size"));
      this._filter = "";
      this._sort = null;
      this._visible = /* @__PURE__ */ new Set();
      this._selected = /* @__PURE__ */ new Set();
      this.toolbar = h("div", { class: "ui-table-toolbar" });
      this.filterInput = h("ui-input", { class: "ui-table-filter", placeholder: "Filter rows", label: "Filter rows", icon: "search" });
      this.filterInput.addEventListener("ui-input", () => this.setFilter(this.filterInput.value));
      this.toolbar.append(this.filterInput);
      this.columnMenu = h("ui-popover", { class: "ui-table-columns", placement: "bottom-end" });
      const trigger = h("ui-button", { slot: "trigger", variant: "secondary", size: "sm", icon: "panel-left" }, "Columns");
      this.columnMenu.append(trigger);
      this.columnOptions = h("div", { class: "ui-table-column-options" });
      this.columnMenu.append(this.columnOptions);
      this.toolbar.append(this.columnMenu);
      this.table = h("table", { class: "ui-data-table-native" });
      this.thead = h("thead");
      this.tbody = h("tbody");
      this.table.append(this.thead, this.tbody);
      this.footer = h("div", { class: "ui-table-footer" });
      this.summary = h("span", { class: "ui-table-summary", "aria-live": "polite" });
      this.pagination = h("div", { class: "ui-table-pagination" });
      this.footer.append(this.summary, this.pagination);
      this.replaceChildren(this.toolbar, this.table, this.footer);
      this.syncControls();
      this.render();
    }
    attributeChangedCallback(name) {
      if (!this.table) return;
      if (name === "row-key") {
        this.validateRowKeys(this._data);
        this._selected.clear();
      }
      if (name === "page-size") this._pageSize = normalizePageSize(this.getAttribute("page-size"));
      if (name === "page") this._page = Math.max(1, Number(attr(this, "page", "1")) || 1);
      this.syncControls();
      this.render();
    }
    get data() {
      return this._data || [];
    }
    get rowKey() {
      return attr(this, "row-key", "").trim();
    }
    validateRowKeys(rows, keyName = this.rowKey) {
      if (!keyName) return true;
      const keys = /* @__PURE__ */ new Set();
      for (const row of rows) {
        const key = row?.[keyName];
        if (key == null || String(key).trim() === "") throw new TypeError('Every row needs a non-empty value for row-key="' + keyName + '".');
        const identity = "key:" + String(key);
        if (keys.has(identity)) throw new TypeError("Data table row keys must be unique.");
        keys.add(identity);
      }
      return true;
    }
    _rowIdentity(row, index) {
      const value = this.rowKey ? row?.[this.rowKey] : null;
      return value == null || value === "" ? "index:" + index : "key:" + String(value);
    }
    set data(value) {
      const next = Array.isArray(value) ? value.slice() : [];
      this.validateRowKeys(next);
      this._selected = this._selected || /* @__PURE__ */ new Set();
      this._data = next;
      this._page = 1;
      if (this.rowKey) {
        const valid = new Set(this._data.map((row, index) => this._rowIdentity(row, index)));
        this._selected = new Set([...this._selected].filter((key) => valid.has(key)));
      } else this._selected.clear();
      this.render();
    }
    get columns() {
      return this._columns || [];
    }
    set columns(value) {
      const next = Array.isArray(value) ? value.map((column) => ({ ...column, key: String(column?.key ?? "").trim() })) : [];
      const keys = /* @__PURE__ */ new Set();
      for (const column of next) {
        if (!column.key || keys.has(column.key)) throw new TypeError("Data table columns need unique, non-empty keys.");
        keys.add(column.key);
      }
      this._columns = next;
      if (this._sort && !keys.has(this._sort.key)) this._sort = null;
      this._visible = new Set(this._columns.map((column) => column.key));
      this.render();
    }
    get page() {
      return this._page || 1;
    }
    get pageSize() {
      return this._pageSize || 10;
    }
    get selectedRows() {
      return this.data.filter((row, index) => this._selected.has(this._rowIdentity(row, index)));
    }
    get filteredRows() {
      const query = this._filter.trim().toLowerCase();
      const rows = this.data.map((row, index) => ({ row, index })).filter(({ row }) => {
        if (!query) return true;
        return this.columns.some((column) => String(row?.[column.key] ?? "").toLowerCase().includes(query));
      });
      if (this._sort) {
        const column = this.columns.find((item) => item.key === this._sort.key);
        const direction = this._sort.direction === "desc" ? -1 : 1;
        const valueFor = (row) => column?.sortValue ? column.sortValue(row) : row?.[this._sort.key];
        const compare = (left, right) => {
          if (left === right) return 0;
          if (left == null) return 1;
          if (right == null) return -1;
          if (left instanceof Date || right instanceof Date) {
            const a = left instanceof Date ? left.getTime() : new Date(left).getTime();
            const b = right instanceof Date ? right.getTime() : new Date(right).getTime();
            if (Number.isFinite(a) && Number.isFinite(b)) return a - b;
          }
          if (typeof left === "number" && typeof right === "number") return left - right;
          if (typeof left === "boolean" && typeof right === "boolean") return Number(left) - Number(right);
          return String(left).localeCompare(String(right), void 0, { numeric: true, sensitivity: "base" });
        };
        rows.sort((a, b) => {
          const left = valueFor(a.row), right = valueFor(b.row);
          if (left == null || right == null) {
            if (left == null && right == null) return a.index - b.index;
            return left == null ? 1 : -1;
          }
          const result = compare(left, right);
          return result ? result * direction : a.index - b.index;
        });
      }
      return rows;
    }
    setFilter(query) {
      this._filter = String(query ?? "");
      this._page = 1;
      this.render();
    }
    go(page) {
      const previousPage = this._page;
      const pages = Math.max(1, Math.ceil(this.filteredRows.length / this.pageSize));
      this._page = clamp4(Math.floor(Number(page) || 1), 1, pages);
      this.setAttribute("page", String(this._page));
      this.render();
      emit(this, "ui-page", { page: this._page, pageSize: this.pageSize, previousPage });
    }
    setColumnVisible(key, visible) {
      const name = String(key);
      if (!this.columns.some((column) => column.key === name)) return false;
      if (!visible && this._visible.has(name) && this._visible.size <= 1) {
        emit(this, "ui-invalid", { reason: "last-visible-column", key: name });
        this.render();
        return false;
      }
      if (visible) this._visible.add(name);
      else this._visible.delete(name);
      this.render();
      return true;
    }
    syncControls() {
      if (this.filterInput) this.filterInput.hidden = !bool(this, "filterable");
      if (this.columnMenu) this.columnMenu.hidden = !this.columns.length;
    }
    render() {
      if (!this.table) return;
      this.syncControls();
      this.columnOptions.replaceChildren(...this.columns.map((column) => {
        const checkbox = h("ui-checkbox", {
          class: "ui-table-column-option",
          checked: this._visible.has(column.key),
          label: column.label || column.key
        });
        checkbox.addEventListener("ui-change", (event) => this.setColumnVisible(column.key, event.detail.checked));
        return checkbox;
      }));
      const columns = this.columns.filter((column) => this._visible.has(column.key));
      const headCells = [];
      if (bool(this, "selectable")) headCells.push(h("th", { scope: "col", class: "ui-table-select-cell" }, h("span", { class: "ui-sr-only", text: "Select rows" })));
      columns.forEach((column) => {
        const th = h("th", { scope: "col", "aria-sort": this._sort?.key === column.key ? this._sort.direction === "asc" ? "ascending" : "descending" : "none" });
        const sortable = bool(this, "sortable") || column.sortable;
        if (sortable) {
          const button = h("button", { type: "button", class: "ui-table-sort" }, h("span", { text: column.label || column.key }), h("ui-icon", { name: this._sort?.key === column.key ? this._sort.direction === "asc" ? "arrow-up" : "arrow-down" : "arrow-up", size: "13" }));
          button.addEventListener("click", () => {
            const direction = this._sort?.key === column.key && this._sort.direction === "asc" ? "desc" : "asc";
            this._sort = { key: column.key, direction };
            emit(this, "ui-sort", { key: column.key, direction });
            this.render();
          });
          th.append(button);
        } else th.textContent = column.label || column.key;
        headCells.push(th);
      });
      this.thead.replaceChildren(h("tr", {}, ...headCells));
      const rows = this.filteredRows;
      const pages = Math.max(1, Math.ceil(rows.length / this.pageSize));
      this._page = clamp4(this._page, 1, pages);
      const start = (this._page - 1) * this.pageSize;
      const visibleRows = rows.slice(start, start + this.pageSize);
      this.tbody.replaceChildren();
      if (!visibleRows.length) {
        const empty = h("tr", { class: "ui-table-empty" }, h("td", { colSpan: Math.max(1, columns.length + (bool(this, "selectable") ? 1 : 0)) }, attr(this, "empty-label", "No records found")));
        this.tbody.append(empty);
      } else visibleRows.forEach(({ row, index }) => {
        const cells = [];
        const rowIdentity = this._rowIdentity(row, index);
        if (bool(this, "selectable")) {
          const checkbox = h("ui-checkbox", {
            class: "ui-table-row-checkbox",
            checked: this._selected.has(rowIdentity),
            label: "Select row " + (index + 1)
          });
          checkbox.addEventListener("ui-change", (event) => {
            event.detail.checked ? this._selected.add(rowIdentity) : this._selected.delete(rowIdentity);
            emit(this, "ui-selection-change", { rows: this.selectedRows });
          });
          cells.push(h("td", { class: "ui-table-select-cell" }, checkbox));
        }
        columns.forEach((column) => {
          const td = h("td");
          const value = row?.[column.key];
          const rendered = typeof column.format === "function" ? column.format(value, row) : value;
          if (rendered?.nodeType) td.append(rendered);
          else td.textContent = rendered == null ? "" : String(rendered);
          cells.push(td);
        });
        this.tbody.append(h("tr", {}, ...cells));
      });
      this.summary.textContent = rows.length ? start + 1 + "\u2013" + Math.min(start + this.pageSize, rows.length) + " of " + rows.length : "0 records";
      this.pagination.replaceChildren();
      const prev = h("ui-button", { size: "sm", variant: "subtle", icon: "chevron-left", label: "Previous page", disabled: this._page <= 1 });
      const next = h("ui-button", { size: "sm", variant: "subtle", icon: "chevron-right", label: "Next page", disabled: this._page >= pages });
      prev.addEventListener("click", () => this.go(this._page - 1));
      next.addEventListener("click", () => this.go(this._page + 1));
      this.pagination.append(prev, h("span", { class: "ui-table-page-count", text: this._page + " / " + pages }), next);
    }
  };
  define("ui-data-table", UIDataTable);
  var UITreeView = class extends HTMLElement {
    static observedAttributes = ["selectable", "multiple", "drag-drop", "label", "max-visible-nodes"];
    connectedCallback() {
      if (this.root) return;
      this._data = this._data || [];
      this._expanded = this._expanded || [];
      this._value = this._value || [];
      this.root = h("div", { class: "ui-tree-root", role: "tree", "aria-label": attr(this, "label", "Tree") });
      this.replaceChildren(this.root);
      this.render();
    }
    attributeChangedCallback() {
      if (this.root) this.render();
    }
    get data() {
      return this._data || [];
    }
    set data(value) {
      this._data = normalizeTreeNodes(value);
      this.render();
    }
    get expanded() {
      return [...this._expanded || []];
    }
    set expanded(value) {
      this._expanded = Array.isArray(value) ? value.map(String) : [];
      this.render();
    }
    get value() {
      return [...this._value || []];
    }
    set value(value) {
      this._value = Array.isArray(value) ? value.map(String) : value == null || value === "" ? [] : [String(value)];
      this.render();
    }
    find(id) {
      const target = String(id);
      const walk = (nodes, parent = null) => {
        for (const node of nodes) {
          if (String(node.id) === target) return { node, parent, siblings: nodes };
          const found = walk(node.children || [], node);
          if (found) return found;
        }
        return null;
      };
      return walk(this.data);
    }
    get maxVisibleNodes() {
      return clamp4(Number(attr(this, "max-visible-nodes", "5000")) || 5e3, 1, 1e5);
    }
    visibleNodes() {
      const rows = [], limit = this.maxVisibleNodes;
      const walk = (nodes, parent = null, depth = 1) => {
        for (let index = 0; index < nodes.length && rows.length < limit; index++) {
          const node = nodes[index];
          rows.push({ node, parent, siblings: nodes, depth, index });
          if ((node.children || []).length && this.expanded.includes(String(node.id))) walk(node.children, node, depth + 1);
        }
      };
      walk(this.data);
      return rows;
    }
    toggle(id) {
      const key = String(id);
      const next = new Set(this.expanded);
      next.has(key) ? next.delete(key) : next.add(key);
      this.expanded = [...next];
      emit(this, "ui-expand", { id: key, expanded: next.has(key) });
    }
    select(id) {
      const found = this.find(id);
      if (!found || found.node.disabled || !bool(this, "selectable")) return false;
      const key = String(id), selected = new Set(this.value);
      if (bool(this, "multiple")) selected.has(key) ? selected.delete(key) : selected.add(key);
      else {
        selected.clear();
        selected.add(key);
      }
      this.value = [...selected];
      emit(this, "ui-change", { value: this.value, node: found.node });
      emit(this, "ui-selection-change", { value: this.value, node: found.node });
      return true;
    }
    move(sourceId, targetId) {
      if (!bool(this, "drag-drop")) return false;
      const source = this.find(sourceId), target = this.find(targetId);
      if (!source || !target || source.node.disabled || target.node.disabled || String(sourceId) === String(targetId)) return false;
      const descendant = (node, id) => (node.children || []).some((child) => String(child.id) === String(id) || descendant(child, id));
      if (descendant(source.node, targetId)) return false;
      const at = source.siblings.indexOf(source.node);
      if (at < 0) return false;
      source.siblings.splice(at, 1);
      if (!Array.isArray(target.node.children)) target.node.children = [];
      target.node.children.push(source.node);
      this.expanded = [.../* @__PURE__ */ new Set([...this.expanded, String(targetId)])];
      this.render();
      emit(this, "ui-move", { source: source.node, target: target.node });
      return true;
    }
    renderNode(node, depth, budget = { count: 0, limit: this.maxVisibleNodes, truncated: false }) {
      if (budget.count >= budget.limit) {
        budget.truncated = true;
        return null;
      }
      budget.count++;
      const id = String(node.id);
      const children = Array.isArray(node.children) ? node.children : [];
      const expanded = this.expanded.includes(id);
      const row = h("div", { class: "ui-tree-row", role: "treeitem", "data-node-id": id, "data-tree-id": id, "aria-level": String(depth), "aria-selected": bool(this, "selectable") ? String(this.value.includes(id)) : null, "aria-expanded": children.length ? String(expanded) : null, "aria-disabled": String(!!node.disabled), tabindex: "-1", draggable: bool(this, "drag-drop") && !node.disabled ? "true" : null });
      row.style.paddingLeft = 4 + (depth - 1) * 18 + "px";
      row.addEventListener("focus", () => {
        this._activeId = id;
        this.root?.querySelectorAll('[role="treeitem"]').forEach((item) => {
          item.tabIndex = item === row ? 0 : -1;
        });
      });
      if (children.length) {
        const toggle = h("button", { type: "button", class: "ui-tree-toggle", tabindex: "-1", "aria-label": (expanded ? "Collapse " : "Expand ") + node.label }, h("ui-icon", { name: expanded ? "chevron-down" : "chevron-right", size: "13" }));
        toggle.addEventListener("click", () => this.toggle(id));
        row.append(toggle);
      } else row.append(h("span", { class: "ui-tree-indent" }));
      const select = h("button", { type: "button", class: "ui-tree-select", tabindex: "-1", disabled: !!node.disabled });
      if (node.icon) select.append(h("ui-icon", { name: node.icon, size: "15" }));
      select.append(h("span", { text: node.label }));
      if (node.count != null && !(typeof node.count === "string" && /^(?:null|undefined)$/i.test(node.count.trim()))) {
        select.append(h("span", { class: "ui-tree-count", text: node.count }));
      }
      select.addEventListener("click", () => {
        if (bool(this, "selectable")) this.select(id);
        else if (children.length) this.toggle(id);
      });
      row.append(select);
      row.addEventListener("keydown", (event) => this.onKey(event, id));
      if (bool(this, "drag-drop")) {
        row.addEventListener("dragstart", (event) => {
          event.dataTransfer?.setData("text/plain", id);
          if (event.dataTransfer) event.dataTransfer.effectAllowed = "move";
        });
        row.addEventListener("dragover", (event) => {
          event.preventDefault();
          row.classList.add("is-drop-target");
        });
        row.addEventListener("dragleave", () => row.classList.remove("is-drop-target"));
        row.addEventListener("drop", (event) => {
          event.preventDefault();
          row.classList.remove("is-drop-target");
          this.move(event.dataTransfer?.getData("text/plain"), id);
        });
      }
      const wrap = h("div", { class: "ui-tree-node" }, row);
      if (children.length && expanded) {
        const rendered = [];
        for (const child of children) {
          if (budget.count >= budget.limit) {
            budget.truncated = true;
            break;
          }
          const element = this.renderNode(child, depth + 1, budget);
          if (element) rendered.push(element);
        }
        if (budget.truncated) rendered.push(h("div", {
          class: "ui-tree-limit",
          role: "treeitem",
          "aria-level": String(depth + 1),
          "aria-disabled": "true",
          tabindex: "-1",
          text: "Visible item limit reached. Collapse branches to reduce the expanded tree."
        }));
        wrap.append(h("div", { class: "ui-tree-children", role: "group" }, ...rendered));
      }
      return wrap;
    }
    onKey(event, id) {
      const rows = this.visibleNodes();
      const current = rows.findIndex((item2) => String(item2.node.id) === id);
      const focusId = (targetId) => {
        const target = [...this.root.querySelectorAll("[data-node-id]")].find((item2) => item2.dataset.nodeId === String(targetId));
        if (!target) return false;
        this._activeId = String(targetId);
        this.root.querySelectorAll('[role="treeitem"]').forEach((item2) => {
          item2.tabIndex = item2 === target ? 0 : -1;
        });
        target.focus();
        return true;
      };
      const item = this.find(id);
      const children = item?.node.children || [];
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const next = clamp4(current + (event.key === "ArrowDown" ? 1 : -1), 0, rows.length - 1);
        focusId(rows[next]?.node.id);
      } else if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        focusId(rows[event.key === "Home" ? 0 : rows.length - 1]?.node.id);
      } else if (event.key === "ArrowRight" && children.length) {
        event.preventDefault();
        if (!this.expanded.includes(id)) {
          this.toggle(id);
          focusId(id);
        } else {
          focusId(children[0].id);
        }
      } else if (event.key === "ArrowLeft") {
        if (children.length && this.expanded.includes(id)) {
          event.preventDefault();
          this.toggle(id);
          focusId(id);
        } else if (item?.parent) {
          event.preventDefault();
          focusId(item.parent.id);
        }
      } else if (event.key === " ") {
        if (bool(this, "selectable")) {
          event.preventDefault();
          this.select(id);
          focusId(id);
        }
      } else if (event.key === "Enter") {
        event.preventDefault();
        if (children.length && !bool(this, "selectable")) this.toggle(id);
        else emit(this, "ui-activate", { id, node: item?.node || null });
        focusId(id);
      }
    }
    render() {
      if (!this.root) return;
      this.root.setAttribute("aria-label", attr(this, "label", "Tree"));
      if (bool(this, "selectable") && bool(this, "multiple")) this.root.setAttribute("aria-multiselectable", "true");
      else this.root.removeAttribute("aria-multiselectable");
      const budget = { count: 0, limit: this.maxVisibleNodes, truncated: false };
      const rendered = [];
      for (const node of this.data) {
        if (budget.count >= budget.limit) {
          budget.truncated = true;
          break;
        }
        const element = this.renderNode(node, 1, budget);
        if (element) rendered.push(element);
      }
      if (budget.truncated && !rendered.some((element) => element.querySelector?.(".ui-tree-limit"))) {
        rendered.push(h("div", {
          class: "ui-tree-limit",
          role: "treeitem",
          "aria-level": "1",
          "aria-disabled": "true",
          tabindex: "-1",
          text: "Visible item limit reached. Collapse branches to reduce the expanded tree."
        }));
      }
      this.root.replaceChildren(...rendered);
      const rows = [...this.root.querySelectorAll('[role="treeitem"]')];
      const active = rows.find((item) => item.dataset.nodeId === this._activeId) || rows[0];
      rows.forEach((item) => {
        item.tabIndex = item === active ? 0 : -1;
      });
      if (active) this._activeId = active.dataset.nodeId;
    }
    focus(options) {
      const selected = new Set(this.value);
      let selectedEntry = null;
      const findSelected = (nodes) => {
        for (const node of nodes) {
          if (selected.has(String(node.id))) return { node, parent: null };
          const child = findSelected(node.children || []);
          if (child) return { node: child.node, parent: child.parent || node };
        }
        return null;
      };
      selectedEntry = findSelected(this.data);
      if (selectedEntry) {
        const ancestors = [];
        let parent = selectedEntry.parent;
        let depth = 0;
        while (parent && depth++ < 100) {
          const id = String(parent.id);
          ancestors.push(id);
          parent = this.find(id)?.parent || null;
        }
        const expanded = new Set(this.expanded);
        const before = expanded.size;
        ancestors.forEach((id) => expanded.add(id));
        if (expanded.size !== before) this.expanded = [...expanded];
      }
      const rows = [...this.root?.querySelectorAll("[data-node-id]") || []];
      const target = rows.find((item) => selected.has(item.dataset.nodeId)) || rows.find((item) => item.dataset.nodeId === this._activeId) || this.root?.querySelector('[role="treeitem"]');
      if (target) {
        this._activeId = target.dataset.nodeId;
        rows.forEach((item) => {
          item.tabIndex = item === target ? 0 : -1;
        });
        target.focus(options);
      }
    }
  };
  define("ui-tree-view", UITreeView);
  var UISplitPanel = class extends HTMLElement {
    static observedAttributes = ["direction", "sizes", "min-size", "max-size", "storage-key", "disabled", "collapse-at"];
    connectedCallback() {
      if (this.start) {
        this.observeCollapse();
        this.sync();
        return;
      }
      this._resizeCleanup = null;
      this._collapsed = false;
      const sizes = attr(this, "sizes", "50,50").split(",").map(Number);
      this._ratio = clamp4(sizes[0] || 50, this.minSize, this.maxSize);
      const key = attr(this, "storage-key");
      if (key) {
        try {
          const stored = localStorage.getItem("omorphia:split:" + key);
          if (stored !== null && stored.trim() !== "") {
            const saved = Number(stored);
            if (Number.isFinite(saved)) this._ratio = clamp4(saved, this.minSize, this.maxSize);
          }
        } catch {
        }
      }
      const slotted = [...this.children];
      this.start = h("div", { class: "ui-split-start" }, ...slotted.filter((node) => node.getAttribute("slot") === "start"));
      this.end = h("div", { class: "ui-split-end" }, ...slotted.filter((node) => node.getAttribute("slot") === "end"));
      this.separator = h("div", { class: "ui-split-separator", role: "separator", tabindex: bool(this, "disabled") ? "-1" : "0", "aria-label": "Resize panels", "aria-valuemin": String(this.minSize), "aria-valuemax": String(this.maxSize), "aria-orientation": this.vertical ? "horizontal" : "vertical" });
      this.replaceChildren(this.start, this.separator, this.end);
      this.separator.addEventListener("pointerdown", (event) => this.startResize(event));
      this.separator.addEventListener("keydown", (event) => this.onKey(event));
      this.observeCollapse();
      this.sync();
    }
    attributeChangedCallback(name) {
      if (!this.start) return;
      if (name === "collapse-at") this.observeCollapse();
      this.sync();
    }
    get vertical() {
      return attr(this, "direction", "horizontal") === "vertical";
    }
    get layoutVertical() {
      return this.vertical || !!this._collapsed;
    }
    observeCollapse() {
      this._collapseObserver?.disconnect();
      this._collapseObserver = null;
      if (this._onCollapseResize) {
        this.ownerDocument.defaultView?.removeEventListener("resize", this._onCollapseResize);
        this._onCollapseResize = null;
      }
      const view = this.ownerDocument.defaultView;
      const threshold = Number(attr(this, "collapse-at", "0"));
      if (!Number.isFinite(threshold) || threshold <= 0) {
        this._updateCollapsedLayout(false);
        return;
      }
      if (view?.ResizeObserver) {
        this._collapseObserver = new view.ResizeObserver((entries) => {
          const width = entries[0]?.contentRect?.width ?? this.getBoundingClientRect().width;
          if (width > 0) this._updateCollapsedLayout(width <= threshold);
        });
        this._collapseObserver.observe(this);
      } else if (view) {
        this._onCollapseResize = () => {
          const width2 = this.getBoundingClientRect().width;
          if (width2 > 0) this._updateCollapsedLayout(width2 <= threshold);
        };
        view.addEventListener("resize", this._onCollapseResize);
        const width = this.getBoundingClientRect().width;
        if (width > 0) this._updateCollapsedLayout(width <= threshold);
      }
    }
    _updateCollapsedLayout(collapsed) {
      const next = Boolean(collapsed);
      if (next === Boolean(this._collapsed)) return;
      this._resizeCleanup?.("cancel");
      this._collapsed = next;
      this.sync();
    }
    get minSize() {
      return clamp4(Number(attr(this, "min-size", "15")), 1, 49);
    }
    get maxSize() {
      return clamp4(Number(attr(this, "max-size", "85")), this.minSize + 1, 99);
    }
    get ratio() {
      return this._ratio ?? 50;
    }
    set ratio(value) {
      this._ratio = clamp4(Number(value), this.minSize, this.maxSize);
      this.sync();
    }
    sync() {
      if (!this.start) return;
      this.style.display = "flex";
      this.style.flexDirection = this.layoutVertical ? "column" : "row";
      this.start.style.flex = "0 0 " + this.ratio + "%";
      this.end.style.flex = "1 1 0";
      this.separator.tabIndex = bool(this, "disabled") ? -1 : 0;
      this.separator.setAttribute("aria-valuenow", String(this.ratio));
      this.separator.setAttribute("aria-orientation", this.layoutVertical ? "horizontal" : "vertical");
      this.dataset.direction = this.layoutVertical ? "vertical" : "horizontal";
      this.toggleAttribute("data-collapsed", !!this._collapsed);
    }
    startResize(event) {
      if (bool(this, "disabled") || event.button !== 0 || this._resizeCleanup) return;
      event.preventDefault();
      const doc = this.ownerDocument;
      const rect = this.getBoundingClientRect();
      const startRatio = this.ratio;
      const pointerId = Number.isFinite(event.pointerId) ? event.pointerId : null;
      const matchesPointer = (next) => pointerId === null || next.pointerId === pointerId;
      const update = (next) => {
        const size = this.layoutVertical ? rect.height : rect.width;
        const pos = this.layoutVertical ? next.clientY - rect.top : next.clientX - rect.left;
        if (size > 0) this.ratio = pos / size * 100;
      };
      const cleanup = (result = "cancel", finalEvent = null) => {
        if (!this._resizeCleanup) return;
        doc.removeEventListener("pointermove", move);
        doc.removeEventListener("pointerup", finish);
        doc.removeEventListener("pointercancel", cancel);
        this._resizeCleanup = null;
        if (result === "commit") {
          if (finalEvent) update(finalEvent);
          this.persist();
          emit(this, "ui-change", { ratio: this.ratio });
        } else {
          this._ratio = startRatio;
          this.sync();
        }
      };
      const move = (next) => {
        if (!matchesPointer(next)) return;
        next.preventDefault?.();
        update(next);
      };
      const finish = (next) => {
        if (matchesPointer(next)) cleanup("commit", next);
      };
      const cancel = (next) => {
        if (matchesPointer(next)) cleanup("cancel");
      };
      this._resizeCleanup = cleanup;
      update(event);
      doc.addEventListener("pointermove", move);
      doc.addEventListener("pointerup", finish);
      doc.addEventListener("pointercancel", cancel);
    }
    disconnectedCallback() {
      this._resizeCleanup?.("cancel");
      this._collapseObserver?.disconnect();
      this._collapseObserver = null;
      if (this._onCollapseResize) {
        this.ownerDocument.defaultView?.removeEventListener("resize", this._onCollapseResize);
        this._onCollapseResize = null;
      }
    }
    onKey(event) {
      if (bool(this, "disabled")) return;
      const decrement = this.layoutVertical ? "ArrowUp" : "ArrowLeft";
      const increment = this.layoutVertical ? "ArrowDown" : "ArrowRight";
      let value = this.ratio;
      if (event.key === decrement) value -= event.shiftKey ? 10 : 2;
      else if (event.key === increment) value += event.shiftKey ? 10 : 2;
      else if (event.key === "Home") value = this.minSize;
      else if (event.key === "End") value = this.maxSize;
      else return;
      event.preventDefault();
      this.ratio = value;
      this.persist();
      emit(this, "ui-input", { ratio: this.ratio });
      emit(this, "ui-change", { ratio: this.ratio });
    }
    persist() {
      const key = attr(this, "storage-key");
      if (!key) return;
      try {
        localStorage.setItem("omorphia:split:" + key, String(this.ratio));
      } catch {
      }
    }
  };
  define("ui-split-panel", UISplitPanel);
  var UIStep = class extends HTMLElement {
    static observedAttributes = ["label", "description", "value", "disabled"];
  };
  define("ui-step", UIStep);
  var UIStepper = class extends HTMLElement {
    static observedAttributes = ["linear", "value"];
    connectedCallback() {
      if (this.nav) return;
      this.steps = [...this.children].filter((child) => child.localName === "ui-step");
      this.steps.forEach((step) => {
        step.id = step.id || "ui-step-panel-" + uid();
        step.setAttribute("role", "region");
        step.setAttribute("aria-label", attr(step, "label", "Step"));
      });
      this._index = Math.max(0, this.steps.findIndex((step) => step.getAttribute("value") === attr(this, "value")));
      if (this._index < 0) this._index = 0;
      this.nav = h("nav", { class: "ui-stepper-nav", "aria-label": "Progress" });
      this.steps.forEach((step, index) => {
        const button = h("button", { type: "button", class: "ui-stepper-trigger", "aria-controls": step.id });
        button.append(h("span", { class: "ui-stepper-number", text: String(index + 1) }), h("span", { class: "ui-stepper-copy" }, h("span", { class: "ui-stepper-label", text: attr(step, "label", "Step " + (index + 1)) }), step.hasAttribute("description") ? h("span", { class: "ui-stepper-description", text: step.getAttribute("description") }) : null));
        button.addEventListener("click", () => this.go(index));
        this.nav.append(button);
      });
      this.insertBefore(this.nav, this.firstChild);
      this.steps.forEach((step, index) => step.setAttribute("aria-label", attr(step, "label", "Step " + (index + 1))));
      this.sync();
    }
    attributeChangedCallback() {
      if (this.nav) this.sync();
    }
    get index() {
      return this._index || 0;
    }
    get value() {
      return attr(this.steps?.[this.index], "value", String(this.index));
    }
    set value(value) {
      const index = this.steps?.findIndex((step) => step.getAttribute("value") === String(value)) ?? -1;
      if (index >= 0) this.go(index);
    }
    go(index) {
      const next = Math.floor(Number(index));
      if (!Number.isFinite(next) || next < 0 || next >= this.steps.length || bool(this.steps[next], "disabled")) return false;
      if (bool(this, "linear") && next > this.index + 1) return false;
      if (next > this.index && !this.validateCurrent()) return false;
      this._index = next;
      this.setAttribute("value", this.value);
      this.sync();
      emit(this, "ui-change", { index: this.index, value: this.value, step: this.steps[this.index] });
      return true;
    }
    validateCurrent() {
      const step = this.steps[this.index];
      if (!step) return true;
      const invalid = [...step.querySelectorAll("ui-input,ui-textarea,ui-number-input,ui-date-picker,ui-time-picker")].some((control) => typeof control.checkValidity === "function" && !control.checkValidity());
      if (invalid) {
        [...step.querySelectorAll("ui-input,ui-textarea,ui-number-input,ui-date-picker,ui-time-picker")].find((control) => typeof control.reportValidity === "function" && !control.checkValidity())?.reportValidity();
        emit(this, "ui-invalid", { index: this.index, step });
        return false;
      }
      return true;
    }
    nextStep() {
      if (this.index >= this.steps.length - 1) {
        emit(this, "ui-complete", { value: this.value });
        return true;
      }
      if (!this.validateCurrent()) return false;
      const before = emit(this, "ui-before-next", { from: this.index, to: this.index + 1 }, true);
      if (!before.defaultPrevented) return this.go(this.index + 1);
      return false;
    }
    previous() {
      return this.index > 0 ? this.go(this.index - 1) : false;
    }
    sync() {
      if (!this.nav || !this.steps) return;
      const buttons = [...this.nav.querySelectorAll("button")];
      this.steps.forEach((step, index) => {
        step.hidden = index !== this.index;
        buttons[index].classList.toggle("is-active", index === this.index);
        buttons[index].classList.toggle("is-complete", index < this.index);
        buttons[index].disabled = bool(step, "disabled");
        buttons[index].setAttribute("aria-current", index === this.index ? "step" : "false");
      });
    }
  };
  define("ui-stepper", UIStepper);
  var UITimelineItem = class extends HTMLElement {
    static observedAttributes = ["title", "time", "status", "icon"];
    connectedCallback() {
      if (this._rendered) return;
      this._rendered = true;
      const children = [...this.childNodes];
      const marker = h("span", { class: "ui-timeline-marker", "aria-hidden": "true" });
      if (this.hasAttribute("icon")) marker.append(h("ui-icon", { name: this.getAttribute("icon"), size: "13" }));
      const heading = h("div", { class: "ui-timeline-heading" }, h("strong", { class: "ui-timeline-title", text: attr(this, "title") }));
      if (this.hasAttribute("time")) heading.append(h("time", { class: "ui-timeline-time", text: this.getAttribute("time") }));
      const content = h("div", { class: "ui-timeline-content" }, ...children);
      this.replaceChildren(marker, h("div", { class: "ui-timeline-main" }, heading, content));
      this.setAttribute("role", "listitem");
      this.dataset.status = attr(this, "status", "default");
    }
    attributeChangedCallback(name, oldValue, newValue) {
      if (!this._rendered || oldValue === newValue) return;
      if (name === "status") this.dataset.status = newValue || "default";
      if (name === "title") {
        const title = this.querySelector(".ui-timeline-title");
        if (title) title.textContent = newValue || "";
      }
      if (name === "time") {
        let time = this.querySelector("time");
        if (newValue && !time) {
          time = h("time", { class: "ui-timeline-time" });
          this.querySelector(".ui-timeline-heading")?.append(time);
        }
        if (!newValue) time?.remove();
        else if (time) time.textContent = newValue;
      }
    }
  };
  define("ui-timeline-item", UITimelineItem);
  var UITimeline = class extends HTMLElement {
    connectedCallback() {
      this.setAttribute("role", "list");
      this.classList.add("ui-timeline");
    }
  };
  define("ui-timeline", UITimeline);
  var UIRating = class extends HTMLElement {
    static observedAttributes = ["value", "max", "step", "allow-half", "show-value", "disabled", "readonly", "label", "name"];
    connectedCallback() {
      if (this.group) {
        this.attachFormReset();
        this.sync();
        return;
      }
      this._value = clamp4(Number(attr(this, "value", "0")) || 0, 0, this.max);
      this._defaultValue = this._value;
      this.group = h("div", { class: "ui-rating-stars", role: "radiogroup", "aria-label": attr(this, "label", "Rating") });
      this.group.addEventListener("keydown", (event) => this.onKey(event));
      this.numeric = h("span", { class: "ui-rating-value", "aria-live": "polite" });
      this.hiddenValue = hiddenField2(attr(this, "name"), this._value);
      this.replaceChildren(this.group, this.numeric, this.hiddenValue);
      this.sync();
      this.attachFormReset();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => {
        this._value = this._defaultValue;
        this.setAttribute("value", String(this._defaultValue));
        this.sync();
        emit(this, "ui-reset", { value: this.value });
      });
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
    }
    attributeChangedCallback(name) {
      if (!this.group) return;
      if (name === "value") this._value = clamp4(Number(this.getAttribute("value")) || 0, 0, this.max);
      else if (name === "max") this._value = clamp4(this._value || 0, 0, this.max);
      this.sync();
    }
    get max() {
      return Math.max(1, Math.min(10, Number(attr(this, "max", "5")) || 5));
    }
    get value() {
      return this._value ?? 0;
    }
    set value(value) {
      this.setValue(value, false);
    }
    get disabled() {
      return bool(this, "disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    setValue(value, notify = true) {
      const allowHalf = bool(this, "allow-half");
      const step = allowHalf ? Math.min(0.5, Math.max(0.1, Number(attr(this, "step", ".5")) || 0.5)) : Math.max(0.1, Number(attr(this, "step", "1")) || 1);
      this._value = Number(clamp4(Math.round(Number(value) / step) * step, 0, this.max).toFixed(2));
      this.setAttribute("value", String(this._value));
      this.sync();
      if (notify) {
        emit(this, "ui-input", { value: this.value });
        emit(this, "ui-change", { value: this.value });
      }
      return true;
    }
    onKey(event) {
      if (this.disabled || bool(this, "readonly")) return;
      const step = bool(this, "allow-half") ? Math.min(0.5, Math.max(0.1, Number(attr(this, "step", ".5")) || 0.5)) : Math.max(0.1, Number(attr(this, "step", "1")) || 1);
      let next = this.value;
      if (event.key === "ArrowRight" || event.key === "ArrowUp") next += step;
      else if (event.key === "ArrowLeft" || event.key === "ArrowDown") next -= step;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = this.max;
      else return;
      event.preventDefault();
      this.setValue(next);
      const index = clamp4(Math.max(0, Math.ceil(this.value) - 1), 0, this.max - 1);
      this.group.querySelectorAll("button")[index]?.focus();
    }
    sync() {
      if (!this.group) return;
      const activeIndex = this.group.contains(this.ownerDocument.activeElement) ? Number(this.ownerDocument.activeElement.dataset.ratingIndex) : null;
      const allowHalf = bool(this, "allow-half");
      const selectedIndex = clamp4(Math.max(0, Math.ceil(this.value) - 1), 0, this.max - 1);
      this.group.replaceChildren(...Array.from({ length: this.max }, (_, index) => {
        const star = index + 1;
        const button = h("button", { type: "button", class: "ui-rating-star", "data-rating-index": String(index), role: "radio", "aria-label": star + " of " + this.max, "aria-checked": String(this.value >= star), "aria-pressed": String(this.value >= star), tabindex: index === selectedIndex ? "0" : "-1", disabled: this.disabled || bool(this, "readonly") });
        const fill = clamp4(this.value - index, 0, 1);
        button.style.setProperty("--ui-rating-fill", String(fill));
        button.append(h("span", { class: "ui-rating-star-glyph", text: "\u2605" }));
        button.addEventListener("click", (event) => {
          const rect = button.getBoundingClientRect();
          const half = allowHalf && event.clientX && event.clientX - rect.left < rect.width / 2;
          this.setValue(star - (half ? 0.5 : 0));
        });
        return button;
      }));
      this.group.setAttribute("aria-disabled", String(this.disabled));
      this.group.setAttribute("aria-readonly", String(bool(this, "readonly")));
      this.group.setAttribute("aria-valuemin", "0");
      this.group.setAttribute("aria-valuemax", String(this.max));
      this.group.setAttribute("aria-valuenow", String(this.value));
      this.group.setAttribute("aria-valuetext", this.value + " out of " + this.max);
      this.numeric.hidden = !bool(this, "show-value");
      this.numeric.textContent = this.value + " / " + this.max;
      this.hiddenValue.name = this.disabled ? "" : attr(this, "name");
      this.hiddenValue.value = String(this.value);
      if (activeIndex != null && Number.isFinite(activeIndex)) this.group.querySelectorAll("button")[clamp4(activeIndex, 0, this.max - 1)]?.focus({ preventScroll: true });
    }
  };
  define("ui-rating", UIRating);
  var UISkeleton = class extends HTMLElement {
    static observedAttributes = ["variant", "width", "height", "lines", "animated", "label"];
    connectedCallback() {
      this.render();
    }
    attributeChangedCallback() {
      if (this.isConnected) this.render();
    }
    render() {
      const variant = attr(this, "variant", "text");
      const count = Math.max(1, Math.min(12, Number(attr(this, "lines", "1")) || 1));
      this.classList.remove("ui-skeleton--text", "ui-skeleton--avatar", "ui-skeleton--image");
      this.classList.add("ui-skeleton", "ui-skeleton--" + variant);
      this.setAttribute("role", "status");
      this.setAttribute("aria-busy", "true");
      this.setAttribute("aria-label", attr(this, "label", "Loading"));
      this.replaceChildren(...Array.from({ length: variant === "text" ? count : 1 }, (_, index) => {
        const shape = h("span", { class: "ui-skeleton-shape" });
        if (this.hasAttribute("width")) shape.style.width = this.getAttribute("width");
        if (this.hasAttribute("height")) shape.style.height = this.getAttribute("height");
        if (variant === "text") shape.style.setProperty("--ui-skeleton-line", String(index));
        return shape;
      }));
      this.toggleAttribute("data-animated", attr(this, "animated", "true") !== "false");
    }
  };
  define("ui-skeleton", UISkeleton);
  var UIEmptyState = class extends HTMLElement {
    static observedAttributes = ["icon", "title", "description", "variant"];
    connectedCallback() {
      if (this._rendered) return;
      this._rendered = true;
      const actions = [...this.childNodes];
      this.iconNode = h("div", { class: "ui-empty-icon", "aria-hidden": "true" });
      this.titleNode = h("h3", { class: "ui-empty-title", text: attr(this, "title") });
      this.descriptionNode = h("p", { class: "ui-empty-description", text: attr(this, "description") });
      this.actionsNode = h("div", { class: "ui-empty-actions" }, ...actions);
      this.replaceChildren(this.iconNode, this.titleNode, this.descriptionNode, this.actionsNode);
      this.setAttribute("role", "status");
      this.sync();
    }
    attributeChangedCallback() {
      if (this._rendered) this.sync();
    }
    sync() {
      if (!this.iconNode) return;
      this.iconNode.replaceChildren();
      if (this.hasAttribute("icon")) this.iconNode.append(h("ui-icon", { name: this.getAttribute("icon"), size: "22" }));
      this.iconNode.hidden = !this.hasAttribute("icon");
      this.titleNode.textContent = attr(this, "title");
      this.descriptionNode.textContent = attr(this, "description");
      this.dataset.variant = attr(this, "variant", "default");
    }
  };
  define("ui-empty-state", UIEmptyState);
  var UITour = class extends HTMLElement {
    static observedAttributes = [];
    connectedCallback() {
      if (this._initialized) return;
      this._initialized = true;
      this._steps = this._steps || [];
      this._open = false;
      this.target = null;
    }
    get steps() {
      return this._steps || [];
    }
    set steps(value) {
      this._steps = Array.isArray(value) ? value : [];
    }
    get open() {
      return !!this._open;
    }
    start(index = 0) {
      if (!this.isConnected) return false;
      if (this.open) this.end("restart");
      this._index = clamp4(Math.floor(Number(index) || 0), 0, Math.max(0, this.steps.length - 1));
      if (!this.steps.length) {
        emit(this, "ui-error", { reason: "no-steps" });
        return false;
      }
      this._restoreFocus = this.ownerDocument.activeElement;
      this._view = this.ownerDocument.defaultView;
      this._open = true;
      this._onTourKey = (event) => this.onTourKey(event);
      this._onTourViewport = () => this.schedulePosition();
      this.ownerDocument.addEventListener("keydown", this._onTourKey, true);
      this._view?.addEventListener("resize", this._onTourViewport, { passive: true });
      this._view?.addEventListener("scroll", this._onTourViewport, { passive: true, capture: true });
      const Observer = this._view?.MutationObserver;
      if (Observer && this.ownerDocument.documentElement) {
        this._tourObserver = new Observer(() => {
          if (this.open && this.target && !this.target.isConnected) this.end("target-removed");
        });
        this._tourObserver.observe(this.ownerDocument.documentElement, { childList: true, subtree: true });
      }
      let found = false;
      for (let candidate = this._index; candidate < this.steps.length; candidate++) {
        this._index = candidate;
        if (this.renderStep()) {
          found = true;
          break;
        }
      }
      if (!found) {
        this.removeTourListeners();
        this.restoreTarget();
        this.layer?.remove();
        this._open = false;
        this._restoreFocus = null;
        return false;
      }
      emit(this, "ui-open", { index: this._index, step: this.steps[this._index] });
      this.closeButton?.focus({ preventScroll: true });
      return true;
    }
    ensureOverlay() {
      if (!this.layer) {
        this.layer = h("div", { class: "ui-tour-layer" });
        this.scrim = h("div", { class: "ui-tour-scrim", "aria-hidden": "true" });
        this.scrimParts = ["top", "right", "bottom", "left"].map(
          (side) => h("div", { class: "ui-tour-scrim-part ui-tour-scrim-part--" + side })
        );
        this.scrim.append(...this.scrimParts);
        this.highlight = h("div", { class: "ui-tour-highlight", "aria-hidden": "true" });
        const titleId = uid("ui-tour-title"), descriptionId = uid("ui-tour-description");
        this.panel = h("section", { class: "ui-tour-panel", role: "dialog", tabindex: "-1", "aria-modal": "true", "aria-labelledby": titleId, "aria-describedby": descriptionId });
        this.titleNode = h("h3", { id: titleId, class: "ui-tour-title" });
        this.descriptionNode = h("p", { id: descriptionId, class: "ui-tour-description" });
        this.counter = h("span", { class: "ui-tour-counter" });
        this.previousButton = h("button", { type: "button", class: "ui-tour-step-button" }, "Back");
        this.nextButton = h("button", { type: "button", class: "ui-tour-step-button ui-tour-step-button--primary" }, "Next");
        this.closeButton = h("button", { type: "button", class: "ui-tour-close", "aria-label": "Close tour" }, h("ui-icon", { name: "x", size: "15" }));
        const footer = h("div", { class: "ui-tour-footer" }, this.counter, h("span", {}, this.previousButton, this.nextButton));
        this.panel.append(h("div", { class: "ui-tour-header" }, this.titleNode, this.closeButton), this.descriptionNode, footer);
        this.previousButton.addEventListener("click", () => this.previous());
        this.nextButton.addEventListener("click", () => this.nextStep());
        this.closeButton.addEventListener("click", () => this.end("close"));
        this.scrim.addEventListener("click", () => this.end("backdrop"));
        this.layer.append(this.scrim, this.highlight, this.panel);
      }
      if (!this.layer.isConnected) {
        const root = this.ownerDocument.body || this.ownerDocument.documentElement;
        root.append(this.layer);
      }
    }
    renderStep() {
      const step = this.steps[this._index];
      let target = null;
      try {
        target = step?.selector ? this.ownerDocument.querySelector(step.selector) : null;
      } catch {
      }
      let targetStyle = null;
      try {
        targetStyle = target && this._view?.getComputedStyle?.(target);
      } catch {
      }
      const visuallyHidden = !!targetStyle && (targetStyle.display === "none" || targetStyle.visibility === "hidden" || targetStyle.visibility === "collapse");
      if (!target || !target.isConnected || target.closest?.('[hidden],[inert],[aria-hidden="true"]') || visuallyHidden) {
        emit(this, "ui-step-missing", { index: this._index, step });
        emit(this, "ui-error", { reason: "target-not-found", step });
        return false;
      }
      this.restoreTarget();
      this.target = target;
      this.ensureOverlay();
      this._targetState = { describedBy: target.getAttribute("aria-describedby") };
      target.classList.add("ui-tour-target");
      const describedBy = (this._targetState.describedBy || "").split(/\s+/).filter(Boolean);
      if (!describedBy.includes(this.descriptionNode.id)) describedBy.push(this.descriptionNode.id);
      target.setAttribute("aria-describedby", describedBy.join(" "));
      this.titleNode.textContent = step.title || "Step " + (this._index + 1);
      this.descriptionNode.textContent = step.description || "";
      this.counter.textContent = this._index + 1 + " of " + this.steps.length;
      this.previousButton.disabled = this._index === 0;
      this.nextButton.textContent = this._index === this.steps.length - 1 ? "Finish" : "Next";
      const reducedMotion = !!this._view?.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      try {
        target.scrollIntoView?.({ behavior: reducedMotion ? "auto" : "smooth", block: "center", inline: "nearest" });
      } catch {
        try {
          target.scrollIntoView?.();
        } catch {
        }
      }
      this.schedulePosition();
      emit(this, "ui-step", { index: this._index, step, target });
      return true;
    }
    onTourKey(event) {
      if (!this.open || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        this.end("escape");
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        this.nextStep();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        this.previous();
        return;
      }
      if (event.key !== "Tab" || !this.panel) return;
      const focusable = [...this.panel.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),[tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) {
        event.preventDefault();
        this.panel.focus();
        return;
      }
      const first = focusable[0], last = focusable[focusable.length - 1], active = this.ownerDocument.activeElement;
      if (event.shiftKey && (active === first || !this.panel.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !this.panel.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    }
    schedulePosition() {
      const view = this._view || this.ownerDocument.defaultView;
      if (!view?.requestAnimationFrame) {
        this.positionPanel();
        return;
      }
      if (this._positionFrame != null) return;
      this._positionFrame = view.requestAnimationFrame(() => {
        this._positionFrame = null;
        this.positionPanel();
      });
    }
    removeTourListeners() {
      if (this._onTourKey) this.ownerDocument.removeEventListener("keydown", this._onTourKey, true);
      if (this._onTourViewport) {
        this._view?.removeEventListener("resize", this._onTourViewport);
        this._view?.removeEventListener("scroll", this._onTourViewport, true);
      }
      if (this._positionFrame != null) {
        this._view?.cancelAnimationFrame?.(this._positionFrame);
        this._positionFrame = null;
      }
      this._tourObserver?.disconnect();
      this._tourObserver = null;
      this._onTourKey = null;
      this._onTourViewport = null;
    }
    positionPanel() {
      if (!this.panel || !this.layer?.isConnected) return;
      if (!this.target?.isConnected) {
        this.end("target-removed");
        return;
      }
      const view = this._view || this.ownerDocument.defaultView;
      const root = this.ownerDocument.documentElement;
      const viewportWidth = Math.max(0, root.clientWidth || view?.innerWidth || 0);
      const viewportHeight = Math.max(0, root.clientHeight || view?.innerHeight || 0);
      const rect = this.target.getBoundingClientRect();
      const width = Math.max(0, Math.min(340, viewportWidth - 32));
      this.panel.style.width = width + "px";
      const panelHeight = this.panel.getBoundingClientRect().height || this.panel.offsetHeight || 170;
      const gap = 12;
      const belowSpace = viewportHeight - rect.bottom - gap - 16;
      const aboveSpace = rect.top - gap - 16;
      const placeBelow = belowSpace >= panelHeight || belowSpace >= aboveSpace;
      const desiredTop = placeBelow ? rect.bottom + gap : rect.top - panelHeight - gap;
      const top = clamp4(desiredTop, 16, Math.max(16, viewportHeight - panelHeight - 16));
      const desiredLeft = rect.left + (rect.width - width) / 2;
      const left = clamp4(desiredLeft, 16, Math.max(16, viewportWidth - width - 16));
      this.panel.style.left = left + "px";
      this.panel.style.top = top + "px";
      const padding = 8;
      const holeLeft = clamp4(rect.left - padding, 0, viewportWidth);
      const holeTop = clamp4(rect.top - padding, 0, viewportHeight);
      const holeRight = clamp4(rect.right + padding, 0, viewportWidth);
      const holeBottom = clamp4(rect.bottom + padding, 0, viewportHeight);
      const holeHeight = Math.max(0, holeBottom - holeTop);
      const setRect = (part, x, y, w, h2) => {
        part.style.left = x + "px";
        part.style.top = y + "px";
        part.style.width = Math.max(0, w) + "px";
        part.style.height = Math.max(0, h2) + "px";
      };
      const [topPart, rightPart, bottomPart, leftPart] = this.scrimParts;
      setRect(topPart, 0, 0, viewportWidth, holeTop);
      setRect(rightPart, holeRight, holeTop, viewportWidth - holeRight, holeHeight);
      setRect(bottomPart, 0, holeBottom, viewportWidth, viewportHeight - holeBottom);
      setRect(leftPart, 0, holeTop, holeLeft, holeHeight);
      this.highlight.style.left = rect.left + "px";
      this.highlight.style.top = rect.top + "px";
      this.highlight.style.width = Math.max(0, rect.width) + "px";
      this.highlight.style.height = Math.max(0, rect.height) + "px";
    }
    restoreTarget() {
      if (!this.target) return;
      this.target.classList.remove("ui-tour-target");
      if (this._targetState?.describedBy == null) this.target.removeAttribute("aria-describedby");
      else this.target.setAttribute("aria-describedby", this._targetState.describedBy);
      this.target = null;
      this._targetState = null;
    }
    moveTo(index, direction) {
      for (let candidate = index; candidate >= 0 && candidate < this.steps.length; candidate += direction) {
        this._index = candidate;
        if (this.renderStep()) return true;
      }
      this.end(direction > 0 ? "complete" : "start");
      return false;
    }
    nextStep() {
      if (!this.open) return false;
      if (this._index >= this.steps.length - 1) {
        this.end("complete");
        return true;
      }
      return this.moveTo(this._index + 1, 1);
    }
    previous() {
      if (!this.open || this._index <= 0) return false;
      return this.moveTo(this._index - 1, -1);
    }
    end(reason = "programmatic") {
      if (!this.open) return;
      this.removeTourListeners();
      this.restoreTarget();
      this.layer?.remove();
      this._open = false;
      this._restoreFocus?.focus?.({ preventScroll: true });
      this._restoreFocus = null;
      emit(this, "ui-close", { reason });
    }
    disconnectedCallback() {
      if (this.open) this.end("disconnect");
    }
  };
  define("ui-tour", UITour);

  // src/js/components/workflow-components.js
  var text = (value) => String(value ?? "");
  var clamp5 = (value, min, max) => Math.min(max, Math.max(min, Number.isFinite(Number(value)) ? Number(value) : min));
  var isoDate2 = (value) => {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text(value));
    if (!match) return "";
    const date = /* @__PURE__ */ new Date(0);
    date.setHours(0, 0, 0, 0);
    date.setFullYear(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    return date.getFullYear() === Number(match[1]) && date.getMonth() === Number(match[2]) - 1 && date.getDate() === Number(match[3]) ? text(value) : "";
  };
  var UIDateRangePicker = class extends HTMLElement {
    static observedAttributes = ["start", "end", "min", "max", "name", "label", "locale", "week-start", "disabled", "required", "placement"];
    connectedCallback() {
      if (this.startPicker) {
        this.attachFormReset();
        this.sync();
        return;
      }
      this._start = isoDate2(this.getAttribute("start") || this._start);
      this._end = isoDate2(this.getAttribute("end") || this._end);
      this._defaultRange = { start: this._start, end: this._end };
      this.startPicker = h("ui-date-picker", { label: "Start date", placeholder: "Start date" });
      this.endPicker = h("ui-date-picker", { label: "End date", placeholder: "End date" });
      this.fields = h("div", { class: "ui-date-range__fields" }, this.startPicker, h("span", { class: "ui-date-range__separator", "aria-hidden": "true" }, "to"), this.endPicker);
      this.hiddenStart = h("input", { type: "hidden", name: this.fieldName("start") });
      this.hiddenEnd = h("input", { type: "hidden", name: this.fieldName("end") });
      this.validityProxy = createValidityProxy(this, this.getAttribute("label") || "Date range");
      this.replaceChildren(this.fields, this.hiddenStart, this.hiddenEnd, this.validityProxy);
      this.startPicker.addEventListener("ui-change", () => this.onEndpoint("start"));
      this.endPicker.addEventListener("ui-change", () => this.onEndpoint("end"));
      this.sync();
      this.attachFormReset();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
    }
    formResetCallback() {
      this._start = this._defaultRange.start;
      this._end = this._defaultRange.end;
      if (this._start) this.setAttribute("start", this._start);
      else this.removeAttribute("start");
      if (this._end) this.setAttribute("end", this._end);
      else this.removeAttribute("end");
      this.sync();
      emit(this, "ui-reset", { value: this.value });
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
    }
    attributeChangedCallback(name) {
      if (!this.startPicker) return;
      if (name === "start") this._start = isoDate2(this.getAttribute("start"));
      if (name === "end") this._end = isoDate2(this.getAttribute("end"));
      this.sync();
    }
    fieldName(part) {
      const name = this.getAttribute("name") || "";
      return name ? name + "[" + part + "]" : "";
    }
    get start() {
      return this._start || "";
    }
    set start(value) {
      this.setRange(value, this.end);
    }
    get end() {
      return this._end || "";
    }
    set end(value) {
      this.setRange(this.start, value);
    }
    get value() {
      return { start: this.start, end: this.end };
    }
    set value(value) {
      this.setRange(value?.start, value?.end);
    }
    get disabled() {
      return this.hasAttribute("disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    get required() {
      return this.hasAttribute("required");
    }
    set required(value) {
      this.toggleAttribute("required", !!value);
    }
    setRange(start, end, { notify = false } = {}) {
      const nextStart = isoDate2(start), nextEnd = isoDate2(end);
      const minRaw = this.getAttribute("min") || "", maxRaw = this.getAttribute("max") || "";
      const min = minRaw ? isoDate2(minRaw) : "", max = maxRaw ? isoDate2(maxRaw) : "";
      const boundsValid = (!minRaw || !!min) && (!maxRaw || !!max) && (!min || !max || min <= max);
      if (!boundsValid || start && !nextStart || end && !nextEnd || nextStart && nextEnd && nextEnd < nextStart || nextStart && min && nextStart < min || nextEnd && max && nextEnd > max) {
        emit(this, "ui-invalid", { start: text(start), end: text(end), reason: "invalid-range" });
        return false;
      }
      this._start = nextStart;
      this._end = nextEnd;
      if (nextStart) this.setAttribute("start", nextStart);
      else this.removeAttribute("start");
      if (nextEnd) this.setAttribute("end", nextEnd);
      else this.removeAttribute("end");
      if (this.startPicker) this.sync();
      if (notify) {
        emit(this, "ui-input", { value: this.value });
        emit(this, "ui-change", { value: this.value });
      }
      return true;
    }
    onEndpoint(which) {
      const nextStart = which === "start" ? this.startPicker.value : this.start;
      const nextEnd = which === "end" ? this.endPicker.value : this.end;
      if (nextStart && nextEnd && nextEnd < nextStart) {
        emit(this, "ui-invalid", { value: { start: nextStart, end: nextEnd }, reason: "end-before-start" });
        if (which === "start") this.setRange(nextStart, "", { notify: true });
        else this.endPicker.value = this._end;
        this.sync();
        return;
      }
      this.setRange(nextStart, nextEnd, { notify: true });
    }
    sync() {
      const common2 = ["locale", "week-start", "placement"];
      for (const name of common2) {
        const value = this.getAttribute(name);
        for (const picker of [this.startPicker, this.endPicker]) {
          if (value == null) picker.removeAttribute(name);
          else picker.setAttribute(name, value);
        }
      }
      for (const picker of [this.startPicker, this.endPicker]) {
        picker.toggleAttribute("disabled", this.disabled);
        picker.toggleAttribute("required", this.required);
      }
      const min = isoDate2(this.getAttribute("min")), max = isoDate2(this.getAttribute("max"));
      const setBound = (picker, name, value) => {
        if (value) picker.setAttribute(name, value);
        else picker.removeAttribute(name);
      };
      setBound(this.startPicker, "min", min);
      setBound(this.startPicker, "max", this.end || max);
      setBound(this.endPicker, "min", this.start || min);
      setBound(this.endPicker, "max", max);
      this.startPicker.value = this.start;
      this.endPicker.value = this.end;
      this.startPicker.setAttribute("label", this.getAttribute("label") || "Start date");
      this.endPicker.setAttribute("label", "End date");
      const valid = this.checkValidity();
      this.hiddenStart.name = this.disabled || !valid ? "" : this.fieldName("start");
      this.hiddenEnd.name = this.disabled || !valid ? "" : this.fieldName("end");
      this.hiddenStart.value = this.start;
      this.hiddenEnd.value = this.end;
      this.setAttribute("aria-label", this.getAttribute("label") || "Date range");
      this.setAttribute("aria-invalid", String(!valid));
      syncValidityProxy(this.validityProxy, { disabled: this.disabled, required: this.required, value: !!(this.start && this.end), valid, message: "Choose a valid date range." });
    }
    checkValidity() {
      if (this.disabled || this.validityProxy?.matches(":disabled")) return true;
      const minRaw = this.getAttribute("min") || "", maxRaw = this.getAttribute("max") || "";
      const min = minRaw ? isoDate2(minRaw) : "", max = maxRaw ? isoDate2(maxRaw) : "";
      if (minRaw && !min || maxRaw && !max || min && max && min > max) return false;
      const ordered = !this.start || !this.end || this.end >= this.start;
      const complete = this.required ? !!this.start && !!this.end : !!this.start === !!this.end;
      const inBounds = (!this.start || !min || this.start >= min) && (!this.end || !max || this.end <= max);
      return ordered && complete && inBounds;
    }
    reportValidity() {
      const valid = this.checkValidity();
      if (!valid) {
        emit(this, "ui-invalid", { value: this.value, reason: "constraint-validation" });
        if (!this.start) this.startPicker.focus();
        else if (!this.end) this.endPicker.focus();
      }
      return valid;
    }
    focus(options) {
      (this.start ? this.endPicker : this.startPicker)?.focus(options);
    }
  };
  define("ui-date-range-picker", UIDateRangePicker);
  var UIVirtualList = class extends HTMLElement {
    static observedAttributes = ["height", "item-height", "overscan", "label", "disabled"];
    connectedCallback() {
      if (this.viewport) return;
      this._items = this._items || [];
      this._listId = uid("ui-virtual-item");
      this._activeIndex = -1;
      this._selectedIndex = -1;
      this.viewport = h("div", { class: "ui-virtual-list__viewport", role: "listbox", tabindex: "0", "aria-label": this.getAttribute("label") || "List" });
      this.spacer = h("div", { class: "ui-virtual-list__spacer" });
      this.layer = h("div", { class: "ui-virtual-list__items" });
      this.viewport.append(this.spacer, this.layer);
      this.viewport.addEventListener("scroll", () => this.renderWindow(), { passive: true });
      this.viewport.addEventListener("keydown", (event) => this.onKey(event));
      this.viewport.addEventListener("click", (event) => {
        const row = event.target.closest("[data-index]");
        if (row && this.layer.contains(row)) this.select(Number(row.dataset.index));
      });
      this.replaceChildren(this.viewport);
      this.syncSize();
      this.renderWindow();
    }
    attributeChangedCallback() {
      if (this.viewport) {
        this.syncSize();
        this.renderWindow();
      }
    }
    get items() {
      return [...this._items || []];
    }
    set items(value) {
      this._items = Array.isArray(value) ? value.slice() : [];
      this._activeIndex = this._items.length ? clamp5(this._activeIndex, 0, this._items.length - 1) : -1;
      this._selectedIndex = this._items.length ? clamp5(this._selectedIndex, -1, this._items.length - 1) : -1;
      if (this.viewport) {
        this.viewport.scrollTop = 0;
        this.renderWindow();
      }
    }
    get itemHeight() {
      return clamp5(Number(this.getAttribute("item-height") || 40), 20, 240);
    }
    set itemHeight(value) {
      this.setAttribute("item-height", String(value));
    }
    get overscan() {
      return clamp5(Number(this.getAttribute("overscan") || 4), 0, 40);
    }
    set overscan(value) {
      this.setAttribute("overscan", String(value));
    }
    get activeIndex() {
      return this._activeIndex;
    }
    get selectedIndex() {
      return this._selectedIndex;
    }
    syncSize() {
      this.viewport.style.height = Math.max(80, Math.min(1200, Number(this.getAttribute("height")) || 320)) + "px";
      this.viewport.setAttribute("aria-label", this.getAttribute("label") || "List");
      this.viewport.setAttribute("aria-disabled", String(this.hasAttribute("disabled")));
      this.viewport.tabIndex = this.hasAttribute("disabled") ? -1 : 0;
    }
    renderRow(item, index) {
      if (typeof this.renderItem === "function") {
        const result = this.renderItem(item, index);
        if (result?.nodeType) return result;
        return this.ownerDocument.createTextNode(text(result));
      }
      if (item && typeof item === "object") return this.ownerDocument.createTextNode(text(item.label ?? item.name ?? item.title ?? ""));
      return this.ownerDocument.createTextNode(text(item));
    }
    renderWindow() {
      if (!this.viewport || !this.layer) return;
      const total = this._items.length, height = this.itemHeight;
      const viewportHeight = this.viewport.clientHeight || Number(this.getAttribute("height")) || 320;
      const first = Math.max(0, Math.floor(this.viewport.scrollTop / height) - this.overscan);
      const last = Math.min(total, Math.ceil((this.viewport.scrollTop + viewportHeight) / height) + this.overscan);
      this.spacer.style.height = total * height + "px";
      this.layer.replaceChildren();
      this.layer.style.transform = "translateY(" + first * height + "px)";
      for (let index = first; index < last; index++) {
        const row = h("div", {
          class: "ui-virtual-list__item" + (index === this._selectedIndex ? " is-selected" : ""),
          id: this._listId + "-" + index,
          role: "option",
          tabindex: "-1",
          "data-index": String(index),
          "aria-posinset": String(index + 1),
          "aria-setsize": String(total),
          "aria-selected": String(index === this._selectedIndex)
        });
        row.style.height = height + "px";
        row.append(this.renderRow(this._items[index], index));
        this.layer.append(row);
      }
      const activeRow = [...this.layer.children].find((row) => Number(row.dataset.index) === this._activeIndex);
      if (activeRow) this.viewport.setAttribute("aria-activedescendant", activeRow.id);
      else this.viewport.removeAttribute("aria-activedescendant");
    }
    scrollToIndex(index) {
      if (!Number.isInteger(index) || index < 0 || index >= this._items.length || !this.viewport) return false;
      this._activeIndex = index;
      const top = index * this.itemHeight;
      if (top < this.viewport.scrollTop) this.viewport.scrollTop = top;
      else if (top + this.itemHeight > this.viewport.scrollTop + (this.viewport.clientHeight || Number(this.getAttribute("height")) || 320)) {
        this.viewport.scrollTop = top + this.itemHeight - (this.viewport.clientHeight || Number(this.getAttribute("height")) || 320);
      }
      this.renderWindow();
      emit(this, "ui-active", { index, item: this._items[index] });
      return true;
    }
    select(index) {
      if (this.hasAttribute("disabled") || !this.scrollToIndex(index)) return false;
      this._selectedIndex = index;
      this.renderWindow();
      emit(this, "ui-select", { index, item: this._items[index] });
      return true;
    }
    onKey(event) {
      if (this.hasAttribute("disabled") || !this._items.length) return;
      let index = this._activeIndex < 0 ? 0 : this._activeIndex;
      if (event.key === "ArrowDown") index = Math.min(this.items.length - 1, index + 1);
      else if (event.key === "ArrowUp") index = Math.max(0, index - 1);
      else if (event.key === "Home") index = 0;
      else if (event.key === "End") index = this.items.length - 1;
      else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        this.select(index);
        return;
      } else return;
      event.preventDefault();
      this.scrollToIndex(index);
    }
  };
  define("ui-virtual-list", UIVirtualList);
  var UITagInput = class extends HTMLElement {
    static observedAttributes = ["name", "placeholder", "label", "disabled", "max-tags", "allow-duplicates", "required"];
    connectedCallback() {
      if (this.input) {
        this.attachFormReset();
        this.sync();
        return;
      }
      this._value = Array.isArray(this._value) ? this._value : [];
      this._defaultValue = [...this._value];
      this.labelNode = h("span", { class: "ui-tag-input__label", text: this.getAttribute("label") || "" });
      this.chips = h("div", { class: "ui-tag-input__chips", role: "list", "aria-label": "Selected tags" });
      this.input = h("input", { class: "ui-tag-input__control", type: "text", autocomplete: "off", placeholder: this.getAttribute("placeholder") || "Add a tag", "aria-label": this.getAttribute("label") || "Add a tag" });
      this.field = h("div", { class: "ui-tag-input__field" }, this.chips, this.input);
      this.values = h("div", { class: "ui-tag-input__values" });
      this.validityProxy = createValidityProxy(this, this.getAttribute("label") || "Tags");
      this.input.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === ",") {
          event.preventDefault();
          this.add(this.input.value);
        } else if (event.key === "Backspace" && !this.input.value && this._value.length) this.removeTag(this._value.at(-1));
      });
      this.input.addEventListener("paste", (event) => {
        const pasted = event.clipboardData?.getData("text");
        if (!pasted || !/[\n,;]/.test(pasted)) return;
        event.preventDefault();
        pasted.split(/[\n,;]/).forEach((part) => this.add(part));
      });
      this.field.addEventListener("click", (event) => {
        if (event.target === this.field || event.target === this.chips) this.input.focus();
      });
      this.replaceChildren(this.labelNode, this.field, this.values, this.validityProxy);
      this.sync();
      this.attachFormReset();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
    }
    formResetCallback() {
      this._value = [...this._defaultValue];
      this.sync();
      emit(this, "ui-reset", { value: this.value });
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
    }
    attributeChangedCallback() {
      if (this.input) this.sync();
    }
    get value() {
      return [...this._value];
    }
    set value(value) {
      this._value = [];
      for (const item of Array.isArray(value) ? value : []) this.add(item, { notify: false });
      this.sync();
    }
    get maxTags() {
      const value = Number(this.getAttribute("max-tags"));
      return Number.isInteger(value) && value > 0 ? value : Infinity;
    }
    get disabled() {
      return this.hasAttribute("disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    add(value, { notify = true } = {}) {
      if (this.disabled) return false;
      const tag = text(value).trim().replace(/\s+/g, " ");
      if (!tag || this._value.length >= this.maxTags || !this.hasAttribute("allow-duplicates") && this._value.some((item) => item.toLocaleLowerCase() === tag.toLocaleLowerCase())) return false;
      this._value.push(tag);
      this.sync();
      if (this.input) this.input.value = "";
      if (notify) this.changed();
      return true;
    }
    removeTag(value) {
      const index = typeof value === "number" ? value : this._value.findIndex((item) => item === value);
      if (this.disabled || index < 0 || index >= this._value.length) return false;
      this._value.splice(index, 1);
      this.sync();
      this.changed();
      this.input?.focus();
      return true;
    }
    clear() {
      if (this.disabled || !this._value.length) return false;
      this._value = [];
      this.sync();
      this.changed();
      return true;
    }
    checkValidity() {
      return this.disabled || this.validityProxy?.matches(":disabled") || !this.hasAttribute("required") || this._value.length > 0;
    }
    reportValidity() {
      if (this.checkValidity()) return true;
      this.input?.focus();
      this.input?.setAttribute("aria-invalid", "true");
      emit(this, "ui-invalid", { value: this.value, reason: "value-missing" });
      return false;
    }
    focus(options) {
      this.input?.focus(options);
    }
    changed() {
      emit(this, "ui-input", { value: this.value });
      emit(this, "ui-change", { value: this.value });
    }
    sync() {
      if (!this.input) return;
      this.labelNode.textContent = this.getAttribute("label") || "";
      this.labelNode.hidden = !this.labelNode.textContent;
      this.input.disabled = this.disabled || this._value.length >= this.maxTags;
      this.input.placeholder = this.getAttribute("placeholder") || "Add a tag";
      this.input.setAttribute("aria-label", this.getAttribute("label") || "Add a tag");
      this.chips.replaceChildren(...this._value.map((tag, index) => {
        const chip = h("span", { class: "ui-tag-input__chip", role: "listitem" }, h("span", { text: tag }));
        const remove = h("button", { type: "button", class: "ui-tag-input__remove", "aria-label": "Remove " + tag, disabled: this.disabled }, "\xD7");
        remove.addEventListener("click", () => this.removeTag(index));
        chip.append(remove);
        return chip;
      }));
      this.values.replaceChildren(...this._value.map((tag) => h("input", { type: "hidden", name: this.disabled ? "" : this.getAttribute("name") || "", value: tag })));
      const valid = this.checkValidity();
      this.setAttribute("aria-invalid", String(!valid));
      syncValidityProxy(this.validityProxy, { disabled: this.disabled, required: this.hasAttribute("required"), value: this._value.length > 0, valid, message: "Add at least one tag." });
    }
  };
  define("ui-tag-input", UITagInput);
  var UIFilterBuilder = class extends HTMLElement {
    static observedAttributes = ["match-mode", "disabled", "max-rules", "label"];
    connectedCallback() {
      if (this.root) return;
      this._fields = this._fields || [];
      this._rules = this._rules || [];
      this.root = h("div", { class: "ui-filter-builder" });
      this.mode = h("div", { class: "ui-filter-builder__mode" }, h("span", { class: "ui-filter-builder__label", text: "Match" }));
      this.modeSelect = h(
        "select",
        { class: "ui-filter-builder__select", "aria-label": "Match rules" },
        h("option", { value: "all", text: "All conditions" }),
        h("option", { value: "any", text: "Any condition" })
      );
      this.addButton = h("ui-button", { size: "sm", variant: "secondary", icon: "plus" }, "Add filter");
      this.mode.append(this.modeSelect, this.addButton);
      this.rows = h("div", { class: "ui-filter-builder__rows" });
      this.root.append(this.mode, this.rows);
      this.replaceChildren(this.root);
      this.modeSelect.addEventListener("change", () => {
        this.setAttribute("match-mode", this.modeSelect.value);
        this.changed();
      });
      this.addButton.addEventListener("click", () => this.addRule());
      this.sync();
    }
    attributeChangedCallback() {
      if (this.root) this.sync();
    }
    get fields() {
      return (this._fields || []).map((field) => ({ ...field, operators: [...field.operators] }));
    }
    set fields(value) {
      const nextFields = Array.isArray(value) ? value.filter((field) => field && field.key != null).map((field) => ({
        ...field,
        key: text(field.key),
        label: text(field.label ?? field.key),
        operators: Array.isArray(field.operators) && field.operators.length ? [...new Set(field.operators.map(String))] : ["contains", "equals", "not-equals", "starts-with", "is-empty"]
      })) : [];
      const keys = /* @__PURE__ */ new Set();
      if (nextFields.some((field) => keys.has(field.key) || (keys.add(field.key), false))) throw new TypeError("Filter field keys must be unique.");
      this._fields = nextFields;
      const validRules = (this._rules || []).filter((rule) => this._fields.some((field) => field.key === rule.field));
      this._rules = validRules.map((rule) => {
        const field = this.fieldFor(rule.field);
        return { ...rule, operator: field.operators.includes(rule.operator) ? rule.operator : field.operators[0] };
      });
      this.sync();
    }
    get rules() {
      return (this._rules || []).map((rule) => ({ ...rule }));
    }
    set rules(value) {
      const source = Array.isArray(value) ? value.filter((rule) => rule && typeof rule === "object") : [];
      this._rules = source.filter((rule) => !Array.isArray(this._fields) || this._fields.some((field) => field.key === String(rule.field))).map((rule) => {
        const field = this.fieldFor(rule.field);
        const requestedOperator = String(rule.operator || "");
        return {
          field: String(rule.field),
          operator: field ? field.operators.includes(requestedOperator) ? requestedOperator : field.operators[0] : requestedOperator,
          value: text(rule.value)
        };
      });
      this.sync();
    }
    get matchMode() {
      return this.getAttribute("match-mode") === "any" ? "any" : "all";
    }
    set matchMode(value) {
      this.setAttribute("match-mode", value === "any" ? "any" : "all");
    }
    fieldFor(key) {
      return (this._fields || []).find((field) => field.key === String(key));
    }
    addRule() {
      if (this.hasAttribute("disabled") || !this._fields.length || this._rules.length >= this.maxRules) return false;
      const field = this._fields[0];
      this._rules.push({ field: field.key, operator: field.operators[0], value: "" });
      this.sync();
      this.changed();
      return true;
    }
    removeRule(index) {
      if (this.hasAttribute("disabled") || !Number.isInteger(index) || index < 0 || index >= this._rules.length) return false;
      this._rules.splice(index, 1);
      this.sync();
      this.changed();
      return true;
    }
    updateRule(index, patch) {
      if (this.hasAttribute("disabled") || !this._rules[index] || !patch || typeof patch !== "object") return false;
      const next = { ...this._rules[index], ...patch };
      const field = this.fieldFor(next.field);
      if (!field) return false;
      if (!field.operators.includes(next.operator)) next.operator = field.operators[0];
      next.value = text(next.value);
      this._rules[index] = next;
      this.sync();
      this.changed();
      return true;
    }
    get maxRules() {
      const n = Number(this.getAttribute("max-rules"));
      return Number.isInteger(n) && n > 0 ? n : 20;
    }
    changed() {
      emit(this, "ui-change", { rules: this.rules, matchMode: this.matchMode });
    }
    sync() {
      if (!this.root) return;
      this.modeSelect.value = this.matchMode;
      this.modeSelect.disabled = this.hasAttribute("disabled");
      this.addButton.disabled = this.hasAttribute("disabled") || !this._fields.length || this._rules.length >= this.maxRules;
      this.rows.replaceChildren(...this._rules.map((rule, index) => {
        const row = h("div", { class: "ui-filter-builder__row" });
        const field = h(
          "select",
          { class: "ui-filter-builder__select", "aria-label": "Field for filter " + (index + 1) },
          ...this._fields.map((item) => h("option", { value: item.key, text: item.label }))
        );
        field.value = rule.field;
        const operators = this.fieldFor(rule.field)?.operators || ["equals"];
        const operator = h(
          "select",
          { class: "ui-filter-builder__select", "aria-label": "Operator for filter " + (index + 1) },
          ...operators.map((item) => h("option", { value: item, text: item.replaceAll("-", " ") }))
        );
        operator.value = rule.operator;
        const input = h("input", { class: "ui-filter-builder__value", type: "text", value: rule.value, "aria-label": "Value for filter " + (index + 1) });
        const remove = h("ui-button", { size: "sm", variant: "subtle", icon: "x", label: "Remove filter " + (index + 1), disabled: this.hasAttribute("disabled") });
        field.disabled = operator.disabled = input.disabled = this.hasAttribute("disabled");
        field.addEventListener("change", () => {
          const selected = this.fieldFor(field.value);
          this.updateRule(index, { field: field.value, operator: selected.operators[0], value: "" });
        });
        operator.addEventListener("change", () => this.updateRule(index, { operator: operator.value }));
        input.addEventListener("change", () => this.updateRule(index, { value: input.value }));
        input.addEventListener("keydown", (event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            this.updateRule(index, { value: input.value });
          }
        });
        remove.addEventListener("click", () => this.removeRule(index));
        row.append(field, operator, input, remove);
        return row;
      }));
    }
  };
  define("ui-filter-builder", UIFilterBuilder);
  var UIJsonViewer = class extends HTMLElement {
    static observedAttributes = ["label", "collapsed-depth", "max-depth", "max-children", "max-nodes"];
    connectedCallback() {
      if (this.root) return;
      this._value = this._value ?? null;
      this.root = h("div", { class: "ui-json-viewer", role: "tree", "aria-label": this.getAttribute("label") || "JSON value" });
      this.replaceChildren(this.root);
      this.refresh();
    }
    attributeChangedCallback() {
      if (this.root) this.refresh();
    }
    get value() {
      return this._value;
    }
    set value(value) {
      this._value = value;
      this.refresh();
    }
    get collapsedDepth() {
      return clamp5(Number(this.getAttribute("collapsed-depth") ?? 2), 0, 20);
    }
    get maxDepth() {
      return clamp5(Number(this.getAttribute("max-depth") ?? 12), 1, 30);
    }
    get maxNodes() {
      return clamp5(Number(this.getAttribute("max-nodes") ?? 2500), 100, 2e4);
    }
    preview(value) {
      if (value === null) return "null";
      if (Array.isArray(value) && value.length === 0) return "[]";
      if (value && typeof value === "object" && Object.keys(value).length === 0) return "{}";
      if (typeof value === "string") return JSON.stringify(value);
      if (typeof value === "undefined") return "undefined";
      if (typeof value === "function") return "[Function]";
      if (typeof value === "bigint") return value.toString() + "n";
      if (typeof value === "number" && !Number.isFinite(value)) return String(value);
      return String(value);
    }
    node(value, key, depth, ancestors, budget) {
      if (budget.count >= budget.max) {
        budget.truncated = true;
        return h("div", { class: "ui-json-viewer__truncated", role: "treeitem", text: "Node limit reached" });
      }
      budget.count++;
      const isObject = value !== null && typeof value === "object";
      const isArray = Array.isArray(value);
      const maxChildren = clamp5(Number(this.getAttribute("max-children") || 500), 1, 2e3);
      const totalKeys = isArray ? value.length : 0;
      const keys = isArray ? Array.from({ length: Math.min(totalKeys, maxChildren) }, (_, index) => String(index)) : [];
      let hasMoreChildren = isArray && totalKeys > keys.length;
      if (isObject && !isArray) {
        for (const childKey in value) {
          if (!Object.prototype.hasOwnProperty.call(value, childKey)) continue;
          if (keys.length >= maxChildren) {
            hasMoreChildren = true;
            break;
          }
          keys.push(childKey);
        }
      }
      const cycle = isObject && ancestors.has(value);
      const branch = isObject && keys.length > 0 && !cycle;
      const row = h("div", { class: "ui-json-viewer__node", role: "treeitem", "aria-level": String(depth + 1) });
      if (!branch) {
        row.append(h("span", { class: "ui-json-viewer__key", text: key == null ? "" : text(key) }), h("span", { class: "ui-json-viewer__value", text: cycle ? "[Circular]" : this.preview(value) }));
        return row;
      }
      const expanded = this._expandAll === true || this._expandAll !== false && depth < this.collapsedDepth;
      const toggle = h("button", { type: "button", class: "ui-json-viewer__toggle", "aria-expanded": String(expanded) }, expanded ? "\u25BE" : "\u25B8");
      const label = h("span", { class: "ui-json-viewer__key", text: (key == null ? "" : text(key) + ": ") + (isArray ? "Array" : "Object") + " (" + keys.length + ")" });
      const group = h("div", { class: "ui-json-viewer__children", role: "group", hidden: !expanded });
      if (depth + 1 >= this.maxDepth) {
        group.append(h("div", { class: "ui-json-viewer__truncated", role: "treeitem", text: "Maximum depth reached" }));
      } else {
        ancestors.add(value);
        for (const childKey of keys) {
          if (budget.count >= budget.max) {
            budget.truncated = true;
            break;
          }
          group.append(this.node(value[childKey], childKey, depth + 1, ancestors, budget));
        }
        if (hasMoreChildren || isObject && keys.length < (isArray ? value.length : keys.length) || budget.truncated) {
          group.append(h("div", { class: "ui-json-viewer__truncated", role: "treeitem", text: budget.truncated ? "Node limit reached" : "Additional items not rendered" }));
        }
        ancestors.delete(value);
      }
      toggle.addEventListener("click", () => {
        const open = group.hidden;
        group.hidden = !open;
        toggle.setAttribute("aria-expanded", String(open));
        toggle.textContent = open ? "\u25BE" : "\u25B8";
      });
      row.append(toggle, label, group);
      return row;
    }
    refresh() {
      if (!this.root) return;
      this.root.setAttribute("aria-label", this.getAttribute("label") || "JSON value");
      const budget = { count: 0, max: this.maxNodes, truncated: false };
      this.root.replaceChildren(this.node(this.value, null, 0, /* @__PURE__ */ new WeakSet(), budget));
    }
    expandAll() {
      this._expandAll = true;
      this.refresh();
    }
    collapseAll() {
      this._expandAll = false;
      this.refresh();
    }
  };
  define("ui-json-viewer", UIJsonViewer);
  var UICodeBlock = class extends HTMLElement {
    static observedAttributes = ["language", "title", "line-numbers", "wrap", "label"];
    connectedCallback() {
      if (this.pre) return;
      this._value = this._value ?? this.textContent;
      this.header = h("div", { class: "ui-code-block__header" });
      this.titleNode = h("span", { class: "ui-code-block__title", text: this.getAttribute("title") || this.getAttribute("language") || "Code" });
      this.copyButton = h("ui-copy-button", { size: "sm", variant: "subtle" });
      this.header.append(this.titleNode, this.copyButton);
      this.pre = h("pre", { class: "ui-code-block__pre", tabindex: "0", "aria-label": this.getAttribute("label") || "Code sample" });
      this.code = h("code");
      this.pre.append(this.code);
      this.replaceChildren(this.header, this.pre);
      this.sync();
    }
    attributeChangedCallback() {
      if (this.pre) this.sync();
    }
    get value() {
      return this._value || "";
    }
    set value(value) {
      this._value = text(value);
      this.sync();
    }
    get language() {
      return this.getAttribute("language") || "";
    }
    set language(value) {
      if (value) this.setAttribute("language", text(value));
      else this.removeAttribute("language");
    }
    get lineNumbers() {
      return this.hasAttribute("line-numbers");
    }
    set lineNumbers(value) {
      this.toggleAttribute("line-numbers", !!value);
    }
    get wrap() {
      return this.hasAttribute("wrap");
    }
    set wrap(value) {
      this.toggleAttribute("wrap", !!value);
    }
    sync() {
      if (!this.pre) return;
      this.titleNode.textContent = this.getAttribute("title") || this.language || "Code";
      this.header.hidden = false;
      this.copyButton.value = this.value;
      this.pre.setAttribute("aria-label", this.getAttribute("label") || "Code sample");
      this.pre.classList.toggle("has-lines", this.lineNumbers);
      this.pre.classList.toggle("is-wrapped", this.wrap);
      this.code.textContent = this.value;
      this.dataset.language = this.language;
      if (this.lineNumbers) this.code.innerHTML = this.value.split("\n").map((line, index) => '<span class="ui-code-block__line"><span class="ui-code-block__number" aria-hidden="true">' + (index + 1) + '</span><span class="ui-code-block__text">' + this.ownerDocument.createTextNode(line).textContent.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;") + "</span></span>").join("\n");
    }
    async copy() {
      return this.copyButton?.copy() || false;
    }
  };
  define("ui-code-block", UICodeBlock);
  var UIDiffViewer = class extends HTMLElement {
    static observedAttributes = ["mode", "label", "max-lines"];
    connectedCallback() {
      if (this.root) return;
      this._before = this._before || "";
      this._after = this._after || "";
      this.header = h("div", { class: "ui-diff-viewer__header" });
      this.summary = h("span", { class: "ui-diff-viewer__summary", "aria-live": "polite" });
      this.root = h("div", { class: "ui-diff-viewer", role: "region", "aria-label": this.getAttribute("label") || "Text differences" });
      this.header.append(this.summary);
      this.replaceChildren(this.header, this.root);
      this.refresh();
    }
    attributeChangedCallback() {
      if (this.root) this.refresh();
    }
    get beforeText() {
      return this._before;
    }
    set beforeText(value) {
      this._before = text(value);
      this.refresh();
    }
    get afterText() {
      return this._after;
    }
    set afterText(value) {
      this._after = text(value);
      this.refresh();
    }
    get mode() {
      return this.getAttribute("mode") === "split" ? "split" : "unified";
    }
    set mode(value) {
      this.setAttribute("mode", value === "split" ? "split" : "unified");
    }
    diff(before, after) {
      const a = before.split("\n"), b = after.split("\n");
      const limit = clamp5(Number(this.getAttribute("max-lines") || 500), 1, 1e3);
      if (a.length > limit || b.length > limit || a.join("").length + b.join("").length > 3e5) return null;
      const width = b.length + 1, cells = (a.length + 1) * width;
      if (cells > 5e5) return null;
      const lcs = new Uint16Array(cells);
      for (let i2 = a.length - 1; i2 >= 0; i2--) for (let j2 = b.length - 1; j2 >= 0; j2--) {
        lcs[i2 * width + j2] = a[i2] === b[j2] ? lcs[(i2 + 1) * width + j2 + 1] + 1 : Math.max(lcs[(i2 + 1) * width + j2], lcs[i2 * width + j2 + 1]);
      }
      const result = [];
      let i = 0, j = 0;
      while (i < a.length || j < b.length) {
        if (i < a.length && j < b.length && a[i] === b[j]) result.push({ type: "context", text: a[i++], old: i, next: ++j });
        else if (i < a.length && (j >= b.length || lcs[(i + 1) * width + j] >= lcs[i * width + j + 1])) {
          result.push({ type: "remove", text: a[i], old: i + 1, next: "" });
          i++;
        } else {
          result.push({ type: "add", text: b[j], old: "", next: j + 1 });
          j++;
        }
      }
      return result;
    }
    refresh() {
      if (!this.root) return;
      this.root.setAttribute("aria-label", this.getAttribute("label") || "Text differences");
      const rows = this.diff(this.beforeText, this.afterText);
      if (!rows) {
        this.summary.textContent = "Diff limit exceeded";
        this.root.replaceChildren(h("p", { class: "ui-diff-viewer__message", text: "This comparison exceeds the configured line or size limit." }));
        emit(this, "ui-error", { reason: "limit-exceeded" });
        return;
      }
      const additions = rows.filter((row) => row.type === "add").length;
      const removals = rows.filter((row) => row.type === "remove").length;
      this.summary.textContent = additions + " additions \xB7 " + removals + " removals";
      this.root.classList.toggle("is-split", this.mode === "split");
      this.root.replaceChildren(...rows.map((row) => {
        const line = h("div", { class: "ui-diff-viewer__line is-" + row.type });
        line.append(
          h("span", { class: "ui-diff-viewer__number", text: row.old }),
          h("span", { class: "ui-diff-viewer__number", text: row.next }),
          h("span", { class: "ui-diff-viewer__sign", text: row.type === "add" ? "+" : row.type === "remove" ? "\u2212" : " " }),
          h("code", { class: "ui-diff-viewer__text", text: row.text || " " })
        );
        return line;
      }));
    }
  };
  define("ui-diff-viewer", UIDiffViewer);
  var UIDurationInput = class extends HTMLElement {
    static observedAttributes = ["value", "name", "label", "placeholder", "min", "max", "step", "disabled", "required"];
    connectedCallback() {
      if (this.input) {
        this.attachFormReset();
        this.sync();
        return;
      }
      this._value = this.parseSeconds(this.getAttribute("value") || "0");
      this._defaultValue = this._value;
      this._draft = null;
      this.input = h("input", {
        class: "ui-duration-input__control",
        type: "text",
        inputmode: "numeric",
        autocomplete: "off",
        spellcheck: "false",
        placeholder: this.getAttribute("placeholder") || "mm:ss",
        "aria-label": this.getAttribute("label") || "Duration"
      });
      this.hiddenValue = h("input", { type: "hidden", name: this.getAttribute("name") || "" });
      this.input.addEventListener("input", () => this.onInput());
      this.input.addEventListener("change", () => this.commit());
      this.input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          this.commit();
        }
      });
      this.replaceChildren(this.input, this.hiddenValue);
      this.sync();
      this.attachFormReset();
    }
    attachFormReset() {
      this._formResetCleanup?.();
      this._formResetCleanup = bindFormReset(this, () => this.formResetCallback());
    }
    formResetCallback() {
      this._value = this._defaultValue;
      this._draft = null;
      this.setAttribute("value", String(this._defaultValue));
      this.sync();
      emit(this, "ui-reset", { value: this.value });
    }
    disconnectedCallback() {
      this._formResetCleanup?.();
      this._formResetCleanup = null;
    }
    attributeChangedCallback(name, oldValue, value) {
      if (!this.input || oldValue === value) return;
      if (name === "value") {
        this._draft = null;
        const parsed = this.parseSeconds(value);
        if (parsed != null) this._value = parsed;
      }
      this.sync();
    }
    parseSeconds(value) {
      const raw = text(value).trim();
      if (/^[0-9]{1,9}$/.test(raw)) {
        const seconds2 = Number(raw);
        return Number.isSafeInteger(seconds2) ? seconds2 : null;
      }
      const parts = raw.split(":");
      if (parts.length < 2 || parts.length > 3 || parts.some((part) => !/^[0-9]{1,6}$/.test(part))) return null;
      const numbers = parts.map(Number);
      if (numbers.slice(1).some((part) => part > 59)) return null;
      const seconds = parts.length === 3 ? numbers[0] * 3600 + numbers[1] * 60 + numbers[2] : numbers[0] * 60 + numbers[1];
      return Number.isSafeInteger(seconds) ? seconds : null;
    }
    formatSeconds(value) {
      const seconds = Math.max(0, Math.floor(value));
      const hours = Math.floor(seconds / 3600), minutes = Math.floor(seconds % 3600 / 60), rest = seconds % 60;
      return hours ? [hours, String(minutes).padStart(2, "0"), String(rest).padStart(2, "0")].join(":") : [minutes, String(rest).padStart(2, "0")].join(":");
    }
    get value() {
      return this._value ?? null;
    }
    set value(value) {
      const number = Number(value);
      if (!Number.isSafeInteger(number) || number < 0) throw new RangeError("Duration value must be a non-negative safe integer in seconds.");
      this._value = this.clampValue(number);
      this._draft = null;
      this.setAttribute("value", String(this._value));
      this.sync();
    }
    get disabled() {
      return this.hasAttribute("disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    get required() {
      return this.hasAttribute("required");
    }
    set required(value) {
      this.toggleAttribute("required", !!value);
    }
    get bounds() {
      const minRaw = this.getAttribute("min"), maxRaw = this.getAttribute("max");
      const min = minRaw == null || minRaw.trim() === "" ? 0 : Number(minRaw);
      const max = maxRaw == null || maxRaw.trim() === "" ? Number.MAX_SAFE_INTEGER : Number(maxRaw);
      return Number.isSafeInteger(min) && min >= 0 && Number.isSafeInteger(max) && max >= min ? { min, max } : null;
    }
    clampValue(value) {
      const bounds = this.bounds;
      if (!bounds) throw new RangeError("Duration min and max must be non-negative safe integers, with max greater than or equal to min.");
      return clamp5(value, bounds.min, bounds.max);
    }
    onInput() {
      this._draft = this.input.value;
      const parsed = this.parseSeconds(this._draft);
      if (parsed != null) this._value = parsed;
      this.sync();
      if (parsed == null || !this.checkValidity()) emit(this, "ui-invalid", { value: this._draft, reason: "invalid-duration" });
      else emit(this, "ui-input", { value: parsed });
    }
    commit() {
      if (this.disabled) return false;
      const raw = this.input.value;
      const parsed = this.parseSeconds(raw);
      if (parsed == null || !this.bounds || this.required && parsed <= 0) {
        this._draft = raw;
        this.sync();
        emit(this, "ui-invalid", { value: this._draft, reason: "invalid-duration" });
        return false;
      }
      this._value = this.clampValue(parsed);
      this._draft = null;
      this.setAttribute("value", String(this._value));
      this.sync();
      emit(this, "ui-change", { value: this.value });
      return true;
    }
    checkValidity() {
      if (this.disabled || this.input?.matches(":disabled")) return true;
      const parsed = this._draft == null ? this._value : this.parseSeconds(this._draft);
      const bounds = this.bounds;
      return !!bounds && parsed != null && (!this.required || parsed > 0) && parsed >= bounds.min && parsed <= bounds.max;
    }
    reportValidity() {
      const valid = this.checkValidity();
      if (!valid) {
        this.input?.setAttribute("aria-invalid", "true");
        emit(this, "ui-invalid", { value: this._draft ?? this.value, reason: "constraint-validation" });
        this.input?.focus();
      }
      return valid;
    }
    focus(options) {
      this.input?.focus(options);
    }
    sync() {
      if (!this.input) return;
      this.input.disabled = this.disabled;
      this.input.value = this._draft ?? this.formatSeconds(this._value || 0);
      this.input.setAttribute("aria-label", this.getAttribute("label") || "Duration");
      const valid = this.checkValidity();
      this.input.required = this.hasAttribute("required");
      this.input.setCustomValidity(valid ? "" : "Enter a valid duration within the allowed range.");
      this.hiddenValue.name = this.disabled || !valid ? "" : this.getAttribute("name") || "";
      this.hiddenValue.value = this.checkValidity() ? String(this._value || 0) : "";
      this.input.setAttribute("aria-invalid", String(!valid));
    }
  };
  define("ui-duration-input", UIDurationInput);
  var UIActivityFeed = class extends HTMLElement {
    static observedAttributes = ["label", "max-items"];
    connectedCallback() {
      if (this.list) return;
      this._items = this._items || [];
      this.list = h("ol", {
        class: "ui-activity-feed__list",
        role: "log",
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-label": this.getAttribute("label") || "Activity"
      });
      this.replaceChildren(this.list);
      this.render();
    }
    attributeChangedCallback() {
      if (this.list) this.render();
    }
    get items() {
      return this._items.map((item) => ({ ...item }));
    }
    set items(value) {
      this._items = Array.isArray(value) ? value.filter((item) => item && typeof item === "object").map((item) => ({ ...item })) : [];
      this._items = this._items.slice(-this.maxItems);
      this.render();
    }
    get maxItems() {
      return clamp5(Number(this.getAttribute("max-items") || 100), 1, 1e3);
    }
    add(item) {
      if (!item || typeof item !== "object" || !text(item.title).trim()) return false;
      const normalized = { ...item, id: text(item.id || uid("activity")), title: text(item.title) };
      if (this._items.some((entry) => entry.id === normalized.id)) return false;
      this._items.push(normalized);
      this._items = this._items.slice(-this.maxItems);
      this.render();
      emit(this, "ui-add", { item: { ...normalized } });
      return true;
    }
    removeItem(id) {
      const index = this._items.findIndex((item) => item.id === String(id));
      if (index < 0) return false;
      this._items.splice(index, 1);
      this.render();
      return true;
    }
    clear() {
      if (!this._items.length) return false;
      this._items = [];
      this.render();
      return true;
    }
    render() {
      if (!this.list) return;
      this.list.setAttribute("aria-label", this.getAttribute("label") || "Activity");
      this.list.replaceChildren(...this._items.map((item) => {
        const entry = h("li", { class: "ui-activity-feed__item" });
        const marker = h("span", { class: "ui-activity-feed__marker", "aria-hidden": "true" }, h("ui-icon", { name: item.icon || "bell", size: "15" }));
        const heading = h("div", { class: "ui-activity-feed__heading" }, h("strong", { text: item.title }));
        if (item.actor) heading.append(h("span", { class: "ui-activity-feed__actor", text: item.actor }));
        const time = h("time", { class: "ui-activity-feed__time", text: item.time || "" });
        if (item.datetime) time.setAttribute("datetime", text(item.datetime));
        const body = h("div", { class: "ui-activity-feed__body" }, heading, time);
        if (item.description) body.append(h("p", { class: "ui-activity-feed__description", text: item.description }));
        if (item.status) entry.dataset.status = text(item.status);
        entry.append(marker, body);
        return entry;
      }));
    }
  };
  define("ui-activity-feed", UIActivityFeed);

  // src/js/authentication/security/password-strength.js
  var common = /* @__PURE__ */ new Set(["password", "password1", "12345678", "qwerty123", "letmein", "admin123", "welcome123"]);
  function assessPasswordStrength(password, { minLength = 12 } = {}) {
    const value = String(password ?? "");
    const checks = { length: [...value].length >= minLength, lowercase: /[a-z]/.test(value), uppercase: /[A-Z]/.test(value), number: /\d/.test(value), symbol: /[^A-Za-z0-9]/.test(value), notCommon: !common.has(value.toLowerCase()), notRepeated: !/^(.)\1+$/.test(value) };
    const score = Object.values(checks).filter(Boolean).length;
    return { score, maxScore: 7, checks, valid: Object.values(checks).every(Boolean), level: score <= 2 ? "weak" : score <= 4 ? "fair" : score <= 6 ? "good" : "strong" };
  }
  var passwordStrength = assessPasswordStrength;

  // src/js/authentication/shared.js
  var AUTH_EVENTS = Object.freeze({ start: "ui-auth-start", success: "ui-auth-success", error: "ui-auth-error", cancel: "ui-auth-cancel" });
  function authError(message, code = "auth_error") {
    const error = new Error(message);
    error.name = "AuthenticationError";
    error.code = code;
    return error;
  }
  function dispatchAuth(target, type, detail = {}) {
    if (target?.dispatchEvent) emit(target, type, detail);
  }
  function requireEndpoint(url) {
    if (typeof url !== "string" || !url.trim()) throw new TypeError("A backend endpoint URL is required.");
    const parsed = new URL(url, globalThis.location?.href || "https://localhost/");
    if (globalThis.location && parsed.origin !== location.origin && parsed.protocol !== "https:") throw new TypeError("Cross-origin authentication endpoints must use HTTPS.");
    return parsed.href;
  }
  async function postJSON(url, body = {}, options = {}) {
    const fetcher = options.fetch || globalThis.fetch;
    if (typeof fetcher !== "function") throw authError("Fetch is unavailable.", "fetch_unavailable");
    const response = await fetcher(requireEndpoint(url), { method: "POST", credentials: options.credentials || "same-origin", headers: { Accept: "application/json", "Content-Type": "application/json", ...options.headers }, body: JSON.stringify(body), signal: options.signal });
    let data = null;
    if (response.headers?.get?.("content-type")?.includes("json")) data = await response.json();
    if (!response.ok) throw authError(data?.message || `Authentication request failed (${response.status}).`, data?.code || "request_failed");
    return data;
  }
  function secureRandom(length = 32) {
    if (!globalThis.crypto?.getRandomValues) throw authError("A secure browser context is required.", "crypto_unavailable");
    return crypto.getRandomValues(new Uint8Array(length));
  }
  function base64url(bytes) {
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  // src/js/authentication/methods/passkey.js
  var BASE64URL = /^[A-Za-z0-9_-]+$/;
  var ALLOWED_TRANSPORTS = /* @__PURE__ */ new Set(["usb", "nfc", "ble", "internal", "hybrid"]);
  var VERIFICATION = /* @__PURE__ */ new Set(["required", "preferred", "discouraged"]);
  var ATTACHMENT = /* @__PURE__ */ new Set(["platform", "cross-platform"]);
  var COSE_ALGORITHMS = /* @__PURE__ */ new Set([-7, -257, -8, -37, -38, -39]);
  var ATTESTATION = /* @__PURE__ */ new Set(["none", "indirect", "direct", "enterprise"]);
  function decodeBase64url(value, label, { min = 1, max = 2048 } = {}) {
    if (typeof value !== "string" || !value || !BASE64URL.test(value) || value.length % 4 === 1) {
      throw authError("The passkey server returned an invalid " + label + ".", "invalid_options");
    }
    let bytes;
    try {
      const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
      const binary = atob(normalized + "=".repeat((4 - normalized.length % 4) % 4));
      bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    } catch {
      throw authError("The passkey server returned an invalid " + label + ".", "invalid_options");
    }
    if (bytes.length < min || bytes.length > max || encodeBase64url(bytes) !== value) {
      throw authError("The passkey server returned an invalid " + label + ".", "invalid_options");
    }
    return bytes;
  }
  function encodeBase64url(value) {
    if (value == null) return void 0;
    const bytes = value instanceof Uint8Array ? value : new Uint8Array(value);
    let binary = "";
    for (let offset = 0; offset < bytes.length; offset += 32768) {
      binary += String.fromCharCode(...bytes.subarray(offset, offset + 32768));
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }
  function encodeCredentialBytes(value, label, { min = 1, max = 262144 } = {}) {
    if (!value || !Number.isSafeInteger(value.byteLength) || value.byteLength < min || value.byteLength > max) {
      throw authError("The browser returned invalid " + label + " data.", "invalid_credential");
    }
    const encoded = encodeBase64url(value);
    if (!encoded) throw authError("The browser returned invalid " + label + " data.", "invalid_credential");
    return encoded;
  }
  function validateTimeout(value) {
    if (value == null) return;
    if (!Number.isFinite(value) || value < 1 || value > 6e5) {
      throw authError("The passkey server returned an invalid timeout.", "invalid_options");
    }
  }
  function validateUserVerification(value) {
    if (value != null && !VERIFICATION.has(value)) {
      throw authError("The passkey server returned an invalid user-verification policy.", "invalid_options");
    }
  }
  function validateRpId(rpId) {
    if (rpId == null) return;
    if (typeof rpId !== "string" || !rpId.trim() || /[\s/:?#@]/.test(rpId)) {
      throw authError("The passkey server returned an invalid relying-party ID.", "invalid_options");
    }
    const host = globalThis.location?.hostname?.toLowerCase();
    const normalized = rpId.toLowerCase();
    if (host && host !== normalized && !host.endsWith("." + normalized)) {
      throw authError("The relying-party ID does not match this site.", "invalid_options");
    }
  }
  function credentialDescriptors(input, label) {
    if (input == null) return [];
    if (!Array.isArray(input) || input.length > 100) {
      throw authError("The passkey server returned an invalid " + label + ".", "invalid_options");
    }
    return input.map((descriptor) => {
      if (!descriptor || descriptor.type !== "public-key") {
        throw authError("The passkey server returned an invalid " + label + ".", "invalid_options");
      }
      const normalized = { ...descriptor, id: decodeBase64url(descriptor.id, label + " credential ID", { max: 1024 }) };
      if (descriptor.transports != null) {
        if (!Array.isArray(descriptor.transports) || descriptor.transports.some((item) => !ALLOWED_TRANSPORTS.has(item))) {
          throw authError("The passkey server returned invalid credential transports.", "invalid_options");
        }
        normalized.transports = [...new Set(descriptor.transports)];
      }
      return normalized;
    });
  }
  function normalizeOptions(input, registration = false) {
    const source = input?.publicKey || input;
    if (!source || typeof source !== "object" || Array.isArray(source)) {
      throw authError("The passkey server returned malformed options.", "invalid_options");
    }
    const result = { ...source, challenge: decodeBase64url(source.challenge, "challenge", { min: 16, max: 1024 }) };
    validateTimeout(source.timeout);
    validateUserVerification(source.userVerification);
    validateRpId(registration ? source.rp?.id : source.rpId);
    if (registration) {
      if (!source.rp || typeof source.rp.name !== "string" || !source.rp.name.trim() || !source.user || typeof source.user.name !== "string" || !source.user.name.trim() || typeof source.user.displayName !== "string" || !source.user.displayName.trim()) {
        throw authError("The passkey server returned incomplete registration options.", "invalid_options");
      }
      result.user = {
        ...source.user,
        id: decodeBase64url(source.user.id, "user ID", { max: 64 })
      };
      if (!Array.isArray(source.pubKeyCredParams) || !source.pubKeyCredParams.length || source.pubKeyCredParams.length > 32 || source.pubKeyCredParams.some((item) => item?.type !== "public-key" || !Number.isInteger(item.alg) || !COSE_ALGORITHMS.has(item.alg))) {
        throw authError("The passkey server returned invalid public-key credential algorithms.", "invalid_options");
      }
      if (source.attestation != null && !ATTESTATION.has(source.attestation)) {
        throw authError("The passkey server returned an invalid attestation preference.", "invalid_options");
      }
      result.excludeCredentials = credentialDescriptors(source.excludeCredentials, "excluded credentials");
      if (source.authenticatorSelection != null) {
        const selection = source.authenticatorSelection;
        if (!selection || typeof selection !== "object" || Array.isArray(selection) || selection.authenticatorAttachment != null && !ATTACHMENT.has(selection.authenticatorAttachment) || selection.userVerification != null && !VERIFICATION.has(selection.userVerification) || selection.residentKey != null && !["required", "preferred", "discouraged"].includes(selection.residentKey) || selection.requireResidentKey != null && typeof selection.requireResidentKey !== "boolean") {
          throw authError("The passkey server returned invalid authenticator-selection options.", "invalid_options");
        }
      }
    } else {
      result.allowCredentials = credentialDescriptors(source.allowCredentials, "allowed credentials");
    }
    return result;
  }
  function serializeCredential(credential) {
    if (!credential || credential.type !== "public-key" || !credential.response) {
      throw authError("The browser returned an invalid passkey credential.", "invalid_credential");
    }
    const response = credential.response;
    const rawId = encodeCredentialBytes(credential.rawId, "credential ID", { max: 1024 });
    if (typeof credential.id !== "string" || credential.id !== rawId) {
      throw authError("The browser returned an inconsistent passkey credential ID.", "invalid_credential");
    }
    const common2 = {
      clientDataJSON: encodeCredentialBytes(response.clientDataJSON, "client data", { max: 8192 })
    };
    let serialized;
    if (response.attestationObject) {
      const transports = typeof response.getTransports === "function" ? response.getTransports() : [];
      serialized = {
        ...common2,
        attestationObject: encodeCredentialBytes(response.attestationObject, "attestation", { max: 262144 }),
        transports: Array.isArray(transports) ? [...new Set(transports.filter((item) => ALLOWED_TRANSPORTS.has(item)))] : []
      };
    } else {
      serialized = {
        ...common2,
        authenticatorData: encodeCredentialBytes(response.authenticatorData, "authenticator", { min: 37, max: 16384 }),
        signature: encodeCredentialBytes(response.signature, "assertion signature", { max: 8192 }),
        userHandle: response.userHandle == null ? void 0 : encodeCredentialBytes(response.userHandle, "user handle", { max: 64 })
      };
    }
    return {
      id: credential.id,
      rawId,
      type: credential.type,
      authenticatorAttachment: credential.authenticatorAttachment || null,
      response: serialized,
      clientExtensionResults: credential.getClientExtensionResults?.() || {}
    };
  }
  function supported() {
    return typeof globalThis.PublicKeyCredential === "function" && !!globalThis.navigator?.credentials && typeof globalThis.navigator.credentials.create === "function" && typeof globalThis.navigator.credentials.get === "function";
  }
  async function platformAuthenticatorAvailable() {
    if (typeof globalThis.PublicKeyCredential?.isUserVerifyingPlatformAuthenticatorAvailable !== "function") return false;
    try {
      return await globalThis.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    } catch {
      return false;
    }
  }
  async function requestCredential(method, options) {
    if (!supported()) throw authError("Passkeys are not supported in this browser.", "unsupported");
    const { optionsUrl, verifyUrl, fetch: fetch2, signal } = options || {};
    if (!optionsUrl || !verifyUrl) throw new TypeError("Passkey optionsUrl and verifyUrl are required.");
    const response = await postJSON(optionsUrl, {}, { fetch: fetch2, signal });
    const publicKey = normalizeOptions(response, method === "create");
    let credential;
    try {
      credential = method === "create" ? await navigator.credentials.create({ publicKey, signal }) : await navigator.credentials.get({ publicKey, signal });
    } catch (error) {
      if (error?.name === "NotAllowedError") throw authError("The passkey request was cancelled or not allowed.", "cancelled");
      throw error;
    }
    if (!credential) throw authError("The passkey request was cancelled.", "cancelled");
    const serialized = serializeCredential(credential);
    return postJSON(verifyUrl, { credential: serialized }, { fetch: fetch2, signal });
  }
  var passkey = Object.freeze({
    supported,
    isUserVerifyingPlatformAuthenticatorAvailable: platformAuthenticatorAvailable,
    register(options = {}) {
      return requestCredential("create", options);
    },
    authenticate(options = {}) {
      return requestCredential("get", options);
    }
  });

  // src/js/authentication/flows/two-factor.js
  function verifySecondFactor({ challengeId, code, method = "totp" } = {}, { url, fetch: fetch2, signal } = {}) {
    if (!challengeId || !code) throw new TypeError("Challenge ID and verification code are required.");
    return postJSON(url, { challengeId, code, method }, { fetch: fetch2, signal });
  }
  function resendSecondFactor({ challengeId, method = "email" } = {}, { url, fetch: fetch2, signal } = {}) {
    if (!challengeId) throw new TypeError("Challenge ID is required.");
    return postJSON(url, { challengeId, method }, { fetch: fetch2, signal });
  }
  function disableSecondFactor({ password, code } = {}, { url, fetch: fetch2, signal } = {}) {
    if (!password || !code) throw new TypeError("Password and verification code are required.");
    return postJSON(url, { password, code }, { fetch: fetch2, signal });
  }

  // src/js/authentication/controls.js
  var text2 = (node, value) => {
    if (node) node.textContent = value;
  };
  var safeEndpoint = (value) => {
    if (!value) return "";
    const url = new URL(value, globalThis.location?.href || "https://localhost/");
    if (globalThis.location && url.origin !== location.origin && url.protocol !== "https:") throw new TypeError("Cross-origin authentication endpoints must use HTTPS.");
    return url.href;
  };
  var UIAuthPassword = class extends HTMLElement {
    static observedAttributes = ["label", "placeholder", "name", "autocomplete", "required", "disabled", "minlength", "maxlength"];
    connectedCallback() {
      if (this.input) return;
      this._inputId = uid("ui-auth-password");
      this.labelNode = h("label", { class: "ui-auth-label", for: this._inputId, text: this.getAttribute("label") || "Password" });
      this.input = h("input", { id: this._inputId, class: "ui-auth-control", type: "password", name: this.getAttribute("name") || "password", placeholder: this.getAttribute("placeholder") || "Enter a strong password", autocomplete: this.getAttribute("autocomplete") || "new-password", required: bool(this, "required"), minlength: this.getAttribute("minlength") || "8", maxlength: this.getAttribute("maxlength") || "128", "aria-label": this.getAttribute("label") || "Password" });
      this.reveal = h("button", { type: "button", class: "ui-auth-icon-button", "aria-label": "Show password", text: "Show" });
      this.generate = h("button", { type: "button", class: "ui-auth-text-button", text: "Generate" });
      this.copy = h("button", { type: "button", class: "ui-auth-text-button", text: "Copy" });
      this.meter = h("div", { class: "ui-auth-meter", "aria-hidden": "true" }, h("span"));
      this.strengthLabel = h("div", { class: "ui-auth-strength-label", "aria-live": "polite", text: "Use at least 12 characters for a stronger password." });
      this.checks = h("ul", { class: "ui-auth-rules" });
      const row = h("div", { class: "ui-auth-input-row" }, this.input, this.reveal);
      const actions = h("div", { class: "ui-auth-actions" }, this.generate, this.copy);
      this.append(this.labelNode, row, actions, this.meter, this.strengthLabel, this.checks);
      this.input.addEventListener("input", () => this.update(true));
      this.input.addEventListener("change", () => emit(this, "ui-change", { value: this.value, strength: assessPasswordStrength(this.value) }));
      this.input.addEventListener("blur", () => this.update(false));
      this.reveal.addEventListener("click", () => this.setVisible(this.input.type === "password"));
      this.generate.addEventListener("click", () => this.generatePassword());
      this.copy.addEventListener("click", () => this.copyPassword());
      this.update(false);
      this.syncDisabled();
    }
    attributeChangedCallback(name, oldValue, value) {
      if (!this.input || oldValue === value) return;
      if (name === "disabled") this.syncDisabled();
      else if (name === "label") {
        this.labelNode.textContent = value || "Password";
        this.input.setAttribute("aria-label", value || "Password");
      } else if (name === "placeholder") this.input.placeholder = value || "";
      else if (name === "required" || name === "minlength" || name === "maxlength" || name === "autocomplete" || name === "name") {
        if (value == null) this.input.removeAttribute(name);
        else this.input.setAttribute(name, value || "");
      }
    }
    get value() {
      return this.input?.value || "";
    }
    set value(v) {
      if (this.input) {
        this.input.value = String(v ?? "");
        this.update(false);
      }
    }
    get disabled() {
      return bool(this, "disabled");
    }
    set disabled(v) {
      this.toggleAttribute("disabled", !!v);
    }
    setVisible(visible) {
      if (!this.input) return;
      this.input.type = visible ? "text" : "password";
      this.reveal.textContent = visible ? "Hide" : "Show";
      this.reveal.setAttribute("aria-label", visible ? "Hide password" : "Show password");
      this.reveal.setAttribute("aria-pressed", String(!!visible));
    }
    generatePassword() {
      const alphabet2 = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*";
      const bytes = crypto.getRandomValues(new Uint8Array(24));
      this.value = Array.from(bytes, (b) => alphabet2[b & 63]).join("");
      this.input.focus();
      emit(this, "ui-auth-generate", { value: this.value });
    }
    async copyPassword() {
      if (!this.value) return;
      try {
        await navigator.clipboard.writeText(this.value);
        text2(this.copy, "Copied");
        emit(this, "ui-auth-copy", { value: this.value });
      } catch {
        text2(this.copy, "Copy unavailable");
      }
    }
    update(notify) {
      const result = assessPasswordStrength(this.value, { minLength: Number(this.getAttribute("minlength") || 12) });
      this.meter.style.setProperty("--ui-auth-strength", String(result.score / result.maxScore * 100) + "%");
      this.meter.dataset.level = result.level;
      this.strengthLabel.textContent = this.value ? result.level[0].toUpperCase() + result.level.slice(1) + " password \xB7 " + result.score + "/7 checks" : "Use at least 12 characters for a stronger password.";
      const labels = { length: "At least " + (this.getAttribute("minlength") || 12) + " characters", lowercase: "Lowercase letter", uppercase: "Uppercase letter", number: "Number", symbol: "Symbol", notCommon: "Not a commonly used password", notRepeated: "Avoid repeated characters" };
      this.checks.replaceChildren(...Object.entries(result.checks).map(([key, valid]) => h("li", { class: valid ? "is-valid" : "", "data-valid": String(valid) }, h("span", { class: "ui-auth-rule-mark", text: valid ? "\u2713" : "\xB7" }), labels[key])));
      if (notify) emit(this, "ui-input", { value: this.value, strength: result });
    }
    syncDisabled() {
      if (!this.input) return;
      for (const el of [this.input, this.reveal, this.generate, this.copy]) el.disabled = this.disabled;
      this.toggleAttribute("aria-disabled", this.disabled);
    }
    focus(options) {
      this.input?.focus(options);
    }
    checkValidity() {
      return this.input?.checkValidity() ?? true;
    }
    reportValidity() {
      return this.input?.reportValidity() ?? true;
    }
  };
  var UIAuthEmail = class extends HTMLElement {
    static observedAttributes = ["label", "placeholder", "name", "required", "disabled"];
    connectedCallback() {
      if (this.input) return;
      this._inputId = uid("ui-auth-email");
      this.labelNode = h("label", { class: "ui-auth-label", for: this._inputId, text: this.getAttribute("label") || "Email address" });
      this.input = h("input", { id: this._inputId, class: "ui-auth-control", type: "email", name: this.getAttribute("name") || "email", placeholder: this.getAttribute("placeholder") || "you@example.com", autocomplete: "email", required: bool(this, "required"), disabled: bool(this, "disabled"), "aria-label": this.getAttribute("label") || "Email address" });
      this.status = h("div", { class: "ui-auth-status", "aria-live": "polite" });
      this.suggestion = h("button", { type: "button", class: "ui-auth-suggestion", hidden: true });
      this.append(this.labelNode, this.input, this.status, this.suggestion);
      this.input.addEventListener("input", () => this.validate());
      this.input.addEventListener("blur", () => {
        this.input.value = this.value.trim();
        this.validate();
        emit(this, "ui-change", { value: this.value });
      });
      this.suggestion.addEventListener("click", () => {
        this.input.value = this.suggestion.dataset.value || "";
        this.suggestion.hidden = true;
        this.validate();
        emit(this, "ui-change", { value: this.value });
      });
      this.validate();
    }
    get value() {
      return this.input?.value.trim() || "";
    }
    set value(v) {
      if (this.input) {
        this.input.value = String(v ?? "");
        this.validate();
      }
    }
    get disabled() {
      return bool(this, "disabled");
    }
    set disabled(v) {
      this.toggleAttribute("disabled", !!v);
    }
    validate() {
      if (!this.input) return;
      const value = this.value;
      this.suggestion.hidden = true;
      if (!value) {
        text2(this.status, "");
        return;
      }
      if (!this.input.validity.valid) {
        text2(this.status, "Enter a valid email address.");
        this.status.dataset.state = "error";
        return;
      }
      const [local, domain] = value.split("@");
      const fixes = { "gmial.com": "gmail.com", "gmal.com": "gmail.com", "gmai.com": "gmail.com", "yaho.com": "yahoo.com", "hotmal.com": "hotmail.com", "outlok.com": "outlook.com" };
      if (fixes[domain?.toLowerCase()]) {
        const corrected = local + "@" + fixes[domain.toLowerCase()];
        this.suggestion.dataset.value = corrected;
        this.suggestion.textContent = "Did you mean " + corrected + "?";
        this.suggestion.hidden = false;
        text2(this.status, "Check the email domain.");
        this.status.dataset.state = "warning";
      } else {
        text2(this.status, "Email format looks valid.");
        this.status.dataset.state = "success";
      }
      emit(this, "ui-input", { value });
    }
    attributeChangedCallback(name, oldValue, value) {
      if (!this.input || oldValue === value) return;
      if (name === "disabled" || name === "required") this.input[name] = this.hasAttribute(name);
      else if (name === "label") {
        this.labelNode.textContent = value || "Email address";
        this.input.setAttribute("aria-label", value || "Email address");
      } else if (name === "placeholder") this.input.placeholder = value || "";
      else if (name === "name") this.input.name = value || "email";
    }
    focus(options) {
      this.input?.focus(options);
    }
    checkValidity() {
      return this.input?.checkValidity() ?? true;
    }
    reportValidity() {
      return this.input?.reportValidity() ?? true;
    }
  };
  var UIAuthUsername = class extends HTMLElement {
    static observedAttributes = ["label", "placeholder", "name", "minlength", "maxlength", "availability-url", "disabled"];
    connectedCallback() {
      if (this.input) return;
      this._inputId = uid("ui-auth-username");
      this.labelNode = h("label", { class: "ui-auth-label", for: this._inputId, text: this.getAttribute("label") || "Username" });
      this.input = h("input", { id: this._inputId, class: "ui-auth-control", type: "text", name: this.getAttribute("name") || "username", placeholder: this.getAttribute("placeholder") || "Choose a username", autocomplete: "username", minlength: this.getAttribute("minlength") || "3", maxlength: this.getAttribute("maxlength") || "24", pattern: "[A-Za-z0-9_-]+", "aria-label": this.getAttribute("label") || "Username" });
      this.status = h("div", { class: "ui-auth-status", "aria-live": "polite" });
      this.rules = h("div", { class: "ui-auth-hint", text: "3\u201324 characters \xB7 letters, numbers, underscores or hyphens" });
      this.append(this.labelNode, this.input, this.status, this.rules);
      this.syncRules();
      this.input.addEventListener("input", () => this.validate());
      this.input.addEventListener("change", () => emit(this, "ui-change", { value: this.value }));
      this.input.addEventListener("blur", () => this.checkAvailability());
      this.syncDisabled();
    }
    disconnectedCallback() {
      clearTimeout(this.timer);
      this.controller?.abort();
      this.controller = null;
    }
    attributeChangedCallback(name, oldValue, value) {
      if (!this.input || oldValue === value) return;
      if (name === "disabled") {
        if (this.disabled) {
          clearTimeout(this.timer);
          this.controller?.abort();
        }
        this.syncDisabled();
      } else if (name === "availability-url") {
        clearTimeout(this.timer);
        this.controller?.abort();
        this.validate();
      } else if (name === "label") {
        this.labelNode.textContent = value || "Username";
        this.input.setAttribute("aria-label", value || "Username");
      } else if (name === "placeholder") this.input.placeholder = value || "";
      else if (name === "name") this.input.name = value || "username";
      else if (name === "minlength" || name === "maxlength") {
        this.syncRules();
        this.validate();
      }
    }
    get value() {
      return this.input?.value.trim() || "";
    }
    set value(v) {
      if (this.input) {
        this.input.value = String(v ?? "");
        this.validate();
      }
    }
    get disabled() {
      return bool(this, "disabled");
    }
    set disabled(v) {
      this.toggleAttribute("disabled", !!v);
    }
    get minLength() {
      const raw = this.getAttribute("minlength"), value = Number(raw);
      return raw !== null && raw !== "" && Number.isInteger(value) && value >= 0 && value <= 128 ? value : 3;
    }
    get maxLength() {
      const raw = this.getAttribute("maxlength"), value = Number(raw);
      return raw !== null && raw !== "" && Number.isInteger(value) && value >= 0 && value <= 128 ? Math.max(this.minLength, value) : Math.max(24, this.minLength);
    }
    isValidUsername(value) {
      return value.length >= this.minLength && value.length <= this.maxLength && /^[A-Za-z0-9_-]+$/.test(value);
    }
    syncRules() {
      if (!this.input) return;
      this.input.minLength = this.minLength;
      this.input.maxLength = this.maxLength;
      if (this.rules) this.rules.textContent = `${this.minLength}\u2013${this.maxLength} characters \xB7 letters, numbers, underscores or hyphens`;
    }
    validate() {
      if (!this.input) return;
      this.controller?.abort();
      this.controller = null;
      const value = this.value;
      this.input.setCustomValidity("");
      if (!value) {
        text2(this.status, "");
        this.status.dataset.state = "";
        return;
      }
      if (!this.isValidUsername(value)) {
        const message = `Use ${this.minLength}\u2013${this.maxLength} characters with letters, numbers, underscores or hyphens.`;
        this.input.setCustomValidity(message);
        text2(this.status, message);
        this.status.dataset.state = "error";
        return;
      }
      text2(this.status, "Username format looks good.");
      this.status.dataset.state = "success";
      clearTimeout(this.timer);
      if (this.hasAttribute("availability-url") && !this.disabled) {
        text2(this.status, "Checking availability\u2026");
        this.status.dataset.state = "loading";
        this.timer = setTimeout(() => this.checkAvailability(), 350);
      }
      emit(this, "ui-input", { value });
    }
    async checkAvailability() {
      clearTimeout(this.timer);
      const endpoint = this.getAttribute("availability-url");
      if (this.disabled || !this.isConnected || !endpoint || !this.value || !this.isValidUsername(this.value)) return;
      this.controller?.abort();
      const controller = new AbortController();
      this.controller = controller;
      const checked = this.value;
      text2(this.status, "Checking availability\u2026");
      this.status.dataset.state = "loading";
      try {
        const response = await fetch(safeEndpoint(endpoint), { method: "POST", credentials: "same-origin", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ username: checked }), signal: controller.signal });
        const data = await response.json();
        if (controller.signal.aborted || this.controller !== controller || !this.isConnected || this.value !== checked) return;
        if (!response.ok) throw new Error(data?.message || "Availability check failed.");
        const available = data?.available === true;
        text2(this.status, available ? "Username is available." : data?.available === false ? "That username is already taken." : "Availability could not be confirmed.");
        this.status.dataset.state = available ? "success" : data?.available === false ? "error" : "warning";
        emit(this, "ui-auth-availability", { username: checked, available: typeof data?.available === "boolean" ? data.available : null });
      } catch (error) {
        if (controller.signal.aborted || this.controller !== controller || !this.isConnected || error?.name === "AbortError") return;
        text2(this.status, error.message || "Could not check availability.");
        this.status.dataset.state = "warning";
      } finally {
        if (this.controller === controller) this.controller = null;
      }
    }
    syncDisabled() {
      if (this.input) this.input.disabled = bool(this, "disabled");
    }
    focus(options) {
      this.input?.focus(options);
    }
    checkValidity() {
      return this.input?.checkValidity() ?? true;
    }
    reportValidity() {
      return this.input?.reportValidity() ?? true;
    }
  };
  var UIAuthPasskey = class extends HTMLElement {
    static observedAttributes = ["action", "options-url", "verify-url", "label", "disabled"];
    connectedCallback() {
      if (this.button) {
        this.sync();
        return;
      }
      this.button = h("button", { type: "button", class: "ui-auth-passkey-button" }, h("span", { class: "ui-auth-passkey-icon" }, h("ui-icon", { name: "shield" })), h("span", { class: "ui-auth-passkey-copy" }, h("strong", { text: this.getAttribute("label") || "Continue with a passkey" }), h("small", { text: "Use your device screen lock or security key" })), h("span", { class: "ui-auth-passkey-arrow", text: "\u2197" }));
      this.status = h("p", { class: "ui-auth-status", "aria-live": "polite" });
      this.append(this.button, this.status);
      this.button.addEventListener("click", () => this.run());
      this.sync();
    }
    disconnectedCallback() {
      this._runId = (this._runId || 0) + 1;
      this._runController?.abort();
      this._runController = null;
      this._running = false;
      if (this.button) delete this.button.dataset.loading;
    }
    attributeChangedCallback(name) {
      if (!this.button) return;
      if (name === "label") this.button.querySelector("strong").textContent = this.getAttribute("label") || "Continue with a passkey";
      if (name === "disabled") this._runController?.abort();
      this.sync();
    }
    get disabled() {
      return bool(this, "disabled");
    }
    set disabled(v) {
      this.toggleAttribute("disabled", !!v);
    }
    sync() {
      if (!this.button) return;
      const supported2 = passkey.supported();
      this.button.disabled = bool(this, "disabled") || !supported2 || !!this._running;
      if (!supported2) text2(this.status, "Passkeys are not supported in this browser.");
    }
    async run() {
      if (!this.button || this.button.disabled || this._running || !this.isConnected) return;
      const action = this.getAttribute("action") === "register" ? "register" : "authenticate";
      const optionsUrl = this.getAttribute("options-url"), verifyUrl = this.getAttribute("verify-url");
      if (!optionsUrl || !verifyUrl) {
        text2(this.status, "Configure options-url and verify-url to connect your authentication server.");
        this.status.dataset.state = "warning";
        emit(this, "ui-auth-error", { code: "configuration_missing" });
        return;
      }
      const controller = new AbortController();
      const runId = (this._runId || 0) + 1;
      this._runId = runId;
      this._runController = controller;
      this._running = true;
      this.sync();
      this.button.dataset.loading = "true";
      text2(this.status, action === "register" ? "Waiting for your device\u2026" : "Requesting passkey\u2026");
      try {
        const result = await passkey[action]({ optionsUrl, verifyUrl, signal: controller.signal });
        if (controller.signal.aborted || !this.isConnected || this._runId !== runId) return;
        text2(this.status, action === "register" ? "Passkey registered." : "Signed in with passkey.");
        this.status.dataset.state = "success";
        emit(this, "ui-auth-success", { action, result });
      } catch (error) {
        if (controller.signal.aborted || error?.name === "AbortError" || !this.isConnected || this._runId !== runId) return;
        text2(this.status, error.message || "Passkey request failed.");
        this.status.dataset.state = "error";
        emit(this, "ui-auth-error", { action, error });
      } finally {
        if (this._runController === controller) {
          this._runController = null;
          this._running = false;
          if (this.button) {
            delete this.button.dataset.loading;
            this.sync();
          }
        }
      }
    }
  };
  var UIAuthVerification = class extends HTMLElement {
    static observedAttributes = ["challenge-id", "verify-url", "resend-url", "method", "length", "label", "disabled"];
    connectedCallback() {
      if (this.code) {
        this.sync();
        return;
      }
      this.heading = h("div", { class: "ui-auth-label", text: this.getAttribute("label") || "Verify it\u2019s you" });
      this.description = h("p", { class: "ui-auth-hint", text: "Enter the one-time code from your authenticator or message." });
      this.code = h("ui-otp-input", { length: this.getAttribute("length") || "6", label: "One-time verification code", autocomplete: "one-time-code" });
      this.verify = h("ui-button", { variant: "primary" }, "Verify code");
      this.resend = h("button", { type: "button", class: "ui-auth-text-button" }, "Resend code");
      this.status = h("p", { class: "ui-auth-status", "aria-live": "polite" });
      this.append(this.heading, this.description, this.code, this.verify, this.resend, this.status);
      this.verify.addEventListener("click", () => this.submit());
      this.resend.addEventListener("click", () => this.sendAgain());
      this.code.addEventListener("ui-change", () => {
        if (this.code.value.length === this.code.length) this.submit();
      });
      this.sync();
    }
    attributeChangedCallback(name) {
      if (!this.code) return;
      if (name === "length") this.code.setAttribute("length", this.getAttribute("length") || "6");
      if (name === "label") this.heading.textContent = this.getAttribute("label") || "Verify it\u2019s you";
      if (name === "disabled") {
        this._verifyController?.abort();
        this._resendController?.abort();
      }
      this.sync();
    }
    get disabled() {
      return bool(this, "disabled");
    }
    set disabled(v) {
      this.toggleAttribute("disabled", !!v);
    }
    get value() {
      return this.code?.value || "";
    }
    set value(v) {
      if (this.code) this.code.value = String(v ?? "");
    }
    disconnectedCallback() {
      this._verifyController?.abort();
      this._resendController?.abort();
      this._verifyController = null;
      this._resendController = null;
      this.busy = false;
      this.cooldownActive = false;
      clearInterval(this.cooldown);
      this.cooldown = null;
    }
    async submit() {
      const url = this.getAttribute("verify-url"), challengeId = this.getAttribute("challenge-id");
      if (this.disabled || this.busy || !this.isConnected) return;
      if (!url || !challengeId) {
        text2(this.status, "Configure challenge-id and verify-url first.");
        this.status.dataset.state = "warning";
        return;
      }
      if (this.value.length !== this.code.length) {
        text2(this.status, "Enter the complete code.");
        this.status.dataset.state = "error";
        return;
      }
      const controller = new AbortController();
      this._verifyController = controller;
      const code = this.value;
      this.busy = true;
      this.sync();
      text2(this.status, "Verifying code\u2026");
      try {
        const result = await verifySecondFactor({ challengeId, code, method: this.getAttribute("method") || "totp" }, { url, signal: controller.signal });
        if (controller.signal.aborted || !this.isConnected || this._verifyController !== controller) return;
        text2(this.status, "Code verified.");
        this.status.dataset.state = "success";
        emit(this, "ui-auth-success", { result, code });
      } catch (error) {
        if (controller.signal.aborted || error?.name === "AbortError" || !this.isConnected || this._verifyController !== controller) return;
        text2(this.status, error.message || "That code could not be verified.");
        this.status.dataset.state = "error";
        emit(this, "ui-auth-error", { error });
      } finally {
        if (this._verifyController === controller) {
          this._verifyController = null;
          this.busy = false;
          if (this.code) this.sync();
        }
      }
    }
    async sendAgain() {
      const url = this.getAttribute("resend-url"), challengeId = this.getAttribute("challenge-id");
      if (this.disabled || this._resendController || !this.isConnected) return;
      if (!url || !challengeId) {
        text2(this.status, "Configure challenge-id and resend-url first.");
        this.status.dataset.state = "warning";
        return;
      }
      const controller = new AbortController();
      this._resendController = controller;
      this.sync();
      text2(this.status, "Sending a new code\u2026");
      try {
        await resendSecondFactor({ challengeId, method: this.getAttribute("method") || "email" }, { url, signal: controller.signal });
        if (controller.signal.aborted || !this.isConnected || this._resendController !== controller) return;
        text2(this.status, "A new code has been sent.");
        this.status.dataset.state = "success";
        emit(this, "ui-auth-resend", { challengeId });
        let remaining = 30;
        this.cooldownActive = true;
        this.resend.textContent = "Resend in " + remaining + "s";
        this.cooldown = setInterval(() => {
          remaining -= 1;
          if (remaining <= 0) {
            clearInterval(this.cooldown);
            this.cooldown = null;
            this.cooldownActive = false;
            this.resend.textContent = "Resend code";
            this.sync();
          } else this.resend.textContent = "Resend in " + remaining + "s";
        }, 1e3);
      } catch (error) {
        if (controller.signal.aborted || error?.name === "AbortError" || !this.isConnected || this._resendController !== controller) return;
        text2(this.status, error.message || "Could not resend the code.");
        this.status.dataset.state = "error";
      } finally {
        if (this._resendController === controller) {
          this._resendController = null;
          this.sync();
        }
      }
    }
    sync() {
      if (!this.code) return;
      const disabled = bool(this, "disabled") || !!this.busy;
      this.code.disabled = disabled;
      this.verify.disabled = disabled;
      this.resend.disabled = disabled || !!this.cooldownActive || !!this._resendController;
    }
    focus(options) {
      this.code?.focus(options);
    }
  };
  define("ui-auth-password", UIAuthPassword);
  define("ui-auth-email", UIAuthEmail);
  define("ui-auth-username", UIAuthUsername);
  define("ui-auth-passkey", UIAuthPasskey);
  define("ui-auth-verification", UIAuthVerification);

  // src/js/authentication/methods/magic-link.js
  function requestMagicLink(email, { url, fetch: fetch2, signal, redirectTo } = {}) {
    if (!email || !String(email).includes("@")) throw new TypeError("A valid email address is required.");
    return postJSON(url, { email: String(email).trim(), ...redirectTo ? { redirectTo } : {} }, { fetch: fetch2, signal });
  }
  function consumeMagicLink({ url = globalThis.location?.href, exchangeUrl, fetch: fetch2, signal, parameter = "token", cleanUrl = true } = {}) {
    if (!url) throw new TypeError("A callback URL is required.");
    const parsed = new URL(url, globalThis.location?.href || "https://localhost/");
    const token = parsed.searchParams.get(parameter);
    if (!token) throw new Error("The sign-in link is missing its token.");
    if (cleanUrl && globalThis.location && parsed.origin === location.origin) {
      parsed.searchParams.delete(parameter);
      history.replaceState(history.state, "", parsed.pathname + parsed.search + parsed.hash);
    }
    return postJSON(exchangeUrl, { token }, { fetch: fetch2, signal });
  }

  // src/js/authentication/methods/totp.js
  var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  var allowedAlgorithms = /* @__PURE__ */ new Map([
    ["SHA1", "SHA-1"],
    ["SHA256", "SHA-256"],
    ["SHA512", "SHA-512"]
  ]);
  function normalizeAlgorithm(value = "SHA1") {
    const key = String(value).toUpperCase().replace(/-/g, "");
    const algorithm = allowedAlgorithms.get(key);
    if (!algorithm) throw new RangeError("TOTP algorithm must be SHA1, SHA256, or SHA512.");
    return algorithm;
  }
  function validateDigits(value) {
    if (!Number.isInteger(value) || ![6, 7, 8].includes(value)) {
      throw new RangeError("TOTP digits must be 6, 7, or 8.");
    }
    return value;
  }
  function validatePeriod(value) {
    if (!Number.isInteger(value) || value < 1 || value > 3600) {
      throw new RangeError("TOTP period must be an integer between 1 and 3600 seconds.");
    }
    return value;
  }
  function validateTimestamp(value) {
    if (!Number.isFinite(value) || value < 0) {
      throw new RangeError("TOTP timestamp must be a finite, non-negative number.");
    }
    const counter = Math.floor(value / 1e3);
    if (!Number.isSafeInteger(counter)) throw new RangeError("TOTP timestamp is outside the supported range.");
    return value;
  }
  function encodeBase32(bytes) {
    if (!(bytes instanceof Uint8Array)) throw new TypeError("Base32 input must be a Uint8Array.");
    let bits = 0;
    let value = 0;
    let output = "";
    for (const byte of bytes) {
      value = value << 8 | byte;
      bits += 8;
      while (bits >= 5) {
        output += alphabet[value >>> bits - 5 & 31];
        bits -= 5;
      }
    }
    if (bits) output += alphabet[value << 5 - bits & 31];
    return output;
  }
  function decodeBase32(input) {
    const compact = String(input ?? "").toUpperCase().replace(/[\s-]/g, "");
    const paddingAt = compact.indexOf("=");
    const raw = paddingAt < 0 ? compact : compact.slice(0, paddingAt);
    const padding = paddingAt < 0 ? "" : compact.slice(paddingAt);
    if (!raw || !/^[A-Z2-7]+$/.test(raw) || padding && !/^=+$/.test(padding)) {
      throw new TypeError("Invalid base32 secret.");
    }
    const remainder = raw.length % 8;
    const validPadding = { 0: 0, 2: 6, 4: 4, 5: 3, 7: 1 };
    if (!(remainder in validPadding)) throw new TypeError("Invalid base32 secret length.");
    if (padding && (raw.length + padding.length) % 8 !== 0) throw new TypeError("Invalid base32 padding.");
    if (padding && padding.length !== validPadding[remainder]) throw new TypeError("Invalid base32 padding.");
    let bits = 0;
    let value = 0;
    const output = [];
    for (const char of raw) {
      value = value << 5 | alphabet.indexOf(char);
      bits += 5;
      if (bits >= 8) {
        output.push(value >>> bits - 8 & 255);
        bits -= 8;
      }
    }
    if (bits && (value & (1 << bits) - 1) !== 0) {
      throw new TypeError("Invalid base32 trailing bits.");
    }
    return new Uint8Array(output);
  }
  function createTotpSecret(bytes = 20) {
    if (!Number.isInteger(bytes) || bytes < 10 || bytes > 64) {
      throw new RangeError("TOTP secrets must contain between 10 and 64 random bytes.");
    }
    return encodeBase32(secureRandom(bytes));
  }
  function totpUri({ secret, account, issuer = "Omorphia", digits = 6, period = 30, algorithm = "SHA1" } = {}) {
    if (!String(secret || "").trim() || !String(account || "").trim()) {
      throw new TypeError("A secret and account label are required.");
    }
    decodeBase32(secret);
    validateDigits(digits);
    validatePeriod(period);
    const normalizedAlgorithm = normalizeAlgorithm(algorithm).replace("-", "");
    const label = encodeURIComponent(issuer) + ":" + encodeURIComponent(account);
    const query = new URLSearchParams({
      secret: String(secret).replace(/[\s-]/g, "").toUpperCase(),
      issuer: String(issuer),
      algorithm: normalizedAlgorithm,
      digits: String(digits),
      period: String(period)
    });
    return `otpauth://totp/${label}?${query}`;
  }
  async function generateTotp(secret, { timestamp = Date.now(), digits = 6, period = 30, algorithm = "SHA-1" } = {}) {
    validateDigits(digits);
    validatePeriod(period);
    validateTimestamp(timestamp);
    const normalizedAlgorithm = normalizeAlgorithm(algorithm);
    const keyBytes = decodeBase32(secret);
    if (!keyBytes.length) throw new TypeError("A TOTP secret cannot be empty.");
    const subtle = globalThis.crypto?.subtle;
    if (!subtle) throw new Error("Web Crypto is required to generate TOTP codes.");
    const key = await subtle.importKey("raw", keyBytes, { name: "HMAC", hash: normalizedAlgorithm }, false, ["sign"]);
    const counter = BigInt(Math.floor(timestamp / 1e3 / period));
    const message = new Uint8Array(8);
    new DataView(message.buffer).setBigUint64(0, counter);
    const hash = new Uint8Array(await subtle.sign("HMAC", key, message));
    const offset = hash[hash.length - 1] & 15;
    const binary = (hash[offset] & 127) << 24 | hash[offset + 1] << 16 | hash[offset + 2] << 8 | hash[offset + 3];
    return String(binary % 10 ** digits).padStart(digits, "0");
  }
  function codesMatch(left, right) {
    if (left.length !== right.length) return false;
    let difference = 0;
    for (let index = 0; index < left.length; index++) difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
    return difference === 0;
  }
  async function verifyTotp(secret, token, { timestamp = Date.now(), window: window2 = 1, ...options } = {}) {
    const digits = validateDigits(options.digits ?? 6);
    const period = validatePeriod(options.period ?? 30);
    validateTimestamp(timestamp);
    if (!Number.isInteger(window2) || window2 < 0 || window2 > 10) {
      throw new RangeError("TOTP verification window must be an integer between 0 and 10.");
    }
    const candidate = String(token ?? "");
    if (!new RegExp("^\\d{" + digits + "}$").test(candidate)) return false;
    for (let drift = -window2; drift <= window2; drift++) {
      const candidateTime = timestamp + drift * period * 1e3;
      if (candidateTime < 0) continue;
      const expected = await generateTotp(secret, { ...options, digits, period, timestamp: candidateTime });
      if (codesMatch(expected, candidate)) return true;
    }
    return false;
  }

  // src/js/authentication/methods/recovery-codes.js
  function generateRecoveryCodes({ count = 10, bytes = 9 } = {}) {
    if (!Number.isInteger(count) || count < 1 || count > 100) throw new RangeError("Count must be 1\u2013100.");
    if (!Number.isInteger(bytes) || bytes < 6 || bytes > 32) throw new RangeError("Entropy must be 6\u201332 bytes.");
    return Array.from({ length: count }, () => base64url(secureRandom(bytes)).toUpperCase().match(/.{1,4}/g).join("-"));
  }
  async function hashRecoveryCode(code) {
    const value = String(code ?? "").replace(/[^a-z0-9]/gi, "").toUpperCase();
    if (!value) throw new TypeError("A recovery code is required.");
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
    return [...new Uint8Array(digest)].map((x) => x.toString(16).padStart(2, "0")).join("");
  }
  async function prepareRecoveryCodes(options) {
    const codes = generateRecoveryCodes(options);
    return { codes, hashes: await Promise.all(codes.map(hashRecoveryCode)) };
  }

  // src/js/authentication/security/session-manager.js
  var SessionManager = class {
    constructor({ listUrl, revokeUrl, revokeOthersUrl, fetch: fetch2, signal } = {}) {
      Object.assign(this, { listUrl, revokeUrl, revokeOthersUrl, fetch: fetch2, signal });
    }
    list(options = {}) {
      return postJSON(this.listUrl, options, this);
    }
    revoke(sessionId) {
      if (!sessionId) throw new TypeError("A session ID is required.");
      return postJSON(this.revokeUrl, { sessionId }, this);
    }
    revokeOthers(currentSessionId) {
      return postJSON(this.revokeOthersUrl, { except: currentSessionId || null }, this);
    }
  };

  // src/js/authentication/security/device-manager.js
  var DeviceManager = class {
    constructor({ listUrl, trustUrl, revokeUrl, fetch: fetch2, signal } = {}) {
      Object.assign(this, { listUrl, trustUrl, revokeUrl, fetch: fetch2, signal });
    }
    list() {
      return postJSON(this.listUrl, {}, this);
    }
    trust(deviceId, trusted = true) {
      if (!deviceId) throw new TypeError("A device ID is required.");
      return postJSON(this.trustUrl, { deviceId, trusted: !!trusted }, this);
    }
    revoke(deviceId) {
      if (!deviceId) throw new TypeError("A device ID is required.");
      return postJSON(this.revokeUrl, { deviceId }, this);
    }
  };

  // src/js/authentication/security/login-history.js
  var LoginHistory = class {
    constructor({ url, fetch: fetch2, signal } = {}) {
      Object.assign(this, { url, fetch: fetch2, signal });
    }
    list({ cursor = null, limit = 20 } = {}) {
      return postJSON(this.url, { cursor, limit: Math.max(1, Math.min(100, Number(limit) || 20)) }, this);
    }
  };

  // src/js/authentication/flows/login.js
  var LoginFlow = class extends EventTarget {
    constructor({ url, fetch: fetch2, signal, onSuccess, onError } = {}) {
      super();
      Object.assign(this, { url, fetch: fetch2, signal, onSuccess, onError });
      this.state = "idle";
    }
    async submit({ identifier, password, remember = false } = {}) {
      if (!identifier || !password) throw new TypeError("Identifier and password are required.");
      this.state = "submitting";
      dispatchAuth(this, AUTH_EVENTS.start, { flow: "login" });
      try {
        const result = await postJSON(this.url, { identifier, password, remember: !!remember }, this);
        this.state = result?.requiresTwoFactor ? "challenge" : "complete";
        dispatchAuth(this, AUTH_EVENTS.success, { flow: "login", result });
        await this.onSuccess?.(result);
        return result;
      } catch (error) {
        this.state = "error";
        dispatchAuth(this, AUTH_EVENTS.error, { flow: "login", error });
        await this.onError?.(error);
        throw error;
      }
    }
  };

  // src/js/authentication/flows/signup.js
  var SignupFlow = class extends EventTarget {
    constructor({ url, fetch: fetch2, signal, onSuccess, onError } = {}) {
      super();
      Object.assign(this, { url, fetch: fetch2, signal, onSuccess, onError });
      this.state = "idle";
    }
    async submit({ email, username, password, profile = {} } = {}) {
      if (!email || !password) throw new TypeError("Email and password are required.");
      this.state = "submitting";
      dispatchAuth(this, AUTH_EVENTS.start, { flow: "signup" });
      try {
        const result = await postJSON(this.url, { email, username, password, profile }, this);
        this.state = result?.requiresEmailVerification ? "verification" : "complete";
        dispatchAuth(this, AUTH_EVENTS.success, { flow: "signup", result });
        await this.onSuccess?.(result);
        return result;
      } catch (error) {
        this.state = "error";
        dispatchAuth(this, AUTH_EVENTS.error, { flow: "signup", error });
        await this.onError?.(error);
        throw error;
      }
    }
  };

  // src/js/authentication/flows/password-reset.js
  function requestPasswordReset(email, { url, fetch: fetch2, signal } = {}) {
    if (!email) throw new TypeError("Email is required.");
    return postJSON(url, { email: String(email).trim() }, { fetch: fetch2, signal });
  }
  function confirmPasswordReset({ token, password }, { url, fetch: fetch2, signal } = {}) {
    if (!token || !password) throw new TypeError("Reset token and new password are required.");
    return postJSON(url, { token, password }, { fetch: fetch2, signal });
  }

  // src/js/authentication/flows/email-verification.js
  function sendVerificationEmail({ url, fetch: fetch2, signal } = {}) {
    return postJSON(url, {}, { fetch: fetch2, signal });
  }
  function verifyEmail(token, { url, fetch: fetch2, signal } = {}) {
    if (!token) throw new TypeError("Verification token is required.");
    return postJSON(url, { token }, { fetch: fetch2, signal });
  }

  // src/js/authentication/flows/account-recovery.js
  function startAccountRecovery({ identifier, method = "email" } = {}, { url, fetch: fetch2, signal } = {}) {
    if (!identifier) throw new TypeError("Account identifier is required.");
    return postJSON(url, { identifier, method }, { fetch: fetch2, signal });
  }
  function completeAccountRecovery({ token, proof } = {}, { url, fetch: fetch2, signal } = {}) {
    if (!token || !proof) throw new TypeError("Recovery token and proof are required.");
    return postJSON(url, { token, proof }, { fetch: fetch2, signal });
  }

  // src/js/index.js
  var version = true ? "2.0.0-rc.1" : "dev";
  var theme = {
    get: (el = document.documentElement) => el.getAttribute("data-ui-theme") || "dark",
    set(mode, el = document.documentElement) {
      el.setAttribute("data-ui-theme", mode);
      el.dispatchEvent(new CustomEvent("ui-theme", { detail: { mode }, bubbles: true }));
    },
    toggle(el = document.documentElement) {
      theme.set(theme.get(el) === "light" ? "dark" : "light", el);
    }
  };
  return __toCommonJS(index_exports);
})();

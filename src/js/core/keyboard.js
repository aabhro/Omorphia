const MODIFIERS = new Set(['ctrl','control','meta','cmd','command','alt','option','shift','mod']);
const KEY_ALIASES = { ' ': 'space', esc:'escape', return:'enter', spacebar:'space', del:'delete', up:'arrowup', down:'arrowdown', left:'arrowleft', right:'arrowright' };

function platformIsMac() {
  const platform = globalThis.navigator?.userAgentData?.platform || globalThis.navigator?.platform || globalThis.navigator?.userAgent || '';
  return /mac|iphone|ipad|ipod/i.test(platform);
}

export function normalizeShortcutKey(value) {
  const key = String(value ?? '').trim().toLowerCase();
  return KEY_ALIASES[key] || key;
}

export function parseShortcut(value) {
  const parts = String(value ?? '').split('+').map((part) => part.trim().toLowerCase()).filter(Boolean);
  if (!parts.length) return null;
  const key = normalizeShortcutKey(parts.pop());
  if (!key || MODIFIERS.has(key) || ['none','off','false'].includes(key)) return null;
  const modifiers = new Set();
  for (const modifier of parts) {
    if (!MODIFIERS.has(modifier)) return null;
    modifiers.add(({control:'ctrl',cmd:'meta',command:'meta',option:'alt'})[modifier] || modifier);
  }
  return { key, modifiers };
}

export function matchesShortcut(event, shortcut, options = {}) {
  if (!event || event.defaultPrevented || event.isComposing || event.keyCode === 229) return false;
  if (options.ignoreRepeat !== false && event.repeat) return false;
  const parsed = typeof shortcut === 'string' ? parseShortcut(shortcut) : shortcut;
  if (!parsed) return false;
  const mac = options.isMac ?? platformIsMac();
  const wantsCtrl = parsed.modifiers.has('ctrl') || (parsed.modifiers.has('mod') && !mac);
  const wantsMeta = parsed.modifiers.has('meta') || (parsed.modifiers.has('mod') && mac);
  const wantsAlt = parsed.modifiers.has('alt');
  const wantsShift = parsed.modifiers.has('shift');
  const key = normalizeShortcutKey(event.key);
  const code = String(event.code || '').toLowerCase();
  const codeMatches = code === parsed.key || (parsed.key.length === 1 && code === 'key' + parsed.key);
  const legacyMatches = parsed.key.length === 1 && event.keyCode === parsed.key.toUpperCase().charCodeAt(0);
  return (key === parsed.key || codeMatches || legacyMatches) &&
    event.ctrlKey === wantsCtrl && event.metaKey === wantsMeta &&
    event.altKey === wantsAlt && event.shiftKey === wantsShift;
}

export function formatShortcutParts(value, options = {}) {
  const parsed = parseShortcut(value);
  if (!parsed) return [];
  const mac = options.isMac ?? platformIsMac();
  const parts = [];
  if (parsed.modifiers.has('mod')) parts.push(mac ? '⌘' : 'Ctrl');
  if (parsed.modifiers.has('ctrl')) parts.push(mac ? '⌃' : 'Ctrl');
  if (parsed.modifiers.has('meta')) parts.push(mac ? '⌘' : 'Win');
  if (parsed.modifiers.has('alt')) parts.push(mac ? '⌥' : 'Alt');
  if (parsed.modifiers.has('shift')) parts.push(mac ? '⇧' : 'Shift');
  const keyLabels = { escape:'Esc', enter:'Enter', space:'Space', tab:'Tab', backspace:'Backspace', delete:'Del', arrowup:'↑', arrowdown:'↓', arrowleft:'←', arrowright:'→', home:'Home', end:'End', pageup:'PgUp', pagedown:'PgDn' };
  parts.push(keyLabels[parsed.key] || (parsed.key.length === 1 ? parsed.key.toUpperCase() : parsed.key.charAt(0).toUpperCase() + parsed.key.slice(1)));
  return parts;
}

export function formatShortcut(value, options = {}) {
  return formatShortcutParts(value, options).join(options.separator ?? ' ');
}

export function bindShortcut(target, shortcut, callback, options = {}) {
  if (!target?.addEventListener || !target?.removeEventListener) throw new TypeError('A valid event target is required.');
  if (typeof callback !== 'function') throw new TypeError('Shortcut callback must be a function.');
  const parsed = parseShortcut(shortcut);
  if (!parsed) throw new TypeError('Shortcut must include a key and valid modifiers.');
  const handler = (event) => {
    if (!options.allowInEditable) {
      const path = event.composedPath?.() || [];
      const active = target.ownerDocument?.activeElement || globalThis.document?.activeElement;
      const editable = [...path, active].some((node) => node?.matches?.('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"]'));
      if (editable) return;
    }
    if (!matchesShortcut(event, parsed, options)) return;
    if (options.preventDefault !== false) event.preventDefault();
    if (options.stopPropagation) event.stopPropagation();
    callback(event);
  };
  target.addEventListener('keydown', handler, options.capture ?? false);
  let active = true;
  const cleanup = () => {
    if (!active) return;
    active = false;
    target.removeEventListener('keydown', handler, options.capture ?? false);
    options.signal?.removeEventListener('abort', cleanup);
  };
  if (options.signal?.aborted) cleanup();
  else options.signal?.addEventListener('abort', cleanup, { once: true });
  return cleanup;
}

const SAFE_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'tel']);

export function safeHref(value, base = globalThis.document?.baseURI || 'https://localhost/') {
  const raw = String(value ?? '').trim();
  if (!raw) return '';
  try {
    const parsed = new URL(raw, base);
    if (!SAFE_PROTOCOLS.has(parsed.protocol) || parsed.username || parsed.password) return '';
    if ((parsed.protocol === 'mailto:' || parsed.protocol === 'tel:') && !parsed.pathname) return '';
    // Preserve fragment, query, and path references for in-page navigation.
    return /^[a-z][a-z0-9+.-]*:/i.test(raw) || raw.startsWith('//') ? parsed.href : raw;
  } catch {
    return '';
  }
}

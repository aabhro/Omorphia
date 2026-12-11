const SAFE_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'tel:']);

export function safeHref(value, base = globalThis.document?.baseURI || 'https://localhost/') {
  try {
    const url = new URL(String(value ?? '').trim(), base);
    if (!SAFE_PROTOCOLS.has(url.protocol) || url.username || url.password) return '';
    if ((url.protocol === 'mailto:' || url.protocol === 'tel:') && !url.pathname) return '';
    return url.href;
  } catch {
    return '';
  }
}

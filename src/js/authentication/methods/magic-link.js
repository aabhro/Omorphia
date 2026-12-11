import { postJSON } from '../shared.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function safeRedirectTo(value) {
  if (!value) return undefined;
  const current = globalThis.location?.href || 'https://localhost/';
  let destination;
  try { destination = new URL(value, current); }
  catch { throw new TypeError('redirectTo must be a valid same-origin URL.'); }
  if (destination.origin !== new URL(current).origin) {
    throw new TypeError('redirectTo must be same-origin. The server must validate it again before redirecting.');
  }
  return destination.href;
}

export function requestMagicLink(email, { url, fetch, signal, redirectTo, csrfToken, timeout } = {}) {
  const normalized = String(email ?? '').trim();
  if (!EMAIL_PATTERN.test(normalized)) throw new TypeError('A valid email address is required.');
  const destination = safeRedirectTo(redirectTo);
  return postJSON(url, {
    email: normalized,
    ...(destination ? { redirectTo: destination } : {})
  }, { fetch, signal, csrfToken, timeout });
}

/**
 * Consume a one-time token from the URL fragment (for example #token=...).
 * Fragments are not sent to the server or in Referer headers. The token is
 * removed only after a successful exchange so failed requests can be retried.
 */
export async function consumeMagicLink({
  url = globalThis.location?.href, exchangeUrl, fetch, signal,
  parameter = 'token', cleanUrl = true, csrfToken, timeout
} = {}) {
  if (!url) throw new TypeError('A callback URL is required.');
  const parsed = new URL(url, globalThis.location?.href || 'https://localhost/');
  const fragment = new URLSearchParams(parsed.hash.replace(/^#/, ''));
  const token = fragment.get(parameter);
  if (!token) throw new Error('The sign-in link is missing its token in the URL fragment.');
  const result = await postJSON(exchangeUrl, { token }, { fetch, signal, csrfToken, timeout });
  if (cleanUrl && globalThis.location && parsed.origin === globalThis.location.origin) {
    fragment.delete(parameter);
    const remainder = fragment.toString();
    parsed.hash = remainder ? '#' + remainder : '';
    globalThis.history.replaceState(globalThis.history.state, '', parsed.pathname + parsed.search + parsed.hash);
  }
  return result;
}

import { emit } from '../core/dom.js';

export const AUTH_EVENTS = Object.freeze({
  start: 'ui-auth-start', success: 'ui-auth-success', error: 'ui-auth-error', cancel: 'ui-auth-cancel'
});

export function authError(message, code = 'auth_error') {
  const error = new Error(message);
  error.name = 'AuthenticationError';
  error.code = code;
  return error;
}

export function dispatchAuth(target, type, detail = {}, options = {}) {
  if (target?.dispatchEvent) emit(target, type, detail, false, options);
}

export function isValidEmail(value) {
  const normalized = String(value ?? '').trim();
  if (!normalized) return false;
  const document = globalThis.document;
  if (document?.createElement) {
    const input = document.createElement('input');
    input.type = 'email';
    input.value = normalized;
    return input.checkValidity();
  }
  return /^[^\s@]+@[^\s@]+$/.test(normalized);
}

export function requireEndpoint(value) {
  if (typeof value !== 'string' || !value.trim()) throw new TypeError('A backend endpoint URL is required.');
  let parsed;
  try { parsed = new URL(value, globalThis.location?.href || 'https://localhost/'); }
  catch { throw new TypeError('The authentication endpoint must be a valid URL.'); }
  const localHttp = parsed.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(parsed.hostname);
  if (parsed.protocol !== 'https:' && !localHttp) throw new TypeError('Authentication endpoints must use HTTPS (HTTP is allowed only on localhost).');
  return parsed.href;
}

export async function postJSON(url, body = {}, options = {}) {
  const fetcher = options.fetch || globalThis.fetch;
  if (typeof fetcher !== 'function') throw authError('Fetch is unavailable.', 'fetch_unavailable');

  const headers = {};
  for (const [name, value] of Object.entries(options.headers || {})) {
    const lower = name.toLowerCase();
    if (lower !== 'accept' && lower !== 'content-type') headers[name] = value;
  }
  headers.Accept = 'application/json';
  headers['Content-Type'] = 'application/json';
  if (options.csrfToken != null) headers[options.csrfHeader || 'X-CSRF-Token'] = String(options.csrfToken);

  let signal = options.signal;
  let timer = null;
  let timedOut = false;
  let controller = null;
  let abortFromCaller = null;
  const timeoutMs = options.timeout === 0 ? null : (Number.isFinite(options.timeout) ? options.timeout : 15000);

  if (typeof AbortController === 'function') {
    controller = new AbortController();
    signal = controller.signal;
    if (options.signal?.aborted) controller.abort(options.signal.reason);
    else if (options.signal) {
      abortFromCaller = () => controller.abort(options.signal.reason);
      options.signal.addEventListener('abort', abortFromCaller, { once: true });
    }
    if (timeoutMs !== null) {
      timer = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, timeoutMs);
    }
  }

  try {
    const response = await fetcher(requireEndpoint(url), {
      method: 'POST',
      credentials: options.credentials || 'same-origin',
      headers,
      body: JSON.stringify(body),
      signal,
      redirect: 'error'
    });

    let data = null;
    const contentType = response.headers?.get?.('content-type') || '';
    if (contentType.toLowerCase().includes('json')) {
      try {
        data = await response.json();
      } catch (error) {
        if (timedOut) throw error;
        throw authError('The authentication server returned invalid JSON.', 'invalid_response');
      }
    }
    if (!response.ok) {
      throw authError(data?.message || 'Authentication request failed (' + response.status + ').', data?.code || 'request_failed');
    }
    return data;
  } catch (error) {
    if (timedOut || error?.name === 'TimeoutError') {
      throw authError('The authentication request timed out.', 'request_timeout');
    }
    throw error;
  } finally {
    if (timer !== null) clearTimeout(timer);
    if (abortFromCaller) options.signal.removeEventListener('abort', abortFromCaller);
  }
}
export function secureRandom(length = 32) {
  if (!globalThis.crypto?.getRandomValues) throw authError('A secure browser context is required.', 'crypto_unavailable');
  return globalThis.crypto.getRandomValues(new Uint8Array(length));
}

export function base64url(bytes) {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return globalThis.btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function fromBase64url(value) {
  const normalized = String(value).replace(/-/g, '+').replace(/_/g, '/');
  const binary = globalThis.atob(normalized + '='.repeat((4 - normalized.length % 4) % 4));
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

/**
 * Shared base64url byte conversion for auth and OAuth protocol helpers.
 * The optional view keeps conversion compatible with iframe and test windows.
 */
export function encodeBase64url(value, view = globalThis) {
  if (value == null) return undefined;
  const bytes = value instanceof Uint8Array ? value : new Uint8Array(value);
  if (typeof view?.btoa !== 'function') throw new Error('Base64 encoding is unavailable in this context.');
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return view.btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function decodeBase64url(value, view = globalThis) {
  if (typeof view?.atob !== 'function') throw new Error('Base64 decoding is unavailable in this context.');
  const normalized = String(value ?? '').replace(/-/g, '+').replace(/_/g, '/');
  const binary = view.atob(normalized + '='.repeat((4 - normalized.length % 4) % 4));
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

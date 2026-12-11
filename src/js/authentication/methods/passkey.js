import { authError, postJSON } from '../shared.js';
import { debugWarn } from '../../core/dom.js';

const BASE64URL = /^[A-Za-z0-9_-]+$/;
const ALLOWED_TRANSPORTS = new Set(['usb', 'nfc', 'ble', 'internal', 'hybrid']);
const VERIFICATION = new Set(['required', 'preferred', 'discouraged']);
const ATTACHMENT = new Set(['platform', 'cross-platform']);
const COSE_ALGORITHMS = new Set([-7, -257, -8, -37, -38, -39]);
const ATTESTATION = new Set(['none', 'indirect', 'direct', 'enterprise']);

function decodeBase64url(value, label, { min = 1, max = 2048 } = {}) {
  if (typeof value !== 'string' || !value || !BASE64URL.test(value) || value.length % 4 === 1) {
    throw authError('The passkey server returned an invalid ' + label + '.', 'invalid_options');
  }
  let bytes;
  try {
    const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
    const binary = atob(normalized + '='.repeat((4 - normalized.length % 4) % 4));
    bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  } catch {
    throw authError('The passkey server returned an invalid ' + label + '.', 'invalid_options');
  }
  if (bytes.length < min || bytes.length > max || encodeBase64url(bytes) !== value) {
    throw authError('The passkey server returned an invalid ' + label + '.', 'invalid_options');
  }
  return bytes;
}

function encodeBase64url(value) {
  if (value == null) return undefined;
  const bytes = value instanceof Uint8Array ? value : new Uint8Array(value);
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function encodeCredentialBytes(value, label, { min = 1, max = 262144 } = {}) {
  if (!value || !Number.isSafeInteger(value.byteLength) || value.byteLength < min || value.byteLength > max) {
    throw authError('The browser returned invalid ' + label + ' data.', 'invalid_credential');
  }
  const encoded = encodeBase64url(value);
  if (!encoded) throw authError('The browser returned invalid ' + label + ' data.', 'invalid_credential');
  return encoded;
}

function validateTimeout(value) {
  if (value == null) return;
  if (!Number.isFinite(value) || value < 1 || value > 600_000) {
    throw authError('The passkey server returned an invalid timeout.', 'invalid_options');
  }
}

function validateUserVerification(value) {
  if (value != null && !VERIFICATION.has(value)) {
    throw authError('The passkey server returned an invalid user-verification policy.', 'invalid_options');
  }
}

function validateRpId(rpId) {
  if (rpId == null) return;
  if (typeof rpId !== 'string' || !rpId.trim() || /[\s/:?#@]/.test(rpId)) {
    throw authError('The passkey server returned an invalid relying-party ID.', 'invalid_options');
  }
  const host = globalThis.location?.hostname?.toLowerCase();
  const normalized = rpId.toLowerCase();
  if (host && host !== normalized && !(host.endsWith('.' + normalized))) {
    throw authError('The relying-party ID does not match this site.', 'invalid_options');
  }
}

function credentialDescriptors(input, label) {
  if (input == null) return [];
  if (!Array.isArray(input) || input.length > 100) {
    throw authError('The passkey server returned an invalid ' + label + '.', 'invalid_options');
  }
  return input.map((descriptor) => {
    if (!descriptor || descriptor.type !== 'public-key') {
      throw authError('The passkey server returned an invalid ' + label + '.', 'invalid_options');
    }
    const normalized = { ...descriptor, id: decodeBase64url(descriptor.id, label + ' credential ID', { max: 1024 }) };
    if (descriptor.transports != null) {
      if (!Array.isArray(descriptor.transports) || descriptor.transports.some((item) => !ALLOWED_TRANSPORTS.has(item))) {
        throw authError('The passkey server returned invalid credential transports.', 'invalid_options');
      }
      normalized.transports = [...new Set(descriptor.transports)];
    }
    return normalized;
  });
}

function normalizeOptions(input, registration = false) {
  const source = input?.publicKey || input;
  if (!source || typeof source !== 'object' || Array.isArray(source)) {
    throw authError('The passkey server returned malformed options.', 'invalid_options');
  }
  const result = { ...source, challenge: decodeBase64url(source.challenge, 'challenge', { min: 16, max: 1024 }) };
  validateTimeout(source.timeout);
  validateUserVerification(source.userVerification);
  validateRpId(registration ? source.rp?.id : source.rpId);

  if (registration) {
    if (!source.rp || typeof source.rp.name !== 'string' || !source.rp.name.trim() ||
        !source.user || typeof source.user.name !== 'string' || !source.user.name.trim() || typeof source.user.displayName !== 'string' || !source.user.displayName.trim()) {
      throw authError('The passkey server returned incomplete registration options.', 'invalid_options');
    }
    result.user = {
      ...source.user,
      id: decodeBase64url(source.user.id, 'user ID', { max: 64 })
    };
    if (!Array.isArray(source.pubKeyCredParams) || !source.pubKeyCredParams.length ||
        source.pubKeyCredParams.length > 32 ||
        source.pubKeyCredParams.some((item) => item?.type !== 'public-key' || !Number.isInteger(item.alg) || !COSE_ALGORITHMS.has(item.alg))) {
      throw authError('The passkey server returned invalid public-key credential algorithms.', 'invalid_options');
    }
    if (source.attestation != null && !ATTESTATION.has(source.attestation)) {
      throw authError('The passkey server returned an invalid attestation preference.', 'invalid_options');
    }
    result.excludeCredentials = credentialDescriptors(source.excludeCredentials, 'excluded credentials');
    if (source.authenticatorSelection != null) {
      const selection = source.authenticatorSelection;
      if (!selection || typeof selection !== 'object' || Array.isArray(selection) ||
          (selection.authenticatorAttachment != null && !ATTACHMENT.has(selection.authenticatorAttachment)) ||
          (selection.userVerification != null && !VERIFICATION.has(selection.userVerification)) ||
          (selection.residentKey != null && !['required', 'preferred', 'discouraged'].includes(selection.residentKey)) ||
          (selection.requireResidentKey != null && typeof selection.requireResidentKey !== 'boolean')) {
        throw authError('The passkey server returned invalid authenticator-selection options.', 'invalid_options');
      }
    }
  } else {
    result.allowCredentials = credentialDescriptors(source.allowCredentials, 'allowed credentials');
  }
  return result;
}

function serializeCredential(credential) {
  if (!credential || credential.type !== 'public-key' || !credential.response) {
    throw authError('The browser returned an invalid passkey credential.', 'invalid_credential');
  }
  const response = credential.response;
  const rawId = encodeCredentialBytes(credential.rawId, 'credential ID', { max: 1024 });
  if (typeof credential.id !== 'string' || credential.id !== rawId) {
    throw authError('The browser returned an inconsistent passkey credential ID.', 'invalid_credential');
  }
  const common = {
    clientDataJSON: encodeCredentialBytes(response.clientDataJSON, 'client data', { max: 8192 })
  };
  let serialized;
  if (response.attestationObject) {
    const transports = typeof response.getTransports === 'function' ? response.getTransports() : [];
    serialized = {
      ...common,
      attestationObject: encodeCredentialBytes(response.attestationObject, 'attestation', { max: 262144 }),
      transports: Array.isArray(transports) ? [...new Set(transports.filter((item) => ALLOWED_TRANSPORTS.has(item)))] : []
    };
  } else {
    serialized = {
      ...common,
      authenticatorData: encodeCredentialBytes(response.authenticatorData, 'authenticator', { min: 37, max: 16384 }),
      signature: encodeCredentialBytes(response.signature, 'assertion signature', { max: 8192 }),
      userHandle: response.userHandle == null ? undefined :
        encodeCredentialBytes(response.userHandle, 'user handle', { max: 64 })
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
  return typeof globalThis.PublicKeyCredential === 'function' &&
    !!globalThis.navigator?.credentials &&
    typeof globalThis.navigator.credentials.create === 'function' &&
    typeof globalThis.navigator.credentials.get === 'function';
}

async function platformAuthenticatorAvailable() {
  if (typeof globalThis.PublicKeyCredential?.isUserVerifyingPlatformAuthenticatorAvailable !== 'function') return false;
  try { return await globalThis.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable(); }
  catch (error) { debugWarn('Could not detect platform authenticator availability.', error); return false; }
}

async function requestCredential(method, options) {
  if (!supported()) throw authError('Passkeys are not supported in this browser.', 'unsupported');
  const { optionsUrl, verifyUrl, fetch, signal } = options || {};
  if (!optionsUrl || !verifyUrl) throw new TypeError('Passkey optionsUrl and verifyUrl are required.');
  const response = await postJSON(optionsUrl, {}, { fetch, signal });
  const publicKey = normalizeOptions(response, method === 'create');
  let credential;
  try {
    credential = method === 'create'
      ? await navigator.credentials.create({ publicKey, signal })
      : await navigator.credentials.get({ publicKey, signal });
  } catch (error) {
    if (error?.name === 'NotAllowedError') throw authError('The passkey request was cancelled or not allowed.', 'cancelled');
    throw error;
  }
  if (!credential) throw authError('The passkey request was cancelled.', 'cancelled');
  const serialized = serializeCredential(credential);
  return postJSON(verifyUrl, { credential: serialized }, { fetch, signal });
}

export const passkey = Object.freeze({
  supported,
  isUserVerifyingPlatformAuthenticatorAvailable: platformAuthenticatorAvailable,
  register(options = {}) { return requestCredential('create', options); },
  authenticate(options = {}) { return requestCredential('get', options); }
});

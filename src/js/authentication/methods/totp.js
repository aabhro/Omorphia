import { secureRandom } from '../shared.js';

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const allowedAlgorithms = new Map([
  ['SHA1', 'SHA-1'],
  ['SHA256', 'SHA-256'],
  ['SHA512', 'SHA-512']
]);

function normalizeAlgorithm(value = 'SHA1') {
  const key = String(value).toUpperCase().replace(/-/g, '');
  const algorithm = allowedAlgorithms.get(key);
  if (!algorithm) throw new RangeError('TOTP algorithm must be SHA1, SHA256, or SHA512.');
  return algorithm;
}

function validateDigits(value) {
  if (!Number.isInteger(value) || ![6, 7, 8].includes(value)) {
    throw new RangeError('TOTP digits must be 6, 7, or 8.');
  }
  return value;
}

function validatePeriod(value) {
  if (!Number.isInteger(value) || value < 1 || value > 3600) {
    throw new RangeError('TOTP period must be an integer between 1 and 3600 seconds.');
  }
  return value;
}

function validateTimestamp(value) {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError('TOTP timestamp must be a finite, non-negative number.');
  }
  const counter = Math.floor(value / 1000);
  if (!Number.isSafeInteger(counter)) throw new RangeError('TOTP timestamp is outside the supported range.');
  return value;
}

export function encodeBase32(bytes) {
  if (!(bytes instanceof Uint8Array)) throw new TypeError('Base32 input must be a Uint8Array.');
  let bits = 0;
  let value = 0;
  let output = '';
  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      output += alphabet[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits) output += alphabet[(value << (5 - bits)) & 31];
  return output;
}

export function decodeBase32(input) {
  const compact = String(input ?? '').toUpperCase().replace(/[\s-]/g, '');
  const paddingAt = compact.indexOf('=');
  const raw = paddingAt < 0 ? compact : compact.slice(0, paddingAt);
  const padding = paddingAt < 0 ? '' : compact.slice(paddingAt);
  if (!raw || !/^[A-Z2-7]+$/.test(raw) || (padding && !/^=+$/.test(padding))) {
    throw new TypeError('Invalid base32 secret.');
  }
  const remainder = raw.length % 8;
  const validPadding = { 0: 0, 2: 6, 4: 4, 5: 3, 7: 1 };
  if (!(remainder in validPadding)) throw new TypeError('Invalid base32 secret length.');
  if (padding && (raw.length + padding.length) % 8 !== 0) throw new TypeError('Invalid base32 padding.');
  if (padding && padding.length !== validPadding[remainder]) throw new TypeError('Invalid base32 padding.');

  let bits = 0;
  let value = 0;
  const output = [];
  for (const char of raw) {
    value = (value << 5) | alphabet.indexOf(char);
    bits += 5;
    if (bits >= 8) {
      output.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  if (bits && (value & ((1 << bits) - 1)) !== 0) {
    throw new TypeError('Invalid base32 trailing bits.');
  }
  return new Uint8Array(output);
}

/** @deprecated Browser-generated TOTP secrets are convenience/test data only. Provision secrets on the server. */
export function createTotpSecret(bytes = 20) {
  if (!Number.isInteger(bytes) || bytes < 10 || bytes > 64) {
    throw new RangeError('TOTP secrets must contain between 10 and 64 random bytes.');
  }
  return encodeBase32(secureRandom(bytes));
}

export function totpUri({ secret, account, issuer = 'Omorphia', digits = 6, period = 30, algorithm = 'SHA1' } = {}) {
  if (!String(secret || '').trim() || !String(account || '').trim()) {
    throw new TypeError('A secret and account label are required.');
  }
  decodeBase32(secret);
  validateDigits(digits);
  validatePeriod(period);
  const normalizedAlgorithm = normalizeAlgorithm(algorithm).replace('-', '');
  const label = encodeURIComponent(issuer) + ':' + encodeURIComponent(account);
  const query = new URLSearchParams({
    secret: String(secret).replace(/[\s-]/g, '').toUpperCase(),
    issuer: String(issuer),
    algorithm: normalizedAlgorithm,
    digits: String(digits),
    period: String(period)
  });
  return `otpauth://totp/${label}?${query}`;
}

/** @deprecated Client-side TOTP generation is for display/testing only, never an authentication authority. */
export async function generateTotp(secret, { timestamp = Date.now(), digits = 6, period = 30, algorithm = 'SHA-1' } = {}) {
  validateDigits(digits);
  validatePeriod(period);
  validateTimestamp(timestamp);
  const normalizedAlgorithm = normalizeAlgorithm(algorithm);
  const keyBytes = decodeBase32(secret);
  if (!keyBytes.length) throw new TypeError('A TOTP secret cannot be empty.');
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) throw new Error('Web Crypto is required to generate TOTP codes.');
  const key = await subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: normalizedAlgorithm }, false, ['sign']);
  const counter = BigInt(Math.floor(timestamp / 1000 / period));
  const message = new Uint8Array(8);
  new DataView(message.buffer).setBigUint64(0, counter);
  const hash = new Uint8Array(await subtle.sign('HMAC', key, message));
  const offset = hash[hash.length - 1] & 15;
  const binary = ((hash[offset] & 127) << 24) | (hash[offset + 1] << 16) | (hash[offset + 2] << 8) | hash[offset + 3];
  return String(binary % (10 ** digits)).padStart(digits, '0');
}

function codesMatch(left, right) {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index++) difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  return difference === 0;
}

/** @deprecated Browser-side TOTP verification is a test/convenience helper only; verify OTPs on the server. */
export async function verifyTotp(secret, token, { timestamp = Date.now(), driftWindow, window: legacyWindow = 1, ...options } = {}) {
  const digits = validateDigits(options.digits ?? 6);
  const period = validatePeriod(options.period ?? 30);
  validateTimestamp(timestamp);
  const allowedDriftWindow = driftWindow ?? legacyWindow;
  if (!Number.isInteger(allowedDriftWindow) || allowedDriftWindow < 0 || allowedDriftWindow > 10) {
    throw new RangeError('TOTP verification driftWindow must be an integer between 0 and 10.');
  }
  const candidate = String(token ?? '');
  if (!new RegExp('^\\d{' + digits + '}$').test(candidate)) return false;
  for (let drift = -allowedDriftWindow; drift <= allowedDriftWindow; drift++) {
    const candidateTime = timestamp + drift * period * 1000;
    if (candidateTime < 0) continue;
    const expected = await generateTotp(secret, { ...options, digits, period, timestamp: candidateTime });
    if (codesMatch(expected, candidate)) return true;
  }
  return false;
}

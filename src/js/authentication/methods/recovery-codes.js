import { secureRandom } from '../shared.js';

const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const CODE_PATTERN = /^[0-9A-HJKMNP-TV-Z]+$/i;

/** Effective entropy in bits from the configured byte count and 32-symbol alphabet. */
export function recoveryCodeEntropy({ bytes = 9 } = {}) {
  if (!Number.isInteger(bytes) || bytes < 6 || bytes > 32) throw new RangeError('Entropy must be 6–32 bytes.');
  return Math.floor(bytes * 8 / 5) * Math.log2(ALPHABET.length);
}

/** @deprecated Generate and store recovery-code verifiers on the server in production. */
export function generateRecoveryCodes({ count = 10, bytes = 9 } = {}) {
  if (!Number.isInteger(count) || count < 1 || count > 100) throw new RangeError('Count must be 1–100.');
  if (!Number.isInteger(bytes) || bytes < 6 || bytes > 32) throw new RangeError('Entropy must be 6–32 bytes.');
  const symbols = Math.floor(bytes * 8 / 5);
  const format = (raw) => {
    // Consume exactly five bits per symbol. BigInt avoids 32-bit shifts
    // truncating the accumulated bytes and preserves a uniform 32-symbol alphabet.
    let value = 0n;
    for (const byte of raw) value = (value << 8n) | BigInt(byte);
    const output = Array(symbols);
    for (let index = symbols - 1; index >= 0; index--) {
      output[index] = ALPHABET[Number(value & 31n)];
      value >>= 5n;
    }
    return output.join('').match(/.{1,4}/g).join('-');
  };
  return Array.from({ length: count }, () => format(secureRandom(bytes)));
}

/** Browser-side SHA-256 is for testing/interoperability only. Use a keyed hash
 * or a password-hash verifier on the server in production recovery workflows. */
export async function hashRecoveryCode(code) {
  const normalized = String(code ?? '').replace(/[\s-]/g, '').toUpperCase();
  if (!normalized || !CODE_PATTERN.test(normalized)) throw new TypeError('A valid Crockford base32 recovery code is required.');
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) throw new Error('Web Crypto is unavailable. Use HTTPS or hash recovery codes on the server.');
  const digest = await subtle.digest('SHA-256', new TextEncoder().encode(normalized));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function prepareRecoveryCodes(options) {
  const codes = generateRecoveryCodes(options);
  return { codes, hashes: await Promise.all(codes.map(hashRecoveryCode)) };
}

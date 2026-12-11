import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { webcrypto } from 'node:crypto';
import { TextEncoder } from 'node:util';
import { readFileSync } from 'node:fs';

const authStyles = readFileSync('src/css/authentication.css', 'utf8');

const dom = new JSDOM('<!doctype html><html data-ui-theme="dark"><body></body></html>', { runScripts: 'outside-only', pretendToBeVisual: true, url: 'https://app.example.test/' });
const w = dom.window;
Object.defineProperty(w, 'crypto', { value: webcrypto, configurable: true });
w.TextEncoder = TextEncoder;
w.eval(readFileSync('dist/omorphia.min.js', 'utf8'));
const O = w.Omorphia;
for (const name of ['UIAuthEmail','UIAuthUsername','UIAuthVerification','UIAuthOtpInput','passkey','requestMagicLink','consumeMagicLink','createTotpSecret','totpUri','generateTotp','verifyTotp','generateRecoveryCodes','hashRecoveryCode','prepareRecoveryCodes','recoveryCodeEntropy','assessPasswordStrength','SessionManager','DeviceManager','LoginHistory','LoginFlow','SignupFlow','requestPasswordReset','confirmPasswordReset','sendVerificationEmail','verifyEmail','startAccountRecovery','completeAccountRecovery','verifySecondFactor','resendSecondFactor','disableSecondFactor']) assert.ok(O[name], name);
for (const tag of ['ui-auth-email','ui-auth-username','ui-auth-verification']) assert.ok(w.customElements.get(tag), tag);
assert.equal(O.UIAuthOtpInput, O.UIOtpInput, 'auth OTP export reuses the existing OTP implementation');

const email = w.document.createElement('ui-auth-email');
w.document.body.append(email);
let emailEvents = [];
email.addEventListener('ui-input', (event) => emailEvents.push(event.detail));
email.value = 'person@example.test';
assert.equal(email.value, 'person@example.test');
email.value = 'person@gmial.com';
assert.equal(email.suggestion.hidden, false, 'email detects common domain typos');
email.suggestion.click();
assert.equal(email.value, 'person@gmail.com', 'email suggestion applies the corrected domain');
email.input.value = 'not-an-email';
email.input.dispatchEvent(new w.Event('input', { bubbles: true }));
assert.equal(emailEvents.at(-1).valid, false, 'invalid email transitions are emitted');
email.input.value = '';
email.input.dispatchEvent(new w.Event('input', { bubbles: true }));
assert.equal(emailEvents.at(-1).value, '', 'clearing an email field emits its empty value');
const username = w.document.createElement('ui-auth-username');
w.document.body.append(username);
let usernameEvents = [];
username.addEventListener('ui-input', (event) => usernameEvents.push(event.detail));
username.value = 'sample-user';
assert.equal(username.value, 'sample-user');
assert.equal(username.status.dataset.state, 'success', 'username validates its format locally');
username.value = 'bad username';
assert.equal(username.status.dataset.state, 'error', 'username rejects invalid characters');
assert.doesNotThrow(() => new RegExp(username.input.getAttribute('pattern'), 'v'), 'username pattern is valid under Unicode sets v mode');
assert.equal(usernameEvents.at(-1).valid, false, 'invalid username transitions are emitted');
username.input.value = '';
username.input.dispatchEvent(new w.Event('input', { bubbles: true }));
assert.equal(usernameEvents.at(-1).value, '', 'clearing a username field emits its empty value');
username.setAttribute('availability-url', '/api/username/availability');
const originalAvailabilityFetch = w.fetch;
const availabilityRequests = [];
w.fetch = async (_url, options) => new Promise((resolve) => availabilityRequests.push({ resolve, signal: options.signal }));
username.value = 'same-username';
clearTimeout(username.timer);
const staleAvailability = username.checkAvailability();
const currentAvailability = username.checkAvailability();
assert.equal(availabilityRequests[0].signal.aborted, true, 'a newer username check cancels the prior request');
availabilityRequests[1].resolve({ ok: true, json: async () => ({ available: true }) });
await currentAvailability;
assert.equal(username.status.textContent, 'Username is available.');
availabilityRequests[0].resolve({ ok: true, json: async () => ({ available: false }) });
await staleAvailability;
assert.equal(username.status.textContent, 'Username is available.', 'a stale response for the same value cannot overwrite the latest result');
w.fetch = originalAvailabilityFetch;
const verification = w.document.createElement('ui-auth-verification');
w.document.body.append(verification);
verification.value = '123456';
await verification.submit();
assert.equal(verification.status.dataset.state, 'warning', 'verification requires configured backend endpoints');
const protectedVerification = w.document.createElement('ui-auth-verification');
protectedVerification.setAttribute('challenge-id', 'one-time-challenge');
protectedVerification.setAttribute('verify-url', '/api/2fa/verify');
w.document.body.append(protectedVerification);
protectedVerification.value = '654321';
const originalVerificationFetch = w.fetch;
let authErrorDetail = null;
let authErrorBubbled = false;
w.fetch = async () => ({
  ok: false,
  status: 401,
  headers: { get: () => 'application/json' },
  json: async () => ({ message: 'Invalid verification code', code: 'invalid_code' })
});
protectedVerification.addEventListener('ui-auth-error', (event) => { authErrorDetail = event.detail; });
w.document.addEventListener('ui-auth-error', () => { authErrorBubbled = true; }, { once: true });
await protectedVerification.submit();
assert.equal(authErrorDetail.message, 'Invalid verification code');
assert.equal(authErrorDetail.code, 'invalid_code');
assert.equal(Object.hasOwn(authErrorDetail, 'error'), false, 'auth error events do not expose raw Error objects');
assert.equal(authErrorBubbled, true, 'ordinary auth error events follow the documented bubbling default');
w.fetch = originalVerificationFetch;
w.fetch = async () => ({ ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => ({ verified: true }) });
let authSuccessDetail = null;
let authSuccessBubbled = false;
protectedVerification.addEventListener('ui-auth-success', (event) => { authSuccessDetail = event.detail; });
w.document.addEventListener('ui-auth-success', () => { authSuccessBubbled = true; }, { once: true });
await protectedVerification.submit();
assert.equal(authSuccessDetail.challengeId, 'one-time-challenge');
assert.equal(Object.hasOwn(authSuccessDetail, 'code'), false, 'successful OTP events omit the raw one-time code');
assert.equal(Object.hasOwn(authSuccessDetail, 'result'), false, 'success events expose no server response payload');
assert.equal(authSuccessBubbled, false, 'OTP success events do not bubble to document listeners');
w.fetch = originalVerificationFetch;
protectedVerification.remove();
assert.equal(verification.verify.hasAttribute('block'), false, 'verification action keeps its natural button width');
const verificationButtonStyle = authStyles.split('ui-auth-verification > ui-button{')[1]?.split('}')[0] || '';
assert.match(verificationButtonStyle, /justify-self:center/, 'verification button aligns to the center of its layout');
assert.match(verificationButtonStyle, /width:max-content/, 'verification button does not stretch across the component');

const verificationOtpLayout = authStyles.split('ui-auth-verification .ui-otp-group{')[1]?.split('}')[0] || '';
const verificationOtpCell = authStyles.split('ui-auth-verification .ui-otp-cell{')[1]?.split('}')[0] || '';
assert.match(verificationOtpLayout, /justify-content:center/, 'verification cells are centered as a group');
assert.match(verificationOtpLayout, /width:fit-content/, 'verification cells keep their natural group width');
assert.match(verificationOtpLayout, /gap:clamp\(/, 'verification cells use consistent responsive spacing');
assert.doesNotMatch(verificationOtpLayout, /space-between/, 'verification cells do not distribute awkward empty space');
assert.match(verificationOtpCell, /flex:0 0 clamp\(/, 'verification cells keep a consistent individual width');

const strength = O.assessPasswordStrength('S0mething!Longer');
assert.equal(strength.level, 'strong');
assert.equal(O.assessPasswordStrength('password').level, 'weak');
assert.equal(O.assessPasswordStrength('password').valid, false);
assert.equal(O.assessPasswordStrength('Password1!').level, 'weak', 'short composition-heavy passwords are not reported as strong');
assert.equal(O.assessPasswordStrength('correct horse battery staple').checks.length, true, 'long passphrases do not require character composition rules');

const secret = 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ';
assert.equal(await O.generateTotp(secret, { timestamp: 59000, digits: 8 }), '94287082');
assert.equal(await O.verifyTotp(secret, '94287082', { timestamp: 59000, digits: 8, driftWindow: 0 }), true);
assert.equal(await O.verifyTotp(secret, '94287082', { timestamp: 59000, digits: 8, window: 0 }), true, 'legacy window option remains compatible');
assert.equal(await O.verifyTotp(secret, '000000', { timestamp: 59000, digits: 8, window: 0 }), false);
assert.equal(await O.verifyTotp(secret, '9428708', { timestamp: 59000, digits: 8, window: 0 }), false, 'codes must match the configured digit count');
assert.equal(await O.verifyTotp(secret, '94287082', { timestamp: 59000, digits: 8, window: 0 }), true);
assert.equal(await O.verifyTotp(secret, '94287082', { timestamp: 59000, digits: 8, window: 11 }).catch(error => error?.name === 'RangeError'), true, 'the verification drift window is bounded');
assert.equal(await O.generateTotp('invalid-secret', { timestamp: 59000 }).catch(error => error?.name === 'TypeError'), true, 'malformed secrets are rejected');
assert.equal(await O.generateTotp(secret, { timestamp: -1 }).catch(error => error?.name === 'RangeError'), true, 'negative timestamps are rejected');
assert.throws(() => O.createTotpSecret(2), /between 10 and 64 random bytes/);
assert.throws(() => O.totpUri({ secret, account: 'person@example.test', digits: 5 }), /digits must be 6, 7, or 8/);
const generated = O.createTotpSecret();
assert.match(generated, /^[A-Z2-7]+$/);
assert.match(O.totpUri({ secret: generated, account: 'person@example.test' }), /^otpauth:\/\/totp\//);

const codes = O.generateRecoveryCodes({ count: 4 });
assert.equal(codes.length, 4);
assert.ok(codes.every(code => code.includes('-')));
assert.ok(codes.every(code => /^[0-9A-HJKMNP-TV-Z]+(?:-[0-9A-HJKMNP-TV-Z]+)*$/i.test(code)), 'recovery codes use the unambiguous Crockford alphabet');
assert.equal(O.recoveryCodeEntropy(), 70, 'default recovery codes have 70 bits of entropy');
const prepared = await O.prepareRecoveryCodes({ count: 3 });
assert.equal(prepared.codes.length, 3);
assert.equal(prepared.hashes.length, 3);
assert.ok(prepared.hashes.every(hash => /^[a-f0-9]{64}$/.test(hash)));
assert.equal(await O.hashRecoveryCode(codes[0]), await O.hashRecoveryCode(codes[0].toLowerCase().replaceAll('-', '')));

assert.equal(O.passkey.supported(), false);
assert.equal(await O.passkey.isUserVerifyingPlatformAuthenticatorAvailable(), false);

const webauthnBytes = (length, seed = 1) => Uint8Array.from({ length }, (_, index) => (seed + index) & 255);
const toBase64url = (bytes) => w.btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
const challenge = toBase64url(webauthnBytes(32, 11));
const userId = toBase64url(webauthnBytes(24, 22));
const credentialId = toBase64url(webauthnBytes(32, 33));
const registrationOptions = {
  challenge,
  rp: { id: 'example.test', name: 'Example' },
  user: { id: userId, name: 'person@example.test', displayName: 'Example User' },
  pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
  timeout: 60000,
  attestation: 'none',
  authenticatorSelection: { residentKey: 'preferred', userVerification: 'required' },
  excludeCredentials: [{ type: 'public-key', id: credentialId, transports: ['internal', 'hybrid'] }]
};
const assertionOptions = {
  challenge,
  rpId: 'example.test',
  timeout: 60000,
  userVerification: 'preferred',
  allowCredentials: [{ type: 'public-key', id: credentialId, transports: ['internal'] }]
};
const fakeCredential = (registration = true) => {
  const response = registration ? {
    clientDataJSON: webauthnBytes(18, 44).buffer,
    attestationObject: webauthnBytes(64, 55).buffer,
    getTransports: () => ['internal', 'hybrid']
  } : {
    clientDataJSON: webauthnBytes(18, 44).buffer,
    authenticatorData: webauthnBytes(37, 55).buffer,
    signature: webauthnBytes(64, 66).buffer,
    userHandle: webauthnBytes(24, 77).buffer
  };
  return {
    id: credentialId,
    rawId: webauthnBytes(32, 33).buffer,
    type: 'public-key',
    authenticatorAttachment: 'platform',
    response,
    getClientExtensionResults: () => ({ credProps: { rk: true } })
  };
};
let createOptions, getOptions;
Object.defineProperty(w, 'PublicKeyCredential', {
  configurable: true,
  value: class PublicKeyCredential {
    static async isUserVerifyingPlatformAuthenticatorAvailable() { return true; }
  }
});
Object.defineProperty(w.navigator, 'credentials', {
  configurable: true,
  value: {
    create: async ({ publicKey, signal }) => { createOptions = { publicKey, signal }; return fakeCredential(true); },
    get: async ({ publicKey, signal }) => { getOptions = { publicKey, signal }; return fakeCredential(false); }
  }
});
let passkeyRequests = [];
const passkeyFetch = async (url, options) => {
  passkeyRequests.push({ url, options });
  const body = url.endsWith('/register/options') ? { publicKey: registrationOptions }
    : url.endsWith('/authenticate/options') ? { publicKey: assertionOptions }
    : { verified: true };
  return { ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => body };
};
assert.equal(O.passkey.supported(), true);
assert.equal(await O.passkey.isUserVerifyingPlatformAuthenticatorAvailable(), true);
const registered = await O.passkey.register({ optionsUrl: '/register/options', verifyUrl: '/register/verify', fetch: passkeyFetch });
assert.equal(registered.verified, true);
assert.equal(createOptions.publicKey.challenge instanceof w.Uint8Array, true);
assert.equal(createOptions.publicKey.user.id instanceof w.Uint8Array, true);
assert.equal(createOptions.publicKey.user.id.byteLength, 24);
assert.equal(createOptions.publicKey.excludeCredentials[0].id.byteLength, 32);
const registrationBody = JSON.parse(passkeyRequests.at(-1).options.body);
assert.equal(registrationBody.credential.response.attestationObject.length > 20, true);
assert.deepEqual(registrationBody.credential.response.transports, ['internal', 'hybrid']);
const authenticated = await O.passkey.authenticate({ optionsUrl: '/authenticate/options', verifyUrl: '/authenticate/verify', fetch: passkeyFetch });
assert.equal(authenticated.verified, true);
assert.equal(getOptions.publicKey.challenge.byteLength, 32);
assert.equal(getOptions.publicKey.allowCredentials[0].id.byteLength, 32);
const assertionBody = JSON.parse(passkeyRequests.at(-1).options.body);
assert.ok(assertionBody.credential.response.authenticatorData);
assert.ok(assertionBody.credential.response.signature);
assert.equal(await O.passkey.register({
  optionsUrl: '/register/options', verifyUrl: '/register/verify', fetch: async () => ({
    ok: true, status: 200, headers: { get: () => 'application/json' },
    json: async () => ({ publicKey: { ...registrationOptions, challenge: 'bad!' } })
  })
}).catch(error => error?.code === 'invalid_options'), true, 'invalid challenge encodings are rejected before browser invocation');
assert.equal(await O.passkey.register({
  optionsUrl: '/register/options', verifyUrl: '/register/verify', fetch: async () => ({
    ok: true, status: 200, headers: { get: () => 'application/json' },
    json: async () => ({ publicKey: { ...registrationOptions, rp: { id: 'other.test', name: 'Wrong RP' } } })
  })
}).catch(error => error?.code === 'invalid_options'), true, 'a relying-party ID outside the current host is rejected');
assert.equal(await O.passkey.authenticate({
  optionsUrl: '/authenticate/options', verifyUrl: '/authenticate/verify',
  fetch: async () => ({
    ok: true, status: 200, headers: { get: () => 'application/json' },
    json: async () => ({ publicKey: { ...assertionOptions, allowCredentials: [{ type: 'public-key', id: credentialId, transports: ['invalid'] }] } })
  })
}).catch(error => error?.code === 'invalid_options'), true, 'unsupported credential transports are rejected');
assert.equal(await O.passkey.register({ optionsUrl: '/register/options' }).catch(error => error?.name === 'TypeError'), true, 'a verification endpoint is mandatory');

const originalCreate = w.navigator.credentials.create;
const malformedCredential = fakeCredential(true);
malformedCredential.id = 'different-credential-id';
w.navigator.credentials.create = async () => malformedCredential;
const requestCount = passkeyRequests.length;
assert.equal(await O.passkey.register({
  optionsUrl: '/register/options', verifyUrl: '/register/verify', fetch: passkeyFetch
}).catch(error => error?.code === 'invalid_credential'), true, 'credential.id must match the canonical rawId');
assert.equal(passkeyRequests.length, requestCount + 1, 'a mismatched credential never reaches the verification endpoint');
w.navigator.credentials.create = originalCreate;

let observedSignal = null;
const abortController = new w.AbortController();
const abortedRequest = O.passkey.register({
  optionsUrl: '/register/options', verifyUrl: '/register/verify',
  signal: abortController.signal,
  fetch: async (_url, options) => new Promise((_resolve, reject) => {
    observedSignal = options.signal;
    options.signal.addEventListener('abort', () => reject(new w.DOMException('Request aborted', 'AbortError')), { once: true });
  })
});
while (!observedSignal) await Promise.resolve();
assert.ok(typeof observedSignal.addEventListener === 'function', 'the injected fetch receives an AbortSignal');
assert.equal(observedSignal.aborted, false, 'the forwarded signal begins active');
abortController.abort();
assert.equal(observedSignal.aborted, true, 'caller cancellation is forwarded through the timeout controller');
const aborted = await abortedRequest.catch(error => error);
assert.equal(aborted?.name, 'AbortError', 'network cancellation is not converted into a success response');

const originalFetch = w.fetch;
let verificationSignal = null;
w.fetch = async (_url, options) => new Promise((_resolve, reject) => {
  verificationSignal = options.signal;
  options.signal.addEventListener('abort', () => reject(new w.DOMException('Verification control disconnected', 'AbortError')), { once: true });
});
const verificationControl = w.document.createElement('ui-auth-verification');
verificationControl.setAttribute('challenge-id', 'demo-challenge');
verificationControl.setAttribute('verify-url', '/api/2fa/verify');
w.document.body.append(verificationControl);
verificationControl.value = '123456';
const verificationRun = verificationControl.submit();
assert.ok(verificationSignal, 'the verification control forwards an abort signal');
verificationControl.remove();
await verificationRun;
assert.equal(verificationSignal.aborted, true, 'disconnecting the verification control cancels its backend request');
w.fetch = originalFetch;

const offline = new TypeError('Network unavailable');
assert.equal(await O.passkey.register({
  optionsUrl: '/register/options', verifyUrl: '/register/verify',
  fetch: async () => { throw offline; }
}).catch(error => error), offline, 'network failures remain visible to the caller');

assert.throws(() => O.requestMagicLink('invalid', { url: '/api/magic' }), /valid email/i);
assert.throws(() => O.verifySecondFactor({ challengeId: 'x' }, { url: '/api/2fa' }), /verification code/i);

let posted;
const fetch = async (url, options) => {
  posted = { url, options };
  return { ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => ({ ok: true }) };
};
await O.requestMagicLink('person@example.test', { url: '/api/magic', fetch, csrfToken: 'csrf-test-token' });
assert.equal(posted.options.headers['X-CSRF-Token'], 'csrf-test-token');
await assert.rejects(
  () => O.requestMagicLink('person@example.test', { url: '/api/magic', fetch, csrfToken: 'csrf', csrfHeader: 'Content-Type' }),
  /custom X- header/
);
await assert.rejects(
  () => O.requestMagicLink('person@example.test', { url: '/api/magic', fetch, csrfToken: 'csrf', csrfHeader: 'Accept' }),
  /custom X- header/
);
assert.throws(() => O.requestMagicLink('person@example.test', { url: '/api/magic', redirectTo: 'https://evil.example.test/landing' }), /same-origin/);
assert.equal(posted.url, 'https://app.example.test/api/magic');
assert.equal(posted.options.method, 'POST');
assert.equal(JSON.parse(posted.options.body).email, 'person@example.test');

w.history.pushState({}, '', '/auth/callback#token=retry-token');
await O.consumeMagicLink({
  url: w.location.href, exchangeUrl: '/api/magic/exchange',
  fetch: async () => { throw new TypeError('temporary network failure'); }
}).catch(() => {});
assert.equal(w.location.hash, '#token=retry-token', 'a failed token exchange preserves the fragment for retry');
await assert.rejects(() => O.consumeMagicLink({
  url: 'https://app.example.test/auth/callback?token=query-token',
  exchangeUrl: '/api/magic/exchange', fetch
}), /missing its token in the URL fragment/);
w.history.pushState({}, '', '/auth/callback#token=success-token');
await O.consumeMagicLink({ url: w.location.href, exchangeUrl: '/api/magic/exchange', fetch });
assert.equal(JSON.parse(posted.options.body).token, 'success-token');
assert.equal(w.location.hash, '', 'a successful exchange cleans the token fragment');

assert.doesNotThrow(() => O.assessPasswordStrength('x'));

const defaultUsernameControl = w.document.createElement('ui-auth-username');
w.document.body.append(defaultUsernameControl);
defaultUsernameControl.value = 'long_username_123';
assert.equal(defaultUsernameControl.checkValidity(), true, 'the default username maximum remains 24 when maxlength is omitted');
defaultUsernameControl.remove();

const usernameControl = w.document.createElement('ui-auth-username');
usernameControl.setAttribute('minlength', '3');
usernameControl.setAttribute('maxlength', '8');
w.document.body.append(usernameControl);
usernameControl.value = 'abc';
assert.equal(usernameControl.checkValidity(), true, 'the configured minimum length is accepted');
usernameControl.setAttribute('minlength', '4');
assert.equal(usernameControl.checkValidity(), false, 'changing minlength revalidates the current value');
assert.match(usernameControl.status.textContent, /4–8/, 'the username hint reflects the updated bounds');
usernameControl.value = 'abcd';
assert.equal(usernameControl.checkValidity(), true, 'the updated minimum is enforced');
usernameControl.setAttribute('maxlength', '5');
usernameControl.value = 'abcdef';
assert.equal(usernameControl.checkValidity(), false, 'changing maxlength revalidates overlong values');
assert.match(usernameControl.status.textContent, /4–5/, 'the username hint reflects both configured bounds');
usernameControl.value = 'abcde';
assert.equal(usernameControl.checkValidity(), true, 'a value within the configured bounds remains valid');
usernameControl.remove();

console.log('Authentication module checks passed.');
dom.window.close();

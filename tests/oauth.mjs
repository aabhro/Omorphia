import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { webcrypto } from 'node:crypto';
import { TextEncoder } from 'node:util';
import { readFileSync } from 'node:fs';

const dom = new JSDOM('<!doctype html><html data-ui-theme="dark"><body></body></html>', {
  runScripts: 'outside-only',
  pretendToBeVisual: true,
  url: 'https://app.example.test/'
});
const w = dom.window;
Object.defineProperty(w, 'crypto', { value: webcrypto, configurable: true });
w.TextEncoder = TextEncoder;
w.console.warn = () => {};
w.console.error = () => {};
w.eval(readFileSync('dist/omorphia.min.js', 'utf8'));

const O = w.Omorphia;
const d = w.document;
assert.equal(typeof O.UIOAuthButton, 'function');
assert.equal(typeof O.oauth.configure, 'function');
assert.ok(w.customElements.get('ui-oauth-button'));

const button = d.createElement('ui-oauth-button');
button.setAttribute('provider', 'discord');
button.setAttribute('logo', 'discord');
button.textContent = 'Continue with Discord';
d.body.append(button);
assert.equal(button.control.localName, 'ui-button');
assert.equal(button.labelNode.textContent, 'Continue with Discord');
assert.equal(button.logoNode.getAttribute('src'), 'https://cdn.simpleicons.org/discord');
assert.equal(button.control.getAttribute('variant'), 'secondary');

const customProviderButton = d.createElement('ui-oauth-button');
customProviderButton.setAttribute('provider', 'acme');
d.body.append(customProviderButton);
assert.equal(customProviderButton.labelNode.textContent, 'Continue with Acme');
O.oauth.configure('acme', { name: 'Acme Portal', logo: 'simpleicons' });
assert.equal(customProviderButton.labelNode.textContent, 'Continue with Acme Portal');
assert.equal(customProviderButton.logoNode.getAttribute('src'), 'https://cdn.simpleicons.org/simpleicons');

let customCode = null;
O.oauth.configure('acme', {
  clientId: 'acme-client-id',
  authorizationUrl: 'https://auth.example.test/oauth/authorize',
  redirectUri: 'https://app.example.test/auth/callback',
  scope: 'openid email',
  allowedAuthorizationHosts: ['auth.example.test'],
  onCode: async (detail) => { customCode = detail.code; }
});
customProviderButton.setAttribute('authorization-url', 'https://evil.example.test/authorize');
customProviderButton.setAttribute('exchange-url', 'https://evil.example.test/exchange');
customProviderButton.setAttribute('redirect-uri', 'https://evil.example.test/callback');
customProviderButton.setAttribute('client-id', 'attacker-client');
assert.equal(Object.keys(customProviderButton.options).length, 0, 'HTML attributes cannot override a provider configured through JavaScript');
let customEventDetail = null;
let customEventBubbled = false;
customProviderButton.addEventListener('ui-oauth-code', (event) => { customEventDetail = event.detail; });
d.addEventListener('ui-oauth-code', () => { customEventBubbled = true; }, { once: true });
const customRequest = await O.oauth.buildAuthorizationUrl('acme');
const customCallback = await O.oauth.exchangeCallback(
  'https://app.example.test/auth/callback?code=acme-code&state=' + encodeURIComponent(customRequest.state),
  customProviderButton
);
assert.equal(customCode, 'acme-code');
assert.equal(customCallback.code, 'acme-code');
assert.equal(customEventDetail.provider, 'acme');
assert.equal(customEventDetail.code, undefined, 'OAuth code events expose provider metadata only');
assert.equal(customEventBubbled, false, 'OAuth code events do not bubble to document listeners');

let buttonError = null;
const unconfigured = d.createElement('ui-oauth-button');
unconfigured.setAttribute('provider', 'missing-provider');
unconfigured.textContent = 'Continue';
unconfigured.addEventListener('ui-oauth-error', (event) => { buttonError = event.detail; });
d.body.append(unconfigured);
let bubbledOAuthError = false;
d.addEventListener('ui-oauth-error', () => { bubbledOAuthError = true; }, { once: true });
await unconfigured.start();
assert.match(buttonError.error, /Missing clientId/);
assert.equal(Object.hasOwn(buttonError, 'cause'), false, 'OAuth error events do not expose raw Error objects');
assert.equal(bubbledOAuthError, false, 'OAuth error events are scoped to their originating component');
assert.equal(unconfigured.control.hasAttribute('loading'), false);

O.oauth.configure({
  discord: {
    clientId: 'discord-public-client',
    redirectUri: 'https://app.example.test/auth/callback',
    scope: ['identify', 'email'],
    exchangeUrl: 'https://app.example.test/api/auth/exchange',
    authorizationParams: { prompt: 'consent', client_id: 'cannot-override' }
  }
});

const request = await O.oauth.buildAuthorizationUrl('discord');
const authUrl = new URL(request.url);
assert.equal(authUrl.origin, 'https://discord.com');
assert.equal(authUrl.pathname, '/oauth2/authorize');
assert.equal(authUrl.searchParams.get('client_id'), 'discord-public-client');
assert.equal(authUrl.searchParams.get('scope'), 'identify email');
assert.equal(authUrl.searchParams.get('prompt'), 'consent');
assert.equal(authUrl.searchParams.get('code_challenge_method'), 'S256');
assert.equal(authUrl.searchParams.get('code_challenge').length, 43);
assert.equal(authUrl.searchParams.get('state'), request.state);

const callbackUrl = 'https://app.example.test/auth/callback?code=oauth-code&state=' + encodeURIComponent(request.state);
const callback = O.oauth.consumeCallback(callbackUrl);
assert.equal(callback.provider, 'discord');
assert.equal(callback.code, 'oauth-code');
assert.equal(callback.redirectUri, 'https://app.example.test/auth/callback');
assert.equal(callback.codeVerifier.length, 64);
assert.equal(O.oauth.consumeCallback(callbackUrl).error, 'invalid_state');
assert.equal(O.oauth.consumeCallback('https://app.example.test/'), null);

// Stored OAuth state is untrusted input. Malformed and future-dated records are rejected and consumed.
for (const corrupt of [
  (record) => { record.createdAt = 'yesterday'; },
  (record) => { record.createdAt = Date.now() + 60_000; },
  (record) => { record.codeVerifier = 'short'; },
  (record) => { record.redirectUri = 'https://other.example.test/callback'; },
  (record) => { record.nonce = 'short'; },
  (record) => { record.issuer = 'javascript:alert(1)'; },
  (record) => { record.provider = '../unexpected'; }
]) {
  const malformedRequest = await O.oauth.buildAuthorizationUrl('discord');
  const storageKey = 'omorphia:oauth:' + malformedRequest.state;
  const record = JSON.parse(w.sessionStorage.getItem(storageKey));
  corrupt(record);
  w.sessionStorage.setItem(storageKey, JSON.stringify(record));
  const malformedResult = O.oauth.consumeCallback(
    'https://app.example.test/auth/callback?code=bad&state=' + encodeURIComponent(malformedRequest.state)
  );
  assert.equal(malformedResult.error, 'invalid_state');
  assert.equal(w.sessionStorage.getItem(storageKey), null, 'malformed state is consumed exactly once');
  assert.equal(
    O.oauth.consumeCallback('https://app.example.test/auth/callback?code=bad&state=' + encodeURIComponent(malformedRequest.state)).error,
    'invalid_state'
  );
}

const expiredRequest = await O.oauth.buildAuthorizationUrl('discord');
const expiredKey = 'omorphia:oauth:' + expiredRequest.state;
const expiredRecord = JSON.parse(w.sessionStorage.getItem(expiredKey));
expiredRecord.createdAt = Date.now() - (10 * 60 * 1000) - 1;
w.sessionStorage.setItem(expiredKey, JSON.stringify(expiredRecord));
assert.equal(
  O.oauth.consumeCallback('https://app.example.test/auth/callback?code=old&state=' + encodeURIComponent(expiredRequest.state)).error,
  'expired_state'
);
assert.equal(w.sessionStorage.getItem(expiredKey), null, 'expired state is consumed exactly once');
assert.equal(
  O.oauth.consumeCallback('https://app.example.test/auth/callback?code=old&state=' + encodeURIComponent(expiredRequest.state)).error,
  'invalid_state'
);

// Provider denial, duplicate response fields, issuer binding, and nonce storage are single-use.
const deniedRequest = await O.oauth.buildAuthorizationUrl('discord');
const denied = O.oauth.consumeCallback(
  'https://app.example.test/auth/callback?error=access_denied&error_description=User%20cancelled&state=' + encodeURIComponent(deniedRequest.state)
);
assert.equal(denied.error, 'access_denied');
assert.equal(denied.errorDescription, 'User cancelled');
assert.equal(w.sessionStorage.getItem('omorphia:oauth:' + deniedRequest.state), null);

const duplicateRequest = await O.oauth.buildAuthorizationUrl('discord');
const duplicate = O.oauth.consumeCallback(
  'https://app.example.test/auth/callback?code=one&code=two&state=' + encodeURIComponent(duplicateRequest.state)
);
assert.equal(duplicate.error, 'duplicate_parameter');
assert.equal(w.sessionStorage.getItem('omorphia:oauth:' + duplicateRequest.state), null);

const mismatchRequest = await O.oauth.buildAuthorizationUrl('discord', { issuer: 'https://issuer.example.test' });
const mismatch = O.oauth.consumeCallback(
  'https://app.example.test/auth/callback?code=wrong-issuer&state=' +
  encodeURIComponent(mismatchRequest.state) + '&iss=https%3A%2F%2Fevil.example.test'
);
assert.equal(mismatch.error, 'issuer_mismatch');
assert.equal(mismatch.issuer, 'https://evil.example.test');
assert.equal(w.sessionStorage.getItem('omorphia:oauth:' + mismatchRequest.state), null);

const nonceProbe = await O.oauth.buildAuthorizationUrl('discord', { scope: 'openid profile' });
const nonceValue = new URL(nonceProbe.url).searchParams.get('nonce');
assert.ok(nonceValue && nonceValue.length >= 16, 'OpenID requests receive a random nonce');

// Callback URLs are cleaned after a same-tab state check, then delivered to the app backend.
const requestForExchange = await O.oauth.buildAuthorizationUrl('discord', {
  issuer: 'https://issuer.example.test',
  scope: 'openid profile'
});
const exchangeNonce = new URL(requestForExchange.url).searchParams.get('nonce');
assert.equal(requestForExchange.issuer, 'https://issuer.example.test');
let postedExchange = null;
w.fetch = async (url, options) => {
  postedExchange = { url, options };
  return {
    ok: true, status: 200,
    headers: { get: () => 'application/json' },
    json: async () => ({ authenticated: true })
  };
};
const exchanged = await O.oauth.exchangeCallback(
  'https://app.example.test/auth/callback?code=second-code&state=' + encodeURIComponent(requestForExchange.state) +
  '&iss=https%3A%2F%2Fissuer.example.test'
);
assert.equal(postedExchange.url, 'https://app.example.test/api/auth/exchange');
assert.equal(postedExchange.options.method, 'POST');
assert.equal(postedExchange.options.credentials, 'same-origin');
const postedBody = JSON.parse(postedExchange.options.body);
assert.equal(postedBody.code, 'second-code');
assert.equal(postedBody.provider, 'discord');
assert.equal(postedBody.codeVerifier.length, 64);
assert.equal(postedBody.nonce, exchangeNonce);
assert.equal(postedBody.issuer, 'https://issuer.example.test');
assert.equal(exchanged.issuer, 'https://issuer.example.test');
assert.equal(exchanged.session.authenticated, true);

const requestForCleanup = await O.oauth.buildAuthorizationUrl('discord');
w.history.pushState({}, '', '/auth/callback?code=clean-me&state=' + encodeURIComponent(requestForCleanup.state));
const cleaned = O.oauth.consumeCallback();
assert.equal(cleaned.code, 'clean-me');
assert.equal(w.location.search.includes('code='), false);
assert.equal(w.location.search.includes('state='), false);

// A redirect URI on a different origin cannot access the tab's PKCE verifier.
assert.equal(
  (await O.oauth.buildAuthorizationUrl('redirect-check', {
    clientId: 'redirect-check-client',
    authorizationUrl: 'https://auth.example.test/oauth/authorize',
    redirectUri: 'https://other.example.test/callback',
    allowedAuthorizationHosts: ['auth.example.test']
  }).catch((error) => error.message))
    .includes('same origin'),
  true
);
assert.equal(O.oauth.consumeCallback('https://app.example.test/auth/callback?code=no-state').error, 'missing_state');
assert.throws(() => O.oauth.configure('leaky', { clientSecret: 'never-in-browser' }), /Client secrets must never be configured/);
assert.throws(() => O.oauth.configure({ broken: { authorizationParams: { client_secret: 'nope' } } }), /Client secrets must never be configured/);

let googleCode = null;
w.google = {
  accounts: {
    oauth2: {
      initCodeClient(options) {
        return {
          requestCode() {
            options.callback({ code: 'google-auth-code', scope: 'openid email profile' });
          }
        };
      }
    }
  }
};
O.oauth.configure({
  google: {
    clientId: 'google-browser-client.apps.googleusercontent.com',
    onCode: async (detail) => { googleCode = detail.code; },
    exchangeUrl: 'https://app.example.test/api/google/exchange'
  }
});
let googleFetch = null;
w.fetch = async (url, options) => {
  googleFetch = { url, options };
  return {
    ok: true, status: 200,
    headers: { get: () => 'application/json' },
    json: async () => ({ authenticated: true })
  };
};
const googleButton = d.createElement('ui-oauth-button');
googleButton.setAttribute('provider', 'google');
googleButton.textContent = 'Continue with Google';
let bubbledCode = null;
let googleSuccess = null;
let googleSuccessBubbled = false;
googleButton.addEventListener('ui-oauth-code', (event) => { bubbledCode = event.detail.code; });
googleButton.addEventListener('ui-oauth-success', (event) => { googleSuccess = event.detail; });
d.addEventListener('ui-oauth-success', () => { googleSuccessBubbled = true; }, { once: true });
d.body.append(googleButton);
const googleResult = await googleButton.start();
assert.equal(googleResult.code, 'google-auth-code');
assert.equal(googleCode, 'google-auth-code');
assert.equal(bubbledCode, undefined, 'Google authorization code events expose provider metadata but omit the code');
assert.equal(googleFetch.options.headers['X-Requested-With'], 'XmlHttpRequest');
assert.equal(googleSuccess.provider, 'google');
assert.equal(Object.hasOwn(googleSuccess, 'session'), false, 'OAuth success events do not contain server session payloads');
assert.equal(googleSuccessBubbled, false, 'OAuth success events do not bubble to document listeners');
assert.equal(googleButton.control.hasAttribute('loading'), false);

console.log('OAuth component checks passed.');
dom.window.close();

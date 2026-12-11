import { encodeBase64url } from '../core/encoding.js';
import { define, emit, h, bool, debugWarn } from '../core/index.js';

const PROVIDERS = {
  google: { name: 'Google', logo: 'google', mode: 'google', scope: 'openid email profile', uxMode: 'popup' },
  discord: { name: 'Discord', logo: 'discord', mode: 'pkce', authorizationUrl: 'https://discord.com/oauth2/authorize', scope: 'identify email' },
  github: { name: 'GitHub', logo: 'github', mode: 'pkce', authorizationUrl: 'https://github.com/login/oauth/authorize', scope: 'read:user user:email' }
};

const providerConfigs = new Map();
const googleLoads = new WeakMap();
const STORAGE_PREFIX = 'omorphia:oauth:';
const STATE_TTL = 10 * 60 * 1000;
const RESERVED_PARAMS = new Set([
  'response_type', 'client_id', 'redirect_uri', 'scope', 'state',
  'code_challenge', 'code_challenge_method', 'code_verifier', 'nonce'
]);

function providerKey(provider) {
  const key = String(provider || '').trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9_-]*$/.test(key)) {
    throw new TypeError('OAuth provider names may contain letters, numbers, hyphens, and underscores.');
  }
  return key;
}

function validateConfig(config) {
  if (!config || typeof config !== 'object' || Array.isArray(config)) {
    throw new TypeError('OAuth provider configuration must be an object.');
  }
  const seen = new WeakSet();
  const inspect = (value) => {
    if (!value || typeof value !== 'object' || seen.has(value)) return;
    seen.add(value);
    for (const [key, child] of Object.entries(value)) {
      if (/client[_-]?secret/i.test(key)) {
        throw new Error('Client secrets must never be configured in browser-side Omorphia code. Exchange authorization codes on your server.');
      }
      inspect(child);
    }
  };
  inspect(config);
  return config;
}

function titleCase(provider) {
  return provider.split(/[-_]/).map((part) => part ? part[0].toUpperCase() + part.slice(1) : '').join(' ');
}

function getView(source) {
  return source?.ownerDocument?.defaultView || (typeof window !== 'undefined' ? window : null);
}

const base64Url = (bytes, view) => encodeBase64url(bytes, view);

function randomToken(view, length = 32) {
  if (!view?.crypto?.getRandomValues) {
    throw new Error('A secure browser crypto implementation is required for OAuth.');
  }
  const bytes = new Uint8Array(length);
  view.crypto.getRandomValues(bytes);
  return base64Url(bytes, view);
}

function normalizeScope(scope) {
  if (Array.isArray(scope)) return scope.map((item) => String(item).trim()).filter(Boolean).join(' ');
  return String(scope || '').trim().replace(/\s+/g, ' ');
}

function validateHttpsUrl(value, label) {
  let url;
  try { url = new URL(value); } catch { throw new Error(label + ' must be an absolute URL.'); }
  const localHttp = url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (url.username || url.password) throw new Error(label + ' must not contain credentials.');
  if (url.protocol !== 'https:' && !localHttp) {
    throw new Error(label + ' must use HTTPS (HTTP is allowed only on localhost).');
  }
  return url;
}

function resolveConfig(provider, overrides = {}) {
  const key = providerKey(provider);
  const preset = PROVIDERS[key] || { name: titleCase(key), logo: key, mode: 'pkce' };
  const configured = providerConfigs.get(key) || {};
  const suppliedOverrides = providerConfigs.has(key) ? Object.fromEntries(
    Object.entries(overrides).filter(([name]) => ![
      'exchangeUrl', 'authorizationUrl', 'redirectUri', 'mode', 'clientId',
      'allowedExchangeOrigins', 'allowedAuthorizationHosts'
    ].includes(name))
  ) : overrides;
  const config = { ...preset, ...configured, ...suppliedOverrides };
  validateConfig(config);
  config.provider = key;
  config.name = config.name || titleCase(key);
  config.scope = normalizeScope(config.scope);
  return config;
}

function validateAuthorizationHost(provider, config, authorizationUrl) {
  const preset = PROVIDERS[provider];
  if (preset?.authorizationUrl) {
    if (authorizationUrl.origin !== new URL(preset.authorizationUrl).origin) {
      throw new Error('authorizationUrl does not match the configured provider host.');
    }
    return;
  }
  const allowedHosts = Array.isArray(config.allowedAuthorizationHosts) ? config.allowedAuthorizationHosts : [];
  const allowed = allowedHosts.some((entry) => {
    try {
      const candidate = String(entry).includes('://') ? new URL(String(entry)) : null;
      return candidate ? candidate.hostname.toLowerCase() === authorizationUrl.hostname.toLowerCase() : String(entry).toLowerCase() === authorizationUrl.hostname.toLowerCase();
    } catch { return false; }
  });
  if (!allowed) throw new Error('Custom OAuth providers must configure allowedAuthorizationHosts for authorizationUrl.');
}

function validateExchangeOrigin(config, endpoint, view) {
  if (endpoint.origin === view.location.origin) return;
  const allowedOrigins = Array.isArray(config.allowedExchangeOrigins) ? config.allowedExchangeOrigins : [];
  const allowed = allowedOrigins.some((entry) => {
    try {
      const candidate = new URL(String(entry));
      return candidate.origin === endpoint.origin && candidate.pathname === '/' && !candidate.search && !candidate.hash && !candidate.username && !candidate.password;
    } catch { return false; }
  });
  if (!allowed) throw new Error('exchangeUrl must be same-origin or listed in allowedExchangeOrigins.');
}

function saveRequest(view, state, request) {
  try {
    view.sessionStorage.setItem(STORAGE_PREFIX + state, JSON.stringify(request));
  } catch (error) {
    debugWarn('OAuth state could not be stored in sessionStorage.', error);
    throw new Error('OAuth state could not be stored in sessionStorage. Check browser privacy settings and storage access.');
  }
}

async function preparePkce(provider, config, view) {
  if (!view?.crypto?.subtle) throw new Error('Web Crypto is required to create a PKCE challenge. Serve the application over HTTPS or localhost.');
  if (!config.clientId) throw new Error('Missing clientId for OAuth provider "' + provider + '".');
  if (!config.redirectUri) throw new Error('Missing redirectUri for OAuth provider "' + provider + '".');
  if (!config.authorizationUrl) throw new Error('Missing authorizationUrl for OAuth provider "' + provider + '".');

  const authorizationUrl = validateHttpsUrl(config.authorizationUrl, 'authorizationUrl');
  validateAuthorizationHost(provider, config, authorizationUrl);
  const redirectUri = validateHttpsUrl(config.redirectUri, 'redirectUri');
  const expectedIssuer = config.issuer == null ? '' : String(config.issuer).trim();
  if (expectedIssuer) {
    const issuerUrl = validateHttpsUrl(expectedIssuer, 'issuer');
    if (issuerUrl.search || issuerUrl.hash || issuerUrl.username || issuerUrl.password) {
      throw new Error('issuer must not contain a query, fragment, or credentials.');
    }
  }
  if (redirectUri.origin !== view.location.origin) {
    throw new Error('redirectUri must use the same origin as the app so the PKCE verifier can be recovered securely after redirect.');
  }
  const state = randomToken(view);
  const codeVerifier = randomToken(view, 48);
  const digest = await view.crypto.subtle.digest('SHA-256', new TextEncoder().encode(codeVerifier));
  const codeChallenge = base64Url(new Uint8Array(digest), view);
  let nonce = '';
  if (config.nonce != null) {
    if (typeof config.nonce !== 'string' || config.nonce.length < 16 || config.nonce.length > 256) {
      throw new Error('nonce must be a random string between 16 and 256 characters.');
    }
    nonce = config.nonce;
  } else if (config.scope.split(' ').includes('openid')) {
    nonce = randomToken(view);
  }

  const params = authorizationUrl.searchParams;
  params.set('response_type', 'code');
  params.set('client_id', String(config.clientId));
  params.set('redirect_uri', redirectUri.href);
  if (config.scope) params.set('scope', config.scope);
  params.set('state', state);
  params.set('code_challenge', codeChallenge);
  params.set('code_challenge_method', 'S256');
  if (nonce) params.set('nonce', nonce);

  for (const [key, value] of Object.entries(config.authorizationParams || {})) {
    if (RESERVED_PARAMS.has(key.toLowerCase()) || value == null) continue;
    params.set(key, String(value));
  }

  saveRequest(view, state, {
    provider, state, codeVerifier, redirectUri: redirectUri.href, nonce,
    issuer: expectedIssuer, createdAt: Date.now()
  });
  return {
    provider,
    url: authorizationUrl.href,
    state,
    redirectUri: redirectUri.href,
    scope: config.scope,
    ...(expectedIssuer ? { issuer: expectedIssuer } : {}),
    codeChallengeMethod: 'S256'
  };
}

function loadGoogleIdentity(view) {
  if (view.google?.accounts?.oauth2) return Promise.resolve(view.google);
  const existing = googleLoads.get(view);
  if (existing) return existing;

  const promise = new Promise((resolve, reject) => {
    let script = view.document.getElementById('omorphia-google-identity');
    if (!script) {
      script = view.document.createElement('script');
      script.id = 'omorphia-google-identity';
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
    }
    const cleanup = () => {
      script.removeEventListener('load', onLoad);
      script.removeEventListener('error', onError);
    };
    const onLoad = () => {
      cleanup();
      if (view.google?.accounts?.oauth2) resolve(view.google);
      else {
        googleLoads.delete(view);
        script.remove();
        reject(new Error('Google Identity Services loaded without its OAuth API.'));
      }
    };
    const onError = () => {
      cleanup();
      googleLoads.delete(view);
      script.remove();
      reject(new Error('Google Identity Services could not be loaded. Check your network and Content Security Policy.'));
    };
    script.addEventListener('load', onLoad);
    script.addEventListener('error', onError);
    if (!script.isConnected) view.document.head.append(script);
  });
  googleLoads.set(view, promise);
  return promise;
}

function emitOAuthError(source, provider, error) {
  debugWarn('OAuth operation failed for ' + provider + '.', error);
  if (source) emit(source, 'ui-oauth-error', {
    provider,
    error: error?.message || String(error)
  }, false, { bubbles: false, composed: false });
}

function refreshOAuthButtons(provider) {
  if (typeof document === 'undefined') return;
  document.querySelectorAll('ui-oauth-button').forEach((button) => {
    if (button.provider?.toLowerCase() === provider) button.render();
  });
}

async function sendCode(config, detail, view, source, googlePopup = false) {
  if (typeof config.onCode === 'function') await config.onCode(detail);
  if (!config.exchangeUrl) return null;
  if (typeof view.fetch !== 'function') throw new Error('Fetch is unavailable for the configured OAuth exchange endpoint.');

  const endpoint = validateHttpsUrl(config.exchangeUrl, 'exchangeUrl');
  validateExchangeOrigin(config, endpoint, view);
  const headers = Object.fromEntries(Object.entries(config.exchangeHeaders || {})
    .filter(([name]) => !['accept', 'content-type'].includes(name.toLowerCase())));
  headers.Accept = 'application/json';
  headers['Content-Type'] = 'application/json';
  if (googlePopup) headers['X-Requested-With'] = 'XmlHttpRequest';

  const AbortControllerClass = view.AbortController || globalThis.AbortController;
  const controller = new AbortControllerClass();
  const timeout = view.setTimeout(() => controller.abort(), 15000);
  try {
    const response = await view.fetch(endpoint.href, {
      method: 'POST',
      credentials: config.exchangeCredentials || 'same-origin',
      headers,
      body: JSON.stringify(detail),
      signal: controller.signal,
      redirect: 'error'
    });

    const contentType = response.headers?.get?.('content-type') || '';
    let payload;
    if (contentType.toLowerCase().includes('json')) {
      try { payload = await response.json(); }
      catch { throw new Error('OAuth exchange endpoint returned invalid JSON.'); }
    } else {
      payload = await response.text();
    }

    if (!response.ok) {
      const message = payload && typeof payload === 'object' ? payload.message : payload;
      throw new Error(message || 'OAuth code exchange failed with HTTP ' + response.status + '.');
    }
    if (source) emit(source, 'ui-oauth-success', { provider: config.provider }, false, { bubbles: false, composed: false });
    return payload;
  } catch (error) {
    if (controller.signal.aborted) throw new Error('OAuth exchange request timed out.');
    throw error;
  } finally {
    view.clearTimeout(timeout);
  }
}

function startGoogle(provider, config, view, source) {
  if (!config.clientId) throw new Error('Missing clientId for Google OAuth.');
  const gis = view.google;
  if (!gis?.accounts?.oauth2) {
    throw new Error('Google Identity Services is still loading. Try again in a moment.');
  }
  const scope = config.scope || PROVIDERS.google.scope;
  const uxMode = config.uxMode || 'popup';
  const options = { client_id: String(config.clientId), scope, ux_mode: uxMode };

  if (uxMode === 'redirect') {
    if (!config.redirectUri) throw new Error('Google redirect mode requires redirectUri.');
    if (!config.state) throw new Error('Google redirect mode requires a server-created, single-use state value.');
    options.redirect_uri = validateHttpsUrl(config.redirectUri, 'redirectUri').href;
    options.state = String(config.state);
    const request = {
      provider, mode: uxMode, state: options.state,
      redirectUri: options.redirect_uri, scope
    };
    if (source) emit(source, 'ui-oauth-start', request);
    gis.accounts.oauth2.initCodeClient(options).requestCode();
    return request;
  }
  if (uxMode !== 'popup') throw new Error('Google uxMode must be "popup" or "redirect".');

  return new Promise((resolve, reject) => {
    options.callback = async (response) => {
      if (!response || response.error || !response.code) {
        const error = new Error(response?.error_description || response?.error || 'Google did not return an authorization code.');
        emitOAuthError(source, provider, error);
        reject(error);
        return;
      }
      const detail = { provider, code: response.code, scope: response.scope || scope };
      if (source) emit(source, 'ui-oauth-code', { provider }, false, { bubbles: false, composed: false });
      try {
        const session = await sendCode(config, detail, view, source, true);
        resolve(session == null ? detail : { ...detail, session });
      } catch (error) {
        emitOAuthError(source, provider, error);
        reject(error);
      }
    };
    options.error_callback = (response) => {
      const error = new Error(response?.message || response?.type || 'Google sign-in was interrupted.');
      emitOAuthError(source, provider, error);
      reject(error);
    };
    if (source) emit(source, 'ui-oauth-start', { provider, mode: 'google-popup', scope });
    try { gis.accounts.oauth2.initCodeClient(options).requestCode(); }
    catch (error) { reject(error); }
  });
}

export const oauth = {
  /** Configure one provider or a map of providers. Never place client secrets here. */
  configure(providerOrMap, config) {
    if (typeof providerOrMap === 'string') {
      const provider = providerKey(providerOrMap);
      validateConfig(config);
      providerConfigs.set(provider, { ...(providerConfigs.get(provider) || {}), ...config });
      refreshOAuthButtons(provider);
      return oauth;
    }
    if (!providerOrMap || typeof providerOrMap !== 'object' || Array.isArray(providerOrMap)) {
      throw new TypeError('Pass a provider name and config, or a map of provider configs.');
    }
    for (const [provider, next] of Object.entries(providerOrMap)) {
      const key = providerKey(provider);
      validateConfig(next);
      providerConfigs.set(key, { ...(providerConfigs.get(key) || {}), ...next });
      refreshOAuthButtons(key);
    }
    return oauth;
  },

  get(provider) { return { ...resolveConfig(provider) }; },

  async buildAuthorizationUrl(provider, overrides = {}, source = null) {
    const config = resolveConfig(provider, overrides);
    if (config.mode === 'google') {
      throw new Error('Google uses Google Identity Services. Call oauth.start("google") instead.');
    }
    const view = getView(source);
    if (!view) throw new Error('OAuth requires a browser window.');
    const request = await preparePkce(config.provider, config, view);
    if (source) emit(source, 'ui-oauth-start', request);
    return request;
  },

  async start(provider, overrides = {}, source = null) {
    const config = resolveConfig(provider, overrides);
    const view = getView(source);
    if (!view) throw new Error('OAuth requires a browser window.');
    if (config.mode === 'google') return startGoogle(config.provider, config, view, source);
    const request = await oauth.buildAuthorizationUrl(config.provider, config, source);
    view.location.assign(request.url);
    return request;
  },

  consumeCallback(input) {
    const view = getView();
    if (!view) throw new Error('OAuth requires a browser window.');
    const url = input instanceof URL ? input : new URL(input || view.location.href, view.location.href);
    const isCurrentUrl = !input || url.href === view.location.href;
    const cleanUrl = () => {
      if (!isCurrentUrl || !view.history?.replaceState) return;
      const clean = new URL(url.href);
      for (const key of ['code', 'state', 'error', 'error_description', 'scope', 'iss']) {
        clean.searchParams.delete(key);
      }
      view.history.replaceState(view.history.state, '', clean.pathname + clean.search + clean.hash);
    };
    const state = url.searchParams.get('state');
    const code = url.searchParams.get('code');
    const error = url.searchParams.get('error');
    const responseIssuer = url.searchParams.get('iss') || '';
    const duplicateParameter = ['state', 'code', 'error', 'iss'].some((key) => url.searchParams.getAll(key).length > 1);
    if (!state && !code && !error) return null;
    cleanUrl();
    if (duplicateParameter) {
      if (state) {
        try { view.sessionStorage.removeItem(STORAGE_PREFIX + state); }
        catch (error) { debugWarn('Could not clear an OAuth state record after a duplicate callback.', error); }
      }
      return { provider: null, error: 'duplicate_parameter', errorDescription: 'The OAuth callback contained duplicate security parameters.' };
    }
    if (!state) {
      return { provider: null, error: 'missing_state', errorDescription: 'The OAuth callback did not include state.' };
    }

    let record = null;
    try {
      const storageKey = STORAGE_PREFIX + state;
      const raw = view.sessionStorage.getItem(storageKey);
      view.sessionStorage.removeItem(storageKey);
      if (raw) record = JSON.parse(raw);
    } catch (error) {
      debugWarn('Could not read and consume an OAuth state record.', error);
      return { provider: null, error: 'state_storage_unavailable', state };
    }
    const now = Date.now();
    let validRecord = !!record && typeof record === 'object' && !Array.isArray(record) &&
      record.state === state &&
      typeof record.provider === 'string' &&
      Number.isFinite(record.createdAt) &&
      record.createdAt >= 0 &&
      record.createdAt <= now &&
      typeof record.codeVerifier === 'string' &&
      /^[A-Za-z0-9_-]{43,128}$/.test(record.codeVerifier) &&
      typeof record.redirectUri === 'string' &&
      (record.nonce === undefined || record.nonce === '' ||
        (typeof record.nonce === 'string' && record.nonce.length >= 16 && record.nonce.length <= 256)) &&
      (record.issuer === undefined || record.issuer === '' ||
        (typeof record.issuer === 'string' && record.issuer.length <= 2048));
    if (validRecord) {
      try {
        providerKey(record.provider);
        const redirectUri = validateHttpsUrl(record.redirectUri, 'redirectUri');
        const expectedIssuer = record.issuer ? validateHttpsUrl(record.issuer, 'issuer') : null;
        validRecord = redirectUri.origin === view.location.origin &&
          (!expectedIssuer || (!expectedIssuer.search && !expectedIssuer.hash && !expectedIssuer.username && !expectedIssuer.password));
      } catch (error) {
        debugWarn('An OAuth state record failed validation.', error);
        validRecord = false;
      }
    }
    if (!validRecord) {
      return { provider: null, error: 'invalid_state', errorDescription: 'The OAuth state record is missing or malformed. Start sign-in again.', state };
    }
    if (now - record.createdAt > STATE_TTL) {
      return { provider: record.provider, error: 'expired_state', errorDescription: 'The OAuth request expired. Start again.', state };
    }
    if (record.issuer && responseIssuer !== record.issuer) {
      return {
        provider: record.provider, error: 'issuer_mismatch',
        errorDescription: 'The authorization response issuer did not match the configured issuer.',
        issuer: responseIssuer || undefined, state
      };
    }
    if (error) {
      return {
        provider: record.provider, error,
        errorDescription: (url.searchParams.get('error_description') || '').slice(0, 1024),
        issuer: responseIssuer || undefined, state
      };
    }
    if (!code) {
      return {
        provider: record.provider, error: 'missing_code',
        errorDescription: 'The OAuth callback did not include an authorization code.',
        issuer: responseIssuer || undefined, state
      };
    }
    return {
      provider: record.provider, code, codeVerifier: record.codeVerifier,
      redirectUri: record.redirectUri, nonce: record.nonce || undefined,
      issuer: responseIssuer || undefined, state
    };
  },

  /** Validate and consume the redirect callback, then optionally POST the code to your own backend. */
  async exchangeCallback(input, source = null) {
    const callback = oauth.consumeCallback(input);
    if (!callback || callback.error) {
      if (callback?.error) emitOAuthError(source, callback.provider, new Error(callback.errorDescription || callback.error));
      return callback;
    }
    const config = resolveConfig(callback.provider);
    if (!config.exchangeUrl) {
      if (typeof config.onCode === 'function') await config.onCode(callback);
      if (source) emit(source, 'ui-oauth-code', { provider: callback.provider }, false, { bubbles: false, composed: false });
      return callback;
    }
    try {
      const view = getView(source);
      const session = await sendCode(config, callback, view, source, false);
      return { ...callback, session };
    } catch (error) {
      emitOAuthError(source, callback.provider, error);
      throw error;
    }
  }
};

export class UIOAuthButton extends HTMLElement {
  static observedAttributes = [
    'provider', 'logo', 'variant', 'size', 'block', 'disabled', 'client-id',
    'redirect-uri', 'scope', 'authorization-url', 'mode', 'exchange-url', 'ux-mode'
  ];

  connectedCallback() {
    if (this.control) { this.render(); this.preloadGoogle(); return; }
    const labelNodes = [...this.childNodes];
    this.control = h('ui-button', {
      class: 'ui-oauth-control',
      variant: this.getAttribute('variant') || 'secondary'
    });
    this.logoNode = h('img', {
      class: 'ui-oauth-logo', alt: '', 'aria-hidden': 'true',
      loading: 'lazy', decoding: 'async', referrerpolicy: 'no-referrer'
    });
    this.labelNode = h('span', { class: 'ui-oauth-label' }, ...labelNodes);
    this.control.append(this.logoNode, this.labelNode);
    this.control.addEventListener('click', () => this.start());
    this.replaceChildren(this.control);
    this.render();
    this.preloadGoogle();
  }

  attributeChangedCallback() {
    if (this.control) {
      this.render();
      this.preloadGoogle();
    }
  }

  preloadGoogle() {
    if (this.provider.toLowerCase() !== 'google') return;
    const view = getView(this);
    if (!view) return;
    if (view.google?.accounts?.oauth2) {
      this._googleLoadError = null;
      return;
    }
    if (this._googleReady) return;
    this._googleReady = loadGoogleIdentity(view).catch((error) => {
      this._googleLoadError = error;
      this._googleReady = null;
      return null;
    });
  }

  get provider() { return this.getAttribute('provider') || ''; }
  get disabled() { return bool(this, 'disabled'); }
  set disabled(value) { this.toggleAttribute('disabled', !!value); }

  get options() {
    if (providerConfigs.has(this.provider.toLowerCase())) return {};
    const result = {};
    const attrs = {
      'client-id': 'clientId',
      'redirect-uri': 'redirectUri',
      scope: 'scope',
      'authorization-url': 'authorizationUrl',
      mode: 'mode',
      'exchange-url': 'exchangeUrl',
      'ux-mode': 'uxMode'
    };
    for (const [attribute, key] of Object.entries(attrs)) {
      if (this.hasAttribute(attribute)) result[key] = this.getAttribute(attribute);
    }
    return result;
  }

  render() {
    if (!this.control) return;
    const provider = this.provider.toLowerCase();
    const fallback = PROVIDERS[provider] || { name: titleCase(provider || 'provider'), logo: provider };
    const preset = { ...fallback, ...(providerConfigs.get(provider) || {}) };
    const logo = this.getAttribute('logo') || preset.logo;
    if (logo && logo !== 'none' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(logo)) {
      this.logoNode.hidden = false;
      this.logoNode.src = 'https://cdn.simpleicons.org/' + encodeURIComponent(logo);
    } else {
      this.logoNode.removeAttribute('src');
      this.logoNode.hidden = true;
    }
    const hasAuthorLabel = !this._generatedLabel && [...this.labelNode.childNodes].some((node) =>
      node.nodeType === 3 ? node.textContent.trim() : !!node.textContent?.trim()
    );
    if (!hasAuthorLabel) {
      this.labelNode.textContent = 'Continue with ' + (preset.name || titleCase(provider || 'provider'));
      this._generatedLabel = true;
    } else {
      this._generatedLabel = false;
    }

    this.control.setAttribute('variant', this.getAttribute('variant') || 'secondary');
    this.control.setAttribute('size', this.getAttribute('size') || 'md');
    this.control.toggleAttribute('disabled', this.disabled);
    this.control.toggleAttribute('block', bool(this, 'block'));
    this.control.setAttribute('aria-label', this.labelNode.textContent.trim());
  }

  async start() {
    if (this.disabled || this.control?.hasAttribute('loading')) return null;
    this.control?.setAttribute('loading', '');
    try {
      if (this.provider.toLowerCase() === 'google') {
        const view = getView(this);
        if (!view?.google?.accounts?.oauth2) {
          throw this._googleLoadError || new Error('Google Identity Services is still loading. Try again in a moment.');
        }
      }
      const result = await oauth.start(this.provider, this.options, this);
      this.control?.removeAttribute('loading');
      return result;
    } catch (error) {
      this.control?.removeAttribute('loading');
      emitOAuthError(this, this.provider, error);
      return null;
    }
  }
}

define('ui-oauth-button', UIOAuthButton);

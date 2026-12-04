# Authentication and WebAuthn security review

> Scope: browser-side library only. Omorphia does not contain an authentication server, database, credential store, or session issuer. This review hardens request parsing and serialization in the browser. It cannot certify the consuming application's server.

## Browser-side changes

The passkey helper now rejects malformed server options before calling the WebAuthn API. Challenges, user IDs, and credential IDs must be canonical base64url byte strings with bounded lengths. Registration requires an RP name, user identity, and a bounded public-key algorithm list. Assertion and exclusion credential descriptors are checked, transport names are allow-listed, timeouts are bounded, and an RP ID must be the current hostname or one of its parent domains. Browser credentials are serialized as byte-safe base64url JSON. The helper exposes a capability check for user-verifying platform authenticators.

The helper does not decide whether a credential is trusted. The response is untrusted input until the backend validates it.

## Mandatory server verification checklist

### Registration

- Generate a cryptographically random challenge for the authenticated or explicitly initiated registration ceremony. Bind it to the user, session, expected origin, RP ID, and ceremony type.
- Store the challenge server-side with a short expiry. Consume it atomically exactly once, including on failed verification.
- Require the expected clientDataJSON type (webauthn.create), exact origin allow-list match, exact challenge match, and expected RP ID hash in authenticator data.
- Parse and verify attestation according to an explicit policy. Do not accept an attestation format or trust root merely because the browser returned it.
- Verify user presence and the user-verification requirement selected by policy.
- Enforce an algorithm allow-list. Reject unsupported COSE algorithms, malformed CBOR, invalid credential IDs, and invalid public keys.
- Bind the new credential to the intended account. Enforce credential ID uniqueness and prevent a caller from registering against another account's session.
- Persist the credential public key, credential ID, transports, authenticator metadata needed by policy, backup eligibility/state when returned and relevant to policy, and creation time. Do not store a reusable private key.
- Generate a stable, opaque user handle of at most 64 bytes. It must not contain a username, email address, or other personal identifier, and must never be reassigned to another account.
- Use the narrowest stable RP ID that fits the application. Do not widen it to a parent domain solely for convenience or unrelated subdomain sharing.
- Use a maintained server-side WebAuthn library for CBOR, COSE, attestation, and signature verification. Do not hand-roll those protocol parsers.

### Authentication

- Generate a fresh, unpredictable, short-lived challenge on the server and bind it to the account lookup or discoverable-credential flow.
- Require clientDataJSON type (webauthn.get), exact origin, exact challenge, RP ID hash, and credential ownership.
- Verify user-presence and user-verification flags against policy.
- Verify the assertion signature over authenticator data and the client-data hash using the stored credential public key.
- Validate user handle/account binding and reject credentials that are revoked or no longer active.
- Handle signature counters as risk signals, not a universal monotonic requirement. Synced passkeys and multi-device credentials may not produce a strictly increasing counter. Define the policy before treating a counter decrease as compromise.
- Treat backup eligibility and backup state as policy/risk inputs only. They do not prove user verification, the sync provider, or a particular assurance level.
- Consume the challenge atomically and prevent assertion replay. Apply per-account, per-IP, and per-credential abuse controls without turning account lookup into an enumeration oracle.

### Session and application boundary

- Rotate the session identifier after authentication and privilege changes.
- Use Secure, HttpOnly, and appropriate SameSite cookie settings. Keep bearer session secrets out of localStorage and URL query strings.
- Protect cookie-authenticated state-changing endpoints against CSRF. Enforce authorization on every protected server request; a valid passkey is authentication, not authorization.
- Use HTTPS for production endpoints and validate the exact configured origin and RP ID. Do not accept arbitrary callback URLs, origins, or redirect destinations.
- For native app passkeys, explicitly allow-list the platform-specific origin and review the Android Digital Asset Links or Apple Associated Domains association files as part of RP configuration.
- Rate-limit failed ceremonies and recovery paths. Make account recovery at least as resistant to takeover as passkey sign-in.
- Log security-relevant outcomes without logging challenges, session tokens, recovery secrets, raw credentials, or unnecessary personal data.
- Test challenge expiry, replay, cross-account substitution, origin mismatch, RP ID mismatch, missing user verification, revoked credentials, malformed payloads, concurrent challenge use, and recovery abuse.

## Other authentication flows

TOTP comparisons and recovery-code helpers in this package are convenience primitives, not session authorities. The backend must verify OTPs, use constant-time comparison where applicable, rate-limit attempts, atomically mark codes as consumed, prevent TOTP replay within the accepted time step, hash recovery codes with a suitable password-hashing or keyed-hash design, and rotate recovery material after use. The browser OAuth helper validates single-use state, expiry, duplicate callback parameters, bounded nonce records, and an optional exact authorization-response issuer configured through `issuer`. It preserves the response `iss` and nonce in the callback payload for the exchange endpoint. This does not replace provider token signature, issuer, audience, nonce, redirect URI, code verifier, replay, and session verification on the server.

## References

- [OWASP Passkeys Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Passkeys_Security_Cheat_Sheet.html)
- [W3C Web Authentication: An API for accessing Public Key Credentials](https://www.w3.org/TR/webauthn-3/)
- [Google: Authenticate with a passkey on the server](https://developers.google.com/identity/passkeys/developer-guides/server-authentication)
- [MDN: Web Authentication API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API)

## Release gate

- [x] Browser-side option validation and serialization are covered by unit tests.
- [x] The package documents the security boundary and server requirements.
- [ ] A consuming backend must complete and independently test every server-side checklist item.
- [ ] A penetration test or security review must validate the actual deployed application and session configuration.

Do not describe Omorphia alone as providing end-to-end passkey authentication.

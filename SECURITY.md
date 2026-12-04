# Security policy

Omorphia is a browser-side UI library. It does not provide an authentication server, session issuer, or application backend.

## Reporting a vulnerability

Do not disclose vulnerabilities in public issues, discussions, or pull requests.

Use GitHub's private vulnerability reporting for this repository when it is available. Open the repository's **Security** tab and select **Report a vulnerability**. If private reporting is unavailable, contact the maintainer through the GitHub profile to request a private reporting channel. Share technical details only through that private channel.

Please include the affected version or commit, the relevant component or API, the impact, and a minimal reproduction. Do not include real user data, credentials, or production secrets.

## Security boundaries

Browser-side validation does not replace server-side authentication, authorization, token validation, WebAuthn challenge/signature verification, CSRF protection, or session management. See the [authentication security guide](docs/guides/security-authentication.md) for the library's scope and backend responsibilities.

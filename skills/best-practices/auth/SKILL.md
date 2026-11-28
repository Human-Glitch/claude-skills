---
name: auth
description: Apply authentication, authorization, token handling, and frontend credential storage when writing or reviewing code. Use when protecting endpoints, issuing or validating tokens, managing sessions, or deciding where a client stores credentials.
---

# Auth

## Overview

Verify identity on every request, check permission on every protected action, and keep credentials out of reach of scripts. This skill states strategy and does not prescribe tools.

The practices here are based on a public-facing, enterprise-scale application. Not every application needs all of them. Apply the practices that fit the scope and visibility of the application, and say which were left out and why.

## Choosing the auth level

Answer each question, take the highest level any answer gives, and confirm the result with the user. Re-run it when the audience, data, or architecture changes.

| Question | Level 0: Local | Level 1: Internal | Level 2: Public | Level 3: Enterprise |
|---|---|---|---|---|
| Who can reach it? | Only the engineer, locally | Only the organization's own people | Anyone on the internet | Anyone on the internet, at scale |
| What data does it hold? | Offline test data only | Real internal data | Real user data | Sensitive, regulated, or multi-tenant data |
| How is it built? | One local process | One application | One backend plus frontend | Several services or tenants |

Each level adds to the one before it:

| Practice | Level 0 | Level 1 | Level 2 | Level 3 |
|---|---|---|---|---|
| Identity | None | Organization single sign-on | Own user accounts | External identity provider |
| JWT bearer, signed, encrypted, expiring | No | Yes | Yes | Yes |
| Refresh and revocation | No | Optional | Required | Required |
| Authorization | None | Role-based | Role-based with ownership checks | Role-based with ownership and tenant checks |
| CSRF protection | No | If cookies are used | Required | Required |
| Rate limiting | No | Optional | Required | Required |
| Service-to-service auth | No | No | If services exist | Required |
| MFA | No | Through single sign-on if offered | Offered | Required |
| Key management | No | Secrets manager | Secrets manager, rotated | Secrets manager, rotated on a schedule |
| Audit logging | No | Sign-ins and denials | Required | Required, including sensitive data access |
| CORS | No | If browser clients exist | Required | Required |

Level 0 is only for proof-of-concept work on offline test data. Add the next level before any real data or users arrive.

### Data sensitivity

Classify the most sensitive data the application holds, using the classes `security` defines. Sensitivity sets a minimum level, whatever the audience or architecture.

| Data | Minimum level |
|---|---|
| Public or non-sensitive internal data | Level 1 |
| Personally identifiable information (PII) | Level 2 |
| Protected health information (PHI), financial, or other regulated data | Level 3 |

- Real PII or PHI never exists at Level 0. Use synthetic test data instead.
- Apply the stricter of the level from the questions and the minimum from the data.
- Follow `security` for how sensitive data is classified, handled, stored, and logged.

## Where the application runs

Apply this after choosing the level. It decides how the application itself is secured.

| Runs | Reaches services | Rules |
|---|---|---|
| On the user's device | No | No network auth is needed. Bind any local listener to loopback only. Protect local data with operating system permissions and encrypt sensitive data at rest. |
| On the user's device | Yes | Treat the device as untrusted. Embed no secrets or keys. Sign the user in with the framework's OAuth flow using PKCE. Keep tokens in the operating system's secure store. The service enforces auth for its level. |
| On a server | No | The level's rules apply to inbound requests. |
| On a server | Yes | Take outbound credentials from a secrets manager, give each service the least access it needs, and authenticate service calls as the level requires. |

A device-side application never holds the rules that protect data. The service it reaches does.

## Frameworks

- Use the stack's built-in authentication and authorization framework for every concern in this skill.
- Build a custom implementation only to fill a gap the framework does not cover, and keep it as small as possible.


## Authentication

- Authenticate with the JWT bearer token pattern. Clients send the token in the Authorization header.
- From Level 1 up, require a valid token on every endpoint except health checks. Deny by default.
- Tokens must be signed and encrypted, and must carry an expiration that is validated on every request. Reject tokens that are expired, unsigned, or tampered with.
- Keep token lifetimes short, and invalidate sessions and tokens on logout.
- Use the stack's established authentication mechanism. Do not write custom cryptography or password handling.
- Store passwords only as salted hashes made with a slow, purpose-built algorithm.

## Refresh and revocation

- Issue short-lived access tokens and renew them with a refresh token. Rotate the refresh token on every use.
- Provide a way to revoke tokens, so logout and a compromised account take effect before expiration.
- Reject a reused refresh token and revoke its whole chain.

## Authorization

- Check authorization on the server for every action and every resource, including ownership. Never rely on the client.
- Grant each role and service the least privilege it needs.
- Expose sensitive fields only to callers authorized for them.

## Frontend storage

- The frontend stores secrets, such as session identifiers and tokens, only in cookies marked HttpOnly and Secure, set by the server and sent over HTTPS only.
- Set SameSite on those cookies.
- Every cookie must expire by default. Set an explicit, limited lifetime, and extend it only when the user asks for a longer one.
- Never store secrets in local storage, session storage, application state, URLs, or any other place scripts can read.
- Browser clients hold the token only in such a cookie. The edge compute or backend attaches it as the bearer token on calls to services.

## CSRF

- Protect every state-changing request that authenticates by cookie against cross-site request forgery. SameSite alone is not enough.
- Use the framework's CSRF protection, such as anti-forgery tokens.

## Rate limiting

- Rate limit login, token, and refresh endpoints, and lock or slow an account after repeated failures.
- Use the framework's or the gateway's rate limiter, and return the status code for too many requests.

## Service-to-service

- Every service call is authenticated. Services never trust a request because it comes from the internal network.
- Authenticate services with their own short-lived credentials, and pass the user's token on when the call acts on the user's behalf.
- Give each service only the access it needs.

## MFA and recovery

- Require multi-factor authentication at Level 3 and for any account that can reach PHI or other regulated data. Offer it at Level 2.
- Use the framework's multi-factor support. Prefer authenticator apps or passkeys over SMS.
- Password reset and account recovery use single-use, short-lived links sent to the verified address. Never reveal whether an account exists.
- Recovery must not bypass multi-factor authentication.

## Key management

- Sign and encrypt tokens with keys handled as secrets under `security`: held in a secrets manager, never in code, configuration files, or the frontend.
- Use current, framework-recommended algorithms. Never accept the none algorithm, and pin the allowed algorithms on validation.
- Rotate keys on a schedule and after any suspected exposure. Identify keys in the token header so old tokens remain valid until they expire.
- Use separate keys for signing and encryption, and separate keys per environment.

## Audit logging

- Log sign-ins, sign-in failures, token refresh and revocation, permission denials, and access to sensitive data.
- Each entry records who, what, when, the outcome, and the correlation identifier. Never log passwords, tokens, keys, or sensitive data.
- Follow `observability` for format, correlation, and sparing use.
- Audit entries are never edited or deleted by the application.

## CORS

- Allow only an explicit list of trusted origins. Never reflect the request origin or use a wildcard with credentials.
- Allow only the methods and headers the application needs.
- Enable credentials only for origins that need cookies.

## Workflow

1. Choose the auth level and where the application runs, and identify the protected resources and actions in the change.
2. From Level 1 up, require a valid token on each endpoint, except health checks.
3. Add authorization checks to each protected action.
4. Confirm credentials are stored on the client only as described in Frontend storage, or in the operating system's secure store for device-side applications.
5. Check refresh and revocation, CSRF, rate limiting, service calls, MFA, keys, audit logging, and CORS for the scope of the application.

## Rules

- Follow `security` for input validation, data access, sensitive data, and secrets.
- Follow `code-conventions` for where auth code lives.
- Add no comments.

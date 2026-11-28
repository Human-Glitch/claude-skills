---
name: security
description: Apply input validation, authentication and authorization, and secret scanning when writing or reviewing code. Use when handling external input, protecting endpoints or data, managing sessions, or checking that secrets are not committed.
---

# Security

## Overview

Treat all external input as untrusted, check identity and permission on every protected action, and keep secrets out of the repository. This skill states strategy and does not prescribe tools.

## Input validation

- Validate every external input at the boundary where it enters, before it reaches business logic. Inputs include request bodies, parameters, headers, files, and responses from external services.
- Define the allowed shape, type, length, and range, and reject anything else. Prefer allow lists over deny lists.
- Never build queries, commands, or paths by concatenating input. Use parameterized queries and the stack's safe APIs.
- Encode output for the context it is rendered in.
- Return a generic error for rejected input and follow `observability` for what is logged.

## Authentication and authorization

- Authenticate every request to a protected resource. Deny by default.
- Check authorization on the server for every action and every resource, including ownership. Never rely on the client.
- Use the stack's established authentication mechanism. Do not write custom cryptography or password handling.
- Store passwords only as salted hashes made with a slow, purpose-built algorithm.
- Give sessions and tokens a limited lifetime, and invalidate them on logout.
- Grant each role and service the least privilege it needs.

## Secret scanning

- Never read or write `.env` files. The engineer creates and maintains them.
- Never commit secrets, credentials, tokens, or keys. Secrets come from a secrets manager or an engineer-provided `.env` file.
- Scan for secrets before they are committed, through the pre-commit gate in `quality-gates`, and in the pipeline through `cicd`.
- If a secret is found in code or history, stop and tell the user that it must be rotated. Removing it from the code is not enough.
- Do not print secret values in output, logs, or errors.

## Workflow

1. Identify the external inputs and protected resources in the change.
2. Add validation at each boundary.
3. Add authentication and authorization checks to each protected action.
4. Confirm no secrets are present in the change.
5. Check that errors expose no sensitive detail.

## Rules

- Never trust the client.
- Never expose sensitive information in a response, log, or error.
- Follow `code-conventions` for where security code lives.
- Add no comments.

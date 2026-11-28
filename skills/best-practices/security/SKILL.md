---
name: security
description: Apply input validation, safe data access, and secret scanning when writing or reviewing code. Use when handling external input, querying data, or checking that secrets are not committed.
---

# Security

## Overview

Treat all external input as untrusted, keep data access behind a service boundary, and keep secrets out of the repository. This skill states strategy and does not prescribe tools. Authentication, authorization, and credential storage are covered by `auth`.

Input validation, parameterized queries, no direct database access, and secret handling apply at every level. The sensitive data rules scale with the classification of the data, which `auth` maps to a minimum auth level.

## Input validation

- Validate every external input at the boundary where it enters, before it reaches business logic. Inputs include request bodies, parameters, headers, files, and responses from external services.
- Validate with the stack's validation framework, not hand-written checks. Declare the rules on the input models or schemas, such as required, type, length, range, and format, and let the framework validate automatically before the request reaches business logic, as model validation attributes do in C#.
- Reject any input that fails validation before it is processed. Prefer allow lists over deny lists.
- Keep validation rules with the models, following `code-conventions`. Do not repeat them in controllers or services.
- Database queries must only use parameterized functions or the stack's query builder, with input passed as parameters. Never build a query by concatenating or interpolating input, so injected input can never alter the query.
- Never build commands or paths by concatenating input. Use the stack's safe APIs.
- Encode output for the context it is rendered in.
- Return a generic error for rejected input and follow `observability` for what is logged.

## Data access

- The frontend never accesses the database directly, and database credentials never reach it.
- The frontend reaches data only through edge compute behind a service boundary or through a dedicated backend. Both validate input and enforce authentication and authorization as defined in `auth`.

## Sensitive data

- Classify data as non-sensitive, personally identifiable information (PII), or protected health information (PHI) and other regulated data. Treat the application at the highest classification it holds.
- Collect and keep only the sensitive data the requirement needs, and delete it when it is no longer needed.
- Encrypt sensitive data in transit and at rest.
- Never put PII or PHI in URLs, logs, error messages, or analytics. Scrub it from payloads as `observability` requires.
- Use synthetic data for development and tests. Never copy real PII or PHI into them.

## Secret scanning

- Never read or write `.env` files. The engineer creates and maintains them.
- Never commit secrets, credentials, tokens, or keys. Secrets come from a secrets manager or an engineer-provided `.env` file.
- Scan for secrets before they are committed, through the pre-commit gate in `quality-gates`, and in the pipeline through `cicd`.
- If a secret is found in code or history, stop and tell the user that it must be rotated. Removing it from the code is not enough.
- Do not print secret values in output, logs, or errors.

## Workflow

1. Identify the external inputs and data access in the change.
2. Add validation at each boundary.
3. Confirm queries are parameterized, the frontend has no direct database access, and sensitive data is handled as required.
4. Confirm no secrets are present in the change.
5. Check that errors expose no sensitive detail.

## Rules

- Never trust the client.
- Never expose sensitive information in a response, log, or error.
- Follow `auth` for who may access sensitive data.
- Follow `code-conventions` for where security code lives.
- Add no comments.

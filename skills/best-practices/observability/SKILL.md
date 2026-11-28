---
name: observability
description: Design logging, metrics, tracing, and health checks with OpenTelemetry, including scrubbed payloads, failure logging, and safe public error responses. Use when adding or reviewing logging, instrumentation, external calls, error handling, or health endpoints.
---

# Observability

## Overview

Make every request traceable and every failure diagnosable, while never exposing sensitive information. Use OpenTelemetry for traces, metrics, and log correlation.

## Logging

- Log in a structured format, with one entry per event and consistent field names.
- Log every failed request and response, including the status, the error, and the scrubbed payload.
- Log payloads only on failure, never on success.
- Scrub payloads before they are logged. Never log secrets, credentials, tokens, or personal data.
- Include the trace and span identifiers in every entry so logs correlate with traces.
- Use levels consistently: errors for failures, warnings for recoverable problems, info for significant events.
- Log sparingly. Each entry must be informative enough to act on, and an entry that adds noise without value is not logged.
- Log failures and significant events only. Do not log routine success paths or repeat the same information across layers.

## External requests

Every failed call to an external service must log:

- The HTTP status code.
- The response message.
- The reason for the failure.
- Where the failure occurred, meaning the service, operation, and layer.

## Tracing

- Every request must be traceable end to end. Create or continue a trace at each entry point.
- Propagate the trace context on every outbound call.
- Record failures on the span.

## Status classification

- Classify every HTTP response by status: 200s and 300s are green, 400s are yellow, and 500s are red.
- Use the classification in metrics, dashboards, and log levels: green is healthy, yellow is a warning, and red is an error.
- Alert on red. Alert on yellow only when it is sustained or sudden.

## Correlation

- Give every request a correlation identifier. Accept a valid one from the caller, otherwise generate it, and derive it from the trace identifier where the stack allows.
- Include it in every log entry and propagate it on every outbound call.
- Return it in error responses, including public ones, so a reported failure can be found in the logs.

## Metrics

- Measure request rate, errors, and latency for every entry point and external call.
- Expose metrics through OpenTelemetry. Keep metric labels low in cardinality.

## Sampling and retention

- Always keep traces for failed requests. Sample successful requests at a low rate.
- Set a retention period for logs, traces, and metrics, and keep failures longer than routine data.
- Do not tune either value until there is a measured cost or noise problem.

## Alerting

- Alert only on conditions that need a human to act: sustained error rate, sustained latency, a failing readiness check, or an external dependency failing repeatedly.
- Alert on symptoms users feel, not on every internal error.
- Each alert must say what is failing and link to the related traces and logs.
- Remove or retune any alert that fires without requiring action.

## Health checks

- Provide a liveness check that reports the process is running.
- Provide a readiness check that reports required dependencies are reachable.
- Expose health checks only to the proxy or orchestrator, not to the public.

## Public APIs

- Never expose sensitive information, internal paths, stack traces, or dependency details in a public-facing response.
- Return a generic error message with a correlation identifier. Keep the detail in the logs.

## Workflow

1. Identify the entry points and external calls in the change.
2. Add the correlation identifier, tracing, structured failure logging, and metrics to each.
3. Scrub payloads and confirm no sensitive data is logged.
4. Check that public error responses expose nothing internal.
5. Add or update the health checks if dependencies changed.

## Rules

- Never log sensitive information.
- Never return internal detail from a public-facing API.
- Prefer the stack's OpenTelemetry integration over hand-written instrumentation.
- Follow `code-conventions` for where observability code lives.
- Add no comments.

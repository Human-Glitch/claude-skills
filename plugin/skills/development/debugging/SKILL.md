---
name: debugging
description: Diagnose and fix bugs by choosing a path from the source and completeness of the information, then reproducing, isolating the root cause, and fixing with test-driven-development. Use when something is broken, a test fails unexpectedly, or an error or incorrect behavior needs investigating.
---

# Debugging

## Overview

Find and fix the root cause of a bug. Choose a path from where the report came from and how complete it is, reproduce, isolate, then fix with `test-driven-development`. Never patch a symptom.

Assume the information is incomplete or inaccurate and will never be complete. Validate claims with evidence found during discovery, and proceed with what is available.

## Choosing the path

If user impact in production is ongoing, report the damage to the user first per Production impact, then continue below.

Answer in order and take the first match.

1. Is the cause evident from the error and the code it points to?
   - Yes: Path A.
2. Where did the information come from, and how complete is it?

| Source | Complete (steps, error, evidence) | Partial | Minimal |
|---|---|---|---|
| Failing test or CI run | Path B | Path B | Path B |
| Monitoring, alert, or logs | Path C | Path C | Path D |
| Self-reported by a person | Path C | Path D | Path D |

Complete means the steps to trigger it, the exact error or behavior, and evidence such as logs, traces, or a correlation identifier. Partial means some of these are missing. Minimal means only a symptom.

## Paths

### A. Evident cause

1. Fix it directly if it is a small change. Otherwise fix it with `test-driven-development`.

### B. Failing test or CI run

1. Read the failure output in full and rerun it locally.
2. If it fails intermittently, apply Intermittent failures.
3. Isolate, then fix with `test-driven-development`.

### C. Reproducible with evidence

1. Validate the evidence, then reproduce and confirm observed versus expected behavior.
2. Start from `observability`: logs, traces, and the correlation identifier of a failing request.
3. Isolate, then fix with `test-driven-development`.

### D. Incomplete information

1. Search logs and traces by time, account or tenant, and endpoint before concluding nothing was recorded.
2. Validate each claim in the report against evidence found in the code, logs, traces, and data. Ask the reporter for what is missing only if discovery cannot supply it, and do not wait for a complete answer.
3. Try to reproduce from the report. If it cannot be reproduced, apply Environment differences or Add logging.
4. Isolate, then fix with `test-driven-development`.

## Techniques

### Isolate

- Narrow the cause by bisecting the code path, the inputs, or the commit history.
- If the behavior worked before and broke after a change, use `git bisect` between the last known good and first bad commits to find the change that introduced it.
- Reduce the failure to the smallest case that still fails.
- Form one hypothesis at a time and test it with evidence.

### Production impact

- Tell the user what is affected, who is affected, since when, and the options, such as mitigating, rolling back, or waiting for the fix.
- Take no mitigation or rollback action. The user decides.
- Keep investigating read-only in the meantime.

### Intermittent failures

- Reproduce by repeating runs, fixing random seeds, and controlling time and ordering.
- Suspect shared state, race conditions, timeouts, and unmanaged resources in the code under test.
- For a flaky test, also check whether it is worth keeping under `test-strategy`, whether it mocks boundaries and handles timing correctly, and whether it is idempotent. Treat a non-idempotent test or code path as a potential root cause.

### Environment differences

- Compare configuration, data, dependency versions, and infrastructure between where it works and where it fails.

### Add logging

- When the cause is unclear on any path, add logging and tracing following `observability` instead of guessing at a fix, then use the new evidence to isolate the cause.

### Fix and confirm

- Check related behavior is unaffected and the same defect does not exist elsewhere.
- Report the root cause, the fix, and any follow-up the bug exposed.

## Rules

- Adding logging is always a valid option over guessing at a fix.
- Fix the root cause, not the symptom. Do not add workarounds that hide the failure.
- Stop and ask the user after several failed hypotheses instead of looping.
- Remove temporary debug code before finishing. Keep logging added to close an observability gap.

---
name: testing-strategy
description: Testing strategy and policy for creating or updating tests. Use when asked to write, modify, or review tests, mocks, fixtures, or testing approach so tests remain declarative, deterministic, and boundary-doubled only. Allowed kinds are unit, integration, and behavioral tests; smoke tests, UI tests, app guard tests, and E2E tests are banned. Test names always use given when then. Always use a testing framework appropriate for the codebase(s).
---

# Testing Strategy

## Overview

Apply the Boundary-Only Mocking testing policy and enforce declarative, deterministic tests. Keep tests focused on observable outcomes and mock only true external boundaries.

There are three kinds of test that we care about:
- Unit tests: tests that only test business logic for product, not app frameworks or guards
- Integration tests: tests that test the functionality of a problem domain, max 1-3 scenarios if warranted -- positive, negative, and positive variations
- Behavioral tests: Tests that simulate the user journey and possible interactions they have with the app. These are the only kind of UI tests allowed.

Other kinds of tests are banned:
- Smoke tests
- UI tests
- App guard tests
- E2E tests

Always use a testing framework appropriate for the codebase(s). For behavioral testing, use the appropriate framework tool. If it is not available, add it rather than inventing a new one.

Test names should always use given when then convention.

## Workflow

1. Load `references/TESTING_GUIDE.md` if you need detailed rules or edge cases.
2. Classify the work as unit, integration, or behavioral. Do not write smoke tests, UI tests, app guard tests, or E2E tests.
3. Use a testing framework appropriate for the codebase(s). For behavioral tests, use the appropriate framework tool; if it is not available, add it rather than inventing a new one.
4. Begin with a concise checklist (3-7 bullets) of what you will do before implementing or updating tests.
5. Review existing tests first; extend the closest spec before adding new ones.
6. Mock only external boundaries; keep internal logic real and assert observable outcomes.
7. Name every test with given when then convention.
8. Keep tests deterministic (timers, randomness, fixtures) and restore any globals after each test.
9. After each code or test edit, validate in 1-2 lines and proceed or self-correct.

## Guardrails

- Do not write smoke tests, UI tests, app guard tests, or E2E tests.
- Do not stub internal methods or add control flow to tests.
- Avoid compatibility shims unless explicitly approved and time-boxed.
- Test names should always use given when then convention.
- Always use a testing framework appropriate for the codebase(s). For behavioral testing, use the appropriate framework tool. If it is not available, add it rather than inventing a new one.
- Use fixtures and mocks that match boundary contracts; avoid real PII/creds.

## References

- `references/TESTING_GUIDE.md`: Full policy and detailed rules.

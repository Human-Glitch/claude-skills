---
name: test-strategy
description: Test strategy and policy for creating or updating tests. Use when asked to write, modify, or review tests, mocks, fixtures, or testing approach so tests remain declarative, deterministic, and real-code only, with mocks only at external boundaries. Allowed kinds are unit, integration, and behavioral tests; integration tests carry extra restrictions because they are heavy. UI tests are behavioral tests that cover key user behaviors and business logic only, never visual validation, run with the codebase's UI testing tool. App guard tests are banned. E2E tests, smoke tests, and CI/CD work are out of scope and deferred to another skill. Test names always use given when then. Always use a testing framework appropriate for the codebase(s).
---

# Test Strategy

## Overview

Apply the Boundary-Only Mocking testing policy and enforce declarative, deterministic tests. Keep tests focused on observable outcomes and mock only true external boundaries.

There are three kinds of test that we care about:
- Unit tests: tests that only test business logic for product, not app frameworks or guards
- Integration tests: tests that test the functionality of a problem domain
- Behavioral tests (UI tests): component-level interaction tests that simulate key user behaviors that must always work, run with the codebase's UI testing tool. They may cover business logic, but never visual validation. These are the only kind of UI tests allowed.

Other kinds of tests are banned:
- App guard tests

## Out of Scope

E2E tests, smoke tests, and CI/CD work are out of scope for this skill. Defer them to another skill.

## Unit and Integration Tests

Most rules apply to both:
- Use a testing framework appropriate for the codebase(s) and the codebase's own language. For UI tests, use the codebase's UI testing tool; if there is none, add the standard one for the stack rather than inventing a new one.
- Name every test with given when then convention.
- Test with real code only. Never write doubles, fakes, stubs, or alternate implementations. When an external boundary is involved, use the testing framework's mocking tools. Assert observable outcomes.
- Keep tests deterministic: seed randomness, advance timers programmatically with the framework's fake timers, never sleep or wait on real time, and restore globals after each test.
- Never use external databases. Ephemeral mock databases are allowed when used with the testing framework.
- Never write scripts to run, generate, or support tests. Use the framework's runner, fixtures, setup files, and mocking facilities.
- Do not add control flow to tests.
- Extend the closest existing spec before adding new ones.

## Integration Test Restrictions

Integration tests are heavy and can slow down development, so they are allowed but limited:
- At most three scenarios per problem domain: one positive, one negative, and one alternate positive.
- Cover any additional cases with unit tests.
- Add an integration test only when a unit test cannot cover the behavior.
- Use real code throughout; mock external boundaries only, with the framework's mocking tools.
- Keep setup light and fast. Apply schema once per suite, not per test.

## Workflow

1. Load `references/TESTING_GUIDE.md` if you need detailed rules or edge cases.
2. Classify the work as unit, integration, or behavioral. Do not write app guard tests. If the work is E2E testing, smoke testing, or CI/CD, defer to another skill.
3. For integration tests, check the restrictions above before writing anything.
4. Review existing tests first; extend the closest spec before adding new ones.

## Guardrails

- Do not write app guard tests.
- Do not cover E2E tests, smoke tests, or CI/CD work; defer to another skill.
- Place tests in the existing tests folder, never inline with source code.
- After adding a package, such as a missing test framework, upgrade it to the latest version with the stack's built-in tools.
- Write UI tests only as component-level interaction tests, and only for key user behaviors that must always work. They may cover business logic.
- Never use UI tests for visual validation: no screenshots, visual regression, layout, or styling checks.
- Never write scripts to run, generate, or support tests.
- Never use external databases for tests.
- Never sleep or wait on real time; always advance timers programmatically.
- Never write doubles, fakes, or stubs, and do not add control flow to tests.
- Avoid compatibility shims unless explicitly approved and time-boxed.
- Use fixtures and mocks that match boundary contracts; avoid real PII/creds.

## References

- `references/TESTING_GUIDE.md`: Full policy and detailed rules.

Developer: # TESTING_GUIDE.md — Test Strategy

> **Purpose:** Tests serve as **specifications** rather than code. They must be declarative, readable, and deterministic. This file documents the overall policy; concrete utilities reside in test setup files. Maintain realism by mocking **only external boundaries**.

---

## Definitions

- **Boundary:** Any system outside the unit under test that crosses process, host, or time domains (e.g., network calls, clocks/timers, randomness/IDs, filesystem/OS, database/queue/bus, browser APIs).
- **Mock:** A substitute for an external boundary, created only with the testing framework's mocking tools. Hand-written doubles, fakes, and stubs are never allowed.

---

## House Rules

- **Boundary-only mocking:** Test with real code. Mock only external boundaries, using the framework's mocking tools. Never write test doubles, fakes, or stubs, and never stub internal methods to pass tests.
- **Prioritize determinism:** Control time with the framework's fake timers and always advance them programmatically; never sleep or wait on real time. **Restore** real timers after each test. Seed random values and isolate environments.
- **Assert outcomes, not internals:** Confirm observable behaviors from a user/client perspective (UI, HTTP responses, CLI output), not private method calls.
- **Small, focused tests:** Test names should always use given when then convention. Use minimal setup, one behavior per test, and clear failure messages.
- **Use the codebase's testing framework:** Always use a testing framework appropriate for the codebase(s). For UI tests, use the codebase's UI testing tool. If there is none, add the standard one for the stack rather than inventing a new one.
- **Test location:** Place tests in the existing tests folder, never inline with source code.
- **Added packages:** After adding a package, such as a missing test framework, upgrade it to the latest version with the stack's built-in tools.
- **No scripts:** Never write scripts to run, generate, or support tests. Use the codebase's own language and the testing framework's built-in tools: its runner, fixtures, setup files, and mocking facilities.
- **Tests are NOT code:** Avoid adding control flow or abstractions needing their own tests. Prefer explicit steps and declarative fixtures.
- **Prefer updating existing tests:** Always review and extend current tests before adding new ones. New tests are only created to address a proven gap in coverage.
- **No backward compatibility by default:** Do **not** introduce compatibility shims, dual assertions, or legacy fixtures unless **explicitly requested** and time-limited (see Compatibility Policy).

## Change Strategy — Update Existing Tests First

1. **Review existing test surface:** List relevant suites/specs for each feature, module, or endpoint. Find the closest existing spec for extension.
2. **Extend, don’t duplicate:** Add assertions and cases to the nearest spec. Consolidate overlaps, and remove or deprecate superseded tests.
3. **Evolve fixtures/contracts:** Update or variant existing fixtures and schemas/contracts alongside behavior changes.
4. **Demonstrate coverage gaps for new tests:** Write new tests only when testing new behavior (new boundary, new public interface, or orthogonal concern) or if clean extension to an existing spec isn't feasible.
5. **Avoid unnecessary churn:** Only rename or split suites when it improves clarity or coverage. Preserve test history and intent.

---

## Compatibility Policy (Opt-In Only)

- **Default:** Legacy behavior is **not** preserved in tests or utilities.
- **Allowed only with approval:** Backward compatibility may be implemented with explicit stakeholder (product/consumer owner) consent and must be **time-boxed**.
- **Modeling minimal compatibility:**
  - Use **distinct, clear fixtures** (e.g., `v1_legacy`, `v2_current`), not conditional test logic.
  - Separate legacy/current behaviors into unique specs. Do not use dual assertions in a single test. Mark legacy tests with a **sunset date**.
  - Do not introduce production compatibility shims just for tests. If a shim is needed for real users, test coverage is temporary and should be removed when criteria are met.

## Tests Are Not Code (Policy)

- **Avoid logic in tests:** Do not use branches, loops, or algorithms. Table-driven tests are permitted if purely data-based and non-branching.
- **Keep helpers simple:** Helpers should only compose data or call public APIs. Any helper managing retries, caching, or error handling must be simplified or moved to production code.
- **No custom waiting/polling:** Use the test runner’s async or timer primitives; do not write custom retry logic.
- **Favor obviousness over cleverness:** Each assertion should clearly express a requirement; favor targeted assertions above broad snapshots.

## Levels & Scope

There are three kinds of test that we care about:
- Unit tests: tests that only test business logic for product, not app frameworks or guards
- Integration tests: tests that test the functionality of a problem domain
- Behavioral tests (UI tests): component-level interaction tests that simulate key user behaviors that must always work, run with the codebase's UI testing tool. They may cover business logic, but never visual validation. These are the only kind of UI tests allowed.

Other kinds of tests are banned:
- App guard tests

E2E tests, smoke tests, and CI/CD work are out of scope for this guide. Defer them to another skill.

### Unit and Integration Tests

Every rule in this guide applies to both unit and integration tests unless a rule says otherwise.

### Integration Test Restrictions

Integration tests are heavy and can slow down development, so they carry extra restrictions:
- Allowed but limited to three scenarios per problem domain: one positive, one negative, and one alternate positive.
- Cover any additional cases with unit tests.
- Add an integration test only when a unit test cannot cover the behavior.
- Use real code throughout; mock **only** external boundaries, with the framework's mocking tools.
- Keep setup light and fast; apply schema once per suite, not per test.

## Boundary Policy (Generic & Nuanced)

- **Inbound interfaces (what you expose):** Interact only through public surfaces (HTTP endpoint, CLI, UI). Never bypass routing, middleware, or state layers.
- **Outbound networks (3rd-party APIs):** Mock at the HTTP/transport boundary. Unmocked/unknown calls **fail** by default. Set clear call expectations (method/path, body, call count/order if needed, response, status).
- **Databases and other stateful dependencies (DB/queue/cache):** Never use external instances, including real servers and containers. Use ephemeral mock databases through the testing framework. Model only the database behavior under test; never hand-write a fake. Clear state between tests.
- **Filesystem/OS:** Only mock access to files/OS unless they’re directly under test. Avoid reliance on developer machine specifics.
- **Time & timers:** Always use the framework's fake timers and advance them programmatically. Never sleep, wait on real time, or poll. Always restore real timers.
- **Randomness/IDs:** Inject seeds or fixed values. Never depend on ambient randomness.

## Test Data Fixtures (Boundary Responses)

- **Canonical and variants:** Keep one base fixture per operation; add variants (empty, partial, edge dates, errors, rate-limited). Use predictable names: `<resource>.<operation>.<variant>.json`.
- **Logic-free factories:** Builders may deep-clone and override defaults. No branches or loops; deterministic (seeded if needed).
- **Protocol fidelity:** Include status codes and relevant headers (`ETag`, pagination, `Retry-After`, content type, cache hints) when needed.
- **Enforce schema:** Validate fixtures against API/contract schemas; fail on drift.
- **Prevent fixture mutation:** Do not mutate shared fixtures. Always clone fixtures before changes. Prefer JSON for easy review and generate large instances via builders.
- **No real PII/creds:** Fixtures must use synthetic data.
- **Atomic versioning:** Update fixtures at the same time as contract changes.

## Interaction & Selection (Behavioral)

- Applies only to behavioral (UI) tests, which are component-level interaction tests covering only key user behaviors that must always work. They may cover business logic, but never visual validation such as screenshots, visual regression, layout, or styling. Interact via user-driven events and accessible selectors (roles/labels). Stable test IDs are for non-semantic states. Assert **end states** only; ignore transitions/animations.

## Mock Usage & Hygiene

- Define mocks in local test or suite setup. Do not share mocks globally across suites.
- **Return appropriate fixtures** from mocks and select variants as needed within tests.
- Any unexpected call causes a **test failure**.
- **Always teardown/restore** all mocks, timers, environment variables, and globals after each test.
- Defaults should be minimal; prefer explicit per-test configuration. Avoid hidden logic in global setup.
- **Revise existing mocks/fixtures** rather than introducing new ones unless modeling a new, unique boundary.

## Data & Environment Management

- **Strict isolation:** Each test must run against a clean DB/queue (transaction rollback, truncation, or a fresh in-memory instance). No shared state.
- **Efficient migrations:** Schema should be applied per test session or suite.
- **Parallel-friendly:** Give each worker its own mock database; never use global locks.

## Suite Requirements

- **No external network:** All outbound calls are intercepted by framework mocks.
- Use deterministic randomness and timer rules; results must be identical across environments.
- Test suites using fake timers must **restore real timers** after completion.
- Enforce timeouts per test and per suite.
- **Coverage:** Prioritize quality over quantity. Avoid overlapping/redundant tests.

## Contract Testing (Optional)

- For separately deployed clients/providers, maintain machine-verifiable contracts. Validate consumers against framework mocks of the provider locally.

## Implementation Notes (Non-Binding)

- Any mocking framework is permitted if it supports boundary mocking, strict unhandled-I/O fail-fast, clock control, per-test isolation, and schema validation hooks.
- This policy file must remain **code-free**. Place all setup, adapters, and fixtures in the framework's own setup files and dedicated test utilities.
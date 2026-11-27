Developer: # TESTING_GUIDE.md — Testing Strategy

> **Purpose:** Tests serve as **specifications** rather than code. They must be declarative, readable, and deterministic. This file documents the overall policy; concrete utilities reside in test setup files. Maintain realism by mocking **only external boundaries**.

---

## Definitions

- **Boundary:** Any system outside the unit under test that crosses process, host, or time domains (e.g., network calls, clocks/timers, randomness/IDs, filesystem/OS, database/queue/bus, browser APIs).
- **Test double:** A general, framework-agnostic substitute (mock, stub, fake, spy). Employ any provided by your stack; follow the *how* outlined in this policy, not the *which*.

---

**Begin with a concise checklist (3-7 bullets) of what you will do before implementing or updating tests; keep items conceptual, not implementation-level.**

---

## House Rules

- **Boundary-only mocking:** Double only at the boundary; for integration tests, domain and service logic should remain real. Internal methods should **never** be stubbed to pass tests.
- **Prioritize determinism:** Use real timers if possible; freeze and **restore** only to control time. Seed random values and isolate environments.
- **Assert outcomes, not internals:** Confirm observable behaviors from a user/client perspective (UI, HTTP responses, CLI output), not private method calls.
- **Small, focused tests:** Test names should always use given when then convention. Use minimal setup, one behavior per test, and clear failure messages.
- **Use the codebase's testing framework:** Always use a testing framework appropriate for the codebase(s). For behavioral testing, use the appropriate framework tool. If it is not available, add it rather than inventing a new one.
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

**After each code or test edit, validate the result in 1-2 lines and either proceed or self-correct if validation fails or coverage requirements aren't satisfied.**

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
- Integration tests: tests that test the functionality of a problem domain, max 1-3 scenarios if warranted -- positive, negative, and positive variations
- Behavioral tests: Tests that simulate the user journey and possible interactions they have with the app. These are the only kind of UI tests allowed.

Other kinds of tests are banned:
- Smoke tests
- UI tests
- App guard tests
- E2E tests

For integration tests, double **only** external boundaries; internal domain/services should be authentic.

## Boundary Policy (Generic & Nuanced)

- **Inbound interfaces (what you expose):** Interact only through public surfaces (HTTP endpoint, CLI, UI). Never bypass routing, middleware, or state layers.
- **Outbound networks (3rd-party APIs):** Mock at the HTTP/transport boundary. Unmocked/unknown calls **fail** by default. Set clear call expectations (method/path, body, call count/order if needed, response, status).
- **First-party stateful dependencies (DB/queue/cache):** For integration, favor **real, ephemeral** instances (containerized or in-memory with faithful behavior). Fakes must fully model transactions, constraints, timeouts, errors. Clear state between tests.
- **Filesystem/OS:** Only double access to files/OS unless they’re directly under test. Avoid reliance on developer machine specifics.
- **Time & timers:** Freeze only for time-sensitive assertions; otherwise use real timers to prevent deadlocks. Always restore real time.
- **Randomness/IDs:** Inject seeds or fixed values. Never depend on ambient randomness.

## Test Data Fixtures (Boundary Responses)

- **Canonical and variants:** Keep one base fixture per operation; add variants (empty, partial, edge dates, errors, rate-limited). Use predictable names: `<resource>.<operation>.<variant>.json`.
- **Logic-free factories:** Builders may deep-clone and override defaults. No branches or loops; deterministic (seeded if needed).
- **Protocol fidelity:** Include status codes and relevant headers (`ETag`, pagination, `Retry-After`, content type, cache hints) when needed.
- **Enforce schema:** Validate fixtures against API/contract schemas in CI; fail on drift.
- **Prevent fixture mutation:** Do not mutate shared fixtures. Always clone fixtures before changes. Prefer JSON for easy review and generate large instances via builders.
- **No real PII/creds:** Fixtures must use synthetic data.
- **Atomic versioning:** Update fixtures at the same time as contract changes.

## Interaction & Selection (Behavioral)

- Applies only to behavioral tests. Interact via user-driven events and accessible selectors (roles/labels). Stable test IDs are for non-semantic states. Assert **end states** only; ignore transitions/animations.

## Mock Usage & Hygiene

- Define test doubles in local test or suite setup. Do not share mocks globally across suites.
- **Return appropriate fixtures** from mocks and select variants as needed within tests.
- Any unexpected call causes a **test failure**.
- **Always teardown/restore** all doubles, timers, environment variables, and globals after each test.
- Defaults should be minimal; prefer explicit per-test configuration. Avoid hidden logic in global setup.
- **Revise existing mocks/fixtures** rather than introducing new ones unless modeling a new, unique boundary.

## Data & Environment Management

- **Strict isolation:** Each test must run against a clean DB/queue (transaction rollback, truncation, or fresh container). No shared state.
- **Efficient migrations:** Schema should be applied per test session or suite. Cache container images whenever possible.
- **Parallel-friendly:** Shard databases/ports; never use global locks.

## CI Requirements

- **No external network:** All outbound calls are intercepted by doubles.
- Use deterministic randomness and timer rules; results must be identical on macOS and CI.
- Test suites manipulating time must **revert to real time** after completion.
- Enforce budget limits (timeouts per test/suite); track and report flaky tests.
- **Coverage:** Prioritize quality over quantity. Avoid overlapping/redundant tests.

## Contract Testing (Optional)

- For separately deployed clients/providers, maintain machine-verifiable contracts. Validate consumers with provider doubles locally; verify contracts in provider CI for breaking change prevention.

## Implementation Notes (Non-Binding)

- Any mocking framework is permitted if it supports boundary doubling, strict unhandled-I/O fail-fast, clock control, per-test isolation, and schema validation hooks.
- This policy file must remain **code-free**. Place all setup scripts, adapters, and fixtures in dedicated test utilities.
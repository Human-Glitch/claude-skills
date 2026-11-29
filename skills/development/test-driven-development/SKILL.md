---
name: test-driven-development
description: Build or change behavior with strict test-driven development (red-green-refactor) following test-strategy. Use for features, non-trivial bug fixes, and behavior changes, with or without a plan file. Small changes do not require it.
---

# TDD

## Overview

Drive every change with red-green-refactor cycles over small, independently testable slices. The test policy, test kinds, mocks, and fixtures come from `test-strategy`.

## Workflow

1. Understand the behavior.
   - Identify the behavior to add, fix, or preserve.
   - For a bug, reproduce it with a failing test before touching the code.

2. Plan slices.
   - Break the work into small, independently testable slices.
   - Classify each slice's test kind per `test-strategy`.
   - Mock only external boundaries, using the framework's mocking tools.

3. Execute cycles (repeat per slice).
   - Red: write a failing test that captures the slice behavior, and confirm it fails for the right reason.
   - Green: write the minimal code to pass.
   - Refactor: clean up with the tests still passing.
   - Run check, test, and lint commands after each cycle.

## Rules

- Small changes do not require test-driven-development.
- For everything else, never write production code without a failing test first.
- Keep each cycle small. One behavior per test.
- Follow `test-strategy` for test kinds, mocks, fixtures, and placement.
- Do not note which commands were used.

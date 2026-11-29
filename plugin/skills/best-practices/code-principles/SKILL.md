---
name: code-principles
description: "Design principles for choosing and reviewing the structure of code: KISS, YAGNI, separation of concerns, and inversion of control. Use when designing or structuring a feature, choosing between approaches, or reviewing a design for unnecessary complexity."
---

# Code Principles

## Overview

Choose the simplest structure that solves the problem now, using four principles. When a principle conflicts with another, KISS and YAGNI win unless the more complex structure is needed today.

## Principles

- KISS: prefer the simplest solution that works. Add structure only when it removes more complexity than it adds.
- YAGNI: build only what the current requirement needs. Do not add options, layers, or abstractions for hypothetical future needs.
- Separation of concerns: give each module one concern, such as data models, business logic, or external access. Keep the concerns from leaking into each other.
- Inversion of control: have business logic receive its dependencies instead of creating them. It usually coincides with dependency injection, which allows a design where every behavior is testable: external boundaries and behavior that genuinely varies are supplied from outside, while internal collaborators stay real.

## Workflow

1. State the problem and the requirement that exists today.
2. Propose the simplest design that meets it.
3. Check the design against each principle and name any violation.
4. Remove any structure that no current requirement needs.
5. Record the chosen design and the reason in the plan's design brief, if there is one.

## Rules

- Do not introduce a pattern without a current problem it solves.
- Inject external boundaries and behavior that genuinely varies. Construct internal collaborators directly.
- Inject by passing dependencies through constructors or parameters. Use a container only if the stack already provides one.
- The design must make every behavior testable, but does not require a test for each.
- Add no abstractions beyond what injection needs.
- Prefer deleting or inlining an abstraction over keeping it for later.

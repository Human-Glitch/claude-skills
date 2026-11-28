---
name: convention-over-configuration
description: Prefer the stack's defaults and conventions over custom configuration, and configure only where the project must deviate. Covers choosing defaults, naming and placement by convention, keeping configuration minimal, reviewing security-relevant defaults explicitly, and recording each deviation with its reason. Use when starting a project, adding a tool or framework, introducing a setting or option, or choosing between configuring something and following the stack's default.
---

# Convention over Configuration

## Overview

Start from the defaults and conventions of the framework, tool, or language already in use. Add configuration only when a current requirement cannot be met by convention, so a newcomer can predict where things live and how they behave without reading settings. When this conflicts with another practice, the project's existing conventions win.

## Principles

- Defaults first: use what the stack provides out of the box before changing anything.
- Predictable names and places: let a thing's name and location say what it is, such as a file name that matches the route or module it serves.
- Configure the exception: a setting exists because a requirement differs from the convention today, not because it might someday.
- Few knobs: every option adds a decision, a test case, and something to document. Hide choices that have a good answer.
- One way: when the stack has a standard way to do something, use it instead of inventing a local variant.
- Least astonishment: a convention should behave the way someone familiar with the stack expects.
- Follow it until it hurts: keep the convention until it fails a real requirement, then configure that one thing on purpose.

## Workflow

1. Identify the stack's convention for the task: its default structure, naming, tool settings, and generated output.
2. Follow the project's existing conventions where they exist, then the stack's, then these principles.
3. Build with the defaults and run it. Configure only what a failing or unmet requirement demands.
4. Review the security-relevant defaults, such as authentication, authorization, CORS, network exposure, and file handling, and decide each one explicitly even when keeping the default.
5. For each deviation, change the smallest setting that meets the requirement.
6. Record each deviation and the requirement behind it where the project keeps its decisions, such as the plan's design brief or the README.

## Rules

- Do not add a setting, flag, environment variable, or config file for a value that has one sensible answer.
- Do not expose an option that no current requirement varies.
- Do not copy a full default configuration into the project. Keep only the lines that differ from the default, plus the security-relevant choices stated below.
- Name and place files by the stack's convention. Do not add a registry or mapping to connect things the convention already connects.
- Before adding a plugin, wrapper, or abstraction that works around a convention, check whether adapting to the convention is simpler.
- Never rely on an inherited default for authentication, authorization, CORS, network exposure, or file handling. State the choice in the project even when it matches the default.
- Keep custom conventions few and simple. A convention that needs complicated logic to apply is configuration in disguise, so make it explicit.
- Make each convention discoverable: when a default is hidden, note where it comes from and how to override it, so the next change has a starting point.
- Keep configuration out of code and secrets out of configuration files. Never read or write `.env` files.
- A deviation needs a reason tied to a requirement. Remove it when the requirement goes away.

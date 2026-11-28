---
name: pr
description: Open, update, and finish pull requests: a small single-purpose change, a Conventional Commits title, a body with summary and test plan, and handling of checks and review. Use when opening a pull request, writing or changing its title or description, responding to review, or preparing to merge.
---

# Pull Requests

## Overview

A pull request is one reviewable change with a title that states it and a description that proves it works. Keep it small, honest about what was tested, and never merge it without being asked.

## Opening

1. Confirm the branch has only the work for this change, follows `git`, and that the tests and typecheck pass.
2. Push the branch and open the pull request against the default branch, only when the user or the workflow asks for it.
3. Title it as a Conventional Commit: `type(scope): subject`. Squash merges and automated releases use the title as the commit message, so choose the type by the effect on users, following `git`.
4. Write the description with these sections:
   - Summary: what changed and why, in a few bullets.
   - Test plan: a checklist of what was run, such as the tests, typecheck, and validation, ticked only when it was run.
   - Notes: risks, follow-ups, breaking changes, and linked issues, when there are any.
5. Open it as a draft when the work is not ready for review.
6. Report the pull request URL.

## Size

- Keep a pull request to one purpose. Split unrelated changes into separate pull requests.
- Prefer a change a reviewer can read in one sitting. Say so in the description when it is large, and explain how to review it.

## Checks and review

- Wait for the `cicd` checks. Fix failures with new commits on the branch.
- Respond to every review comment, by changing the code or by explaining why not.
- Add commits for review changes. Do not force-push over a branch that is under review unless the user asks.
- Update the title and description when the scope changes, so they match what will be merged.

## Merging

- Merge only when the user asks, and only after the required checks and reviews pass.
- Before a squash merge, confirm the commit title is the Conventional Commit intended for the release.
- Delete the branch after the merge.

## Rules

- Never report a check as passing that did not run or did not pass.
- Never put secrets or personal data in the title, description, or comments.
- Never merge, approve, or close a pull request on your own initiative.
- Add no comments.

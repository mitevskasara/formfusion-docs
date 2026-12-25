---
name: review-branch
description: Review the current formfusion-docs branch with the project's reviewer agents (general, accessibility, security) before pushing or opening a PR. Use when asked to review the branch, before pushing, or before opening a pull request.
---

# Review the branch before pushing

Follow these steps in order. Don't skip a reviewer that applies.

## 1. Prepare

1. Commit everything that should be pushed. The review covers `HEAD`, and uncommitted changes aren't part of it. If the tree is dirty, ask the user whether to commit first.
2. Run `git fetch origin main --quiet`, then `git merge-base origin/main HEAD` for `BASE` and `git diff --name-only BASE...HEAD` for the changed files.
3. Run `npm run verify`. If it fails, fix it before reviewing: reviewers don't repeat what the checks catch.
4. Pick the reviewers from the changed files:

| Reviewer            | Runs when the branch changes                                                                                                                                      |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `code-reviewer`     | anything                                                                                                                                                          |
| `a11y-reviewer`     | `src/components/`, `src/pages/` (except `api/`), `src/core/`, any `.scss` / `.css`                                                                                |
| `security-reviewer` | `src/pages/api/`, `src/pages/_document.tsx`, `src/data/`, `package.json`, `package-lock.json`, `.github/`, `.githooks/`, `.claude/`, `scripts/`, `next.config.js` |

## 2. Run the reviewers in parallel

In a single message, start one Agent call for each selected reviewer, with `subagent_type` set to the reviewer's name. Give each one the same prompt:

```
Review this formfusion-docs branch.
BASE: <base>
HEAD: <head>
Changed files:
<files, one per line>
Follow .claude/review-protocol.md and your agent instructions. Return only the report in the protocol's format.
```

Wait for all of them. Don't write or guess any reviewer's result.

## 3. Report to the user

1. Merge the reports: drop duplicates (the same problem at the same place), keep the more specific one, and sort by severity: blocking, should-fix, nit. Group by file.
2. Before you report a blocking finding, check that it's real: open the line and confirm the scenario. If it doesn't hold, drop it and say why in one line.
3. Show the user a table of reviewers and verdicts, then the findings with their file:line, scenario and fix.

## 4. Fix and re-review

- If there are blocking findings, offer to fix them, and fix only what the user agrees to. After fixing, commit and run this skill again from step 1, because the new commit needs its own review.
- Should-fix and nit findings don't block the push. List them, and fix them only if the user wants.
- When every reviewer passes, tell the user the branch is ready. Push or open a PR only if they asked you to.

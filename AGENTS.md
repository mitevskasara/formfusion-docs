# AGENTS.md

Guidance for AI agents and contributors working on **formfusion-docs**, the documentation site for [FormFusion](https://github.com/mitevskasara/formfusion), a React form library built on native HTML constraint validation. The site is a Next.js app (pages router) with SCSS modules, deployed as statically generated pages plus one API route.

The site has three jobs: document the released library accurately, show what it can do with live examples, and be easy to read and find. It must stay accessible, readable in both themes and usable from 360px wide up.

## Project layout

```
src/
  pages/              Routes. docs/ (current docs), docs/v1/ (frozen 1.x snapshot), examples/,
                      playground, privacy, api/subscribe.ts, _app.tsx, _document.tsx
  components/         In-house UI: Typography, Button, Flex, Select, Table, Section, Header, ...
  core/               theme.ts (light and dark palettes), themeCss.ts (theme → CSS variables),
                      ThemeContext.tsx (theme state and toggle), styles/ (globals, prism, SCSS helpers)
  data/               JSON that generates the API pages (one file per component or hook),
                      showcaseExamples.ts (the Examples gallery), v1/ (frozen)
  constants/          Navigation, routes, metadata, type and rule tables
  utils/, hook/       Small helpers
scripts/              Zero-dependency checks: check-git.mjs (commits, branches, staged files),
                      check-colors.mjs (no raw colors)
.githooks/            commit-msg and pre-commit hooks, enabled by `npm install` (core.hooksPath)
.claude/              Claude Code settings and hooks (format + lint on edit, verify on stop),
                      reviewer agents (agents/), the review-branch skill and review-protocol.md
```

## Commands

```bash
npm install            # also enables the git hooks in .githooks/
npm run dev            # local dev server
npm run lint           # next lint (ESLint)
npm run typecheck      # tsc --noEmit
npm run format         # prettier --write .
npm run check-format   # prettier --check .
npm run check-colors   # no raw colors outside the theme
npm run check-branch   # branch name follows type/topic
npm run sitemap        # regenerate public/sitemap.xml
npm run check-sitemap  # sitemap matches the routes and examples
npm run build          # production build, prerenders every page
npm run verify         # everything CI runs, in order
```

Before you finish any change, run `npm run verify`. CI (`.github/workflows/ci.yml`) runs the same checks on every PR and every push to `main`, and on PRs also checks the branch name and every commit message. Lint must have no errors, and new code shouldn't add warnings.

Check visual changes in the browser, in both the light and the dark theme, and at a phone width (360px) as well as a desktop width.

## Enforcement

The rules in this file are enforced wherever a check can do it. A failing check is never bypassed (`--no-verify`, disabling a rule, an inline `eslint-disable`). Fix the cause, or raise the rule itself in the PR.

| Rule                                                            | Enforced by                                                       |
| --------------------------------------------------------------- | ----------------------------------------------------------------- |
| No raw colors in stylesheets or inline styles                   | `check-colors`                                                    |
| The sitemap lists every indexable page                          | `check-sitemap`                                                   |
| No `any`                                                        | ESLint `no-restricted-syntax` (warning; existing uses are legacy) |
| Prettier formatting                                             | `check-format`, `.claude/hooks/after-edit.mjs`                    |
| Conventional Commits with lowercase types                       | `commit-msg` hook, CI                                             |
| No `Co-authored-by:` or `Claude-Session:` trailers in commits   | `commit-msg` hook, CI                                             |
| `type/topic` branches, no commits on `main`                     | `pre-commit` hook, CI                                             |
| Secrets, build output and local files are never committed       | `pre-commit` hook                                                 |
| Agents' edits are formatted and linted immediately              | `.claude/hooks/after-edit.mjs`                                    |
| A turn can't end with failing lint, typecheck, format or colors | `.claude/hooks/verify-on-stop.mjs`                                |
| Branches are reviewed before they are pushed                    | `review-branch` skill                                             |

When you add a rule to this file that a check can enforce, add the check in the same PR.

## Styling: no raw colors

Never hardcode a raw color value (hex, `rgb()`/`rgba()`, or a CSS color keyword like `white` or `transparent`) directly in a stylesheet or inline style/style prop. Every color must come from a CSS variable.

- Define new colors as theme keys in `src/core/theme.ts` (added to both `light` and `dark`), not as one-off literals in a `.module.scss` file or a component prop. `src/core/themeCss.ts` turns each theme key into a `--kebab-case` CSS variable rendered in `_document.tsx` (e.g. `primaryHover` becomes `var(--primary-hover)`); `dark` applies under `html[data-theme='dark']`.
- Each variable must match a theme and have a purpose: give it a semantic name describing what it's for (e.g. `warningTint`, `onPrimary`), not what it looks like (e.g. not `amber30`). If a color is only meant to look the same regardless of the light/dark toggle (e.g. the always-dark code editor surfaces), say so with a comment where it's defined in `theme.ts`, and still add it as a variable in both theme objects rather than hardcoding it where it's used.
- Prefer reusing an existing variable over adding a near-duplicate one.
- A handful of static, non-themed variables also live in `src/core/styles/globals.css` (e.g. `--transition`, `--link`, font sizes, `--alpha-opaque`/`--alpha-clear` mask stops). Use `var(--alpha-clear)` where you would write `transparent`. New color variables belong in `theme.ts` unless they're structural/non-color tokens like that.

## Styling: design

- Keep the look calm and solid: flat surfaces, borders over shadows, no glass blur or neon glows. Color comes from the accent palette (`primary`, `accent1`–`accent4`), used for small elements like icons, bars and links, not large fills.
- Text contrast is at least 4.5:1 and UI components at least 3:1, in both themes.
- Layouts work from 360px wide up with no horizontal scrolling. Use the breakpoints in `src/core/styles/_media-queries.scss`.
- Buttons and form fields inherit the page font. Don't set font families on components; headings get the display font through `Typography`.

## Comments

1. **Clear, self-explanatory code first.** Names and structure explain the code. Before you write a comment, try a clearer name or a small extracted function.
2. **JSDoc where code can't say it all**, directly above the declaration: what a helper or component does when its name can't say it, or behaviour a caller would otherwise get wrong.
3. **A one-line comment, only when absolutely necessary,** to explain _why_ a confusing line is there (a browser workaround, a non-obvious calculation). The same applies to `/* */` in CSS and to `theme.ts`.

Not allowed: comments that restate the name or the code, multi-line `//` runs, commented-out code, TODOs (open an issue), and comments that narrate design or rationale (that belongs in this file or the commit message).

## TypeScript

Never type something as `any` (`: any`, `as any`, `<any>`, `any[]`), even to silence a one-off error. Find or write the real type instead:

- Indexing an object by a dynamic string key needs a typed lookup (e.g. `Record<string, Theme>`), not an `any` cast on the object.
- Component props need a real interface/type, not `any`. Reuse a library-provided type (e.g. `AppProps` from `next/app`, types exported by `formfusion`) when one exists.
- If a precise type is genuinely impractical, use `unknown` and narrow it, which still stays explicit rather than disabling checking entirely.

## Code conventions

- **Formatting (Prettier):** 4-space indent (2 in Markdown and YAML), single quotes, semicolons, no trailing commas. Don't fight the formatter.
- **Components:** function components with default exports, one per folder in `src/components/<Name>/` with an `index.tsx` and a `<name>.module.scss`. Reuse the in-house components (`Typography`, `Button`, `Flex`, `Select`, `Table`, `Section`) instead of one-off markup. Class names follow BEM inside the module.
- **Hooks:** anything that calls a React hook is named `use*` and calls hooks unconditionally, at the top level.
- **Server rendering:** pages are statically generated. Don't read `window`, `document` or `localStorage` at import time or during render; do it in effects or event handlers. Anything that must be right before paint (the theme) goes in the inline script in `_document.tsx`.
- **Raw HTML in data:** descriptions in `src/data/*.json` are rendered as HTML. Escape angle brackets in code (`&lt;Form&gt;`) and wrap code in `<code>`, or the browser parses it as a real element and hydration fails.
- **Security:** `dangerouslySetInnerHTML` only renders repository-owned content. Secrets come only from environment variables and never from `NEXT_PUBLIC_*`.

## SEO

- Every page renders the `Seo` component (pages using `MainLayout` get it from there): a unique title, a description of about 150 characters, and a `path` that builds the canonical URL and `og:url`. Don't write `<title>` or meta tags by hand.
- Each page has one `<main>` and one `<h1>`. The viewport tag is set once in `_app.tsx`.
- The v1 docs are `noindex` so they don't compete with the current docs. Pages that shouldn't be found get `noindex` too.
- `public/sitemap.xml` is generated from `src/constants/routes.ts` and the examples in `src/data/showcaseExamples.ts`. After adding a route or an example, run `npm run sitemap` and commit the result.
- Structured data goes through the `jsonLd` prop of `Seo` (or `serializeJsonLd`), never a hand-written string.

## Documentation

The site documents the formfusion version in `package.json`. The library's own `AGENTS.md` requires every user-visible change there to come with a docs PR here, on a branch with the same name.

- API pages are generated from `src/data/<component>.json`. Type and rule pages come from `src/constants/types.ts` and `src/constants/patterns.ts`. Keep them in line with the library's `index.d.ts`, `README.md` and `CHANGELOG.md`.
- Update only the current docs. `src/data/v1/` and `src/pages/docs/v1/` are a frozen snapshot of 1.x.
- Document only released behaviour. Merge a docs PR once the formfusion release that contains the change is on npm, and bump the `formfusion` dependency in the same PR.
- Code samples must compile against the current API and follow the library's own rules (labels on every field, native validation).

## Review

Every branch is reviewed by the reviewer agents in `.claude/agents/` before it is pushed. Run the `review-branch` skill (`/review-branch` in Claude Code). It runs `npm run verify`, picks the reviewers for the changed files, runs them in parallel and reports their findings.

| Reviewer            | Runs for                                                                           | Checks                                                                |
| ------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `code-reviewer`     | every change                                                                       | correctness, hydration, conventions, docs accuracy, SEO, commits      |
| `a11y-reviewer`     | components, pages, `src/core/`, styles                                             | semantics, headings, labels, keyboard and focus, contrast, responsive |
| `security-reviewer` | API routes, `_document.tsx`, `src/data/`, packages, workflows, scripts, `.claude/` | XSS, secrets, API input, supply chain, workflow injection, hooks      |

All three follow `.claude/review-protocol.md`: they are read-only, they verify every finding with a concrete scenario, and they end with `VERDICT: pass|fail`. A blocking finding stops the push. Fix it, commit, and review again.

## Commits and branches

Commits **must** follow [Conventional Commits](https://www.conventionalcommits.org/) with **lowercase** types: `type: short imperative description`, with no trailing period and an optional body. Older history uses free-form messages or capitalized types (`Fix:`, `Chore:`). Don't copy that style. Commit messages never contain attribution trailers such as `Co-authored-by:` (for people or AI tools) or `Claude-Session:`. Merge commits and git's default revert message are accepted as they are.

| Type        | Use for                                        |
| ----------- | ---------------------------------------------- |
| `feat:`     | New page, section, example or site feature     |
| `fix:`      | Bug fix (layout, hydration, a11y, broken link) |
| `perf:`     | Performance improvement                        |
| `docs:`     | Docs content, README, this file                |
| `style:`    | CSS / visual-only changes                      |
| `refactor:` | Refactor without behaviour change              |
| `test:`     | Tests only                                     |
| `build:`    | Build, bundling, dependencies                  |
| `ci:`       | GitHub Actions                                 |
| `chore:`    | Other maintenance, tooling                     |

- Keep commits focused: one logical change each.
- Work on a branch, never directly on `main`. Name branches `type/topic` using the commit types, e.g. `docs/formfusion-2.1`, `fix/header-overflow`.
- Merge through pull requests. Agents don't push, open PRs, force-push or merge unless the user asks.
- Commit `package-lock.json` along with any dependency change.
- Never commit `.env` files (except `.env.example`), `.next/`, `out/`, `node_modules/`, `.history/` or `*.tsbuildinfo`.

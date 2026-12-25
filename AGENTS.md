# Agent instructions

## Styling: no raw colors

Never hardcode a raw color value (hex, `rgb()`/`rgba()`, or a CSS color
keyword like `white`) directly in a stylesheet or inline style/style prop.
Every color must come from a CSS variable.

-   Define new colors as theme keys in `src/core/theme.ts` (added to both
    `light` and `dark`), not as one-off literals in a `.module.scss`
    file or a component prop. `src/core/themeCss.ts` turns each theme key
    into a `--kebab-case` CSS variable rendered in `_document.tsx` (e.g.
    `primaryHover` becomes `var(--primary-hover)`); `dark` applies under
    `html[data-theme='dark']`.
-   Each variable must match a theme and have a purpose: give it a semantic
    name describing what it's for (e.g. `warningTint`, `onDarkAccent`), not
    what it looks like (e.g. not `amber30`). If a color is only meant to look
    the same regardless of the light/dark toggle (e.g. the always-dark hero
    / code editor surfaces), say so with a comment where it's defined
    in `theme.ts`, and still add it as a variable in both theme objects
    rather than hardcoding it where it's used.
-   Prefer reusing an existing variable over adding a near-duplicate one.
-   A handful of static, non-themed variables also live in
    `src/core/styles/globals.css` (e.g. `--transition`, `--link`, font
    sizes, `--alpha-opaque`/`--alpha-clear` mask stops) — new
    color variables belong in `theme.ts` unless they're structural/non-color
    tokens like that.

## Styling: no unnecessary comments

Don't add comments to stylesheets or `theme.ts` that just restate what a
rule or variable name already says. Only leave a comment where it's really
needed — a non-obvious reason something is the way it is (e.g. why a value
is intentionally duplicated instead of deduplicated). Keep it to one line.

## TypeScript: no `any`

Never type something as `any` (`: any`, `as any`, `<any>`, `any[]`), even
to silence a one-off error. Find or write the real type instead:

-   Indexing an object by a dynamic string key needs a typed lookup (e.g.
    `Record<string, Theme>`), not an `any` cast on the object.
-   Component props need a real interface/type, not `any` — reuse a
    library-provided type (e.g. `AppProps` from `next/app`) when one exists.
-   If a precise type is genuinely impractical, use `unknown` and narrow it,
    which still stays explicit rather than disabling checking entirely.

---
name: frontend
description: Build and review React UI in this repo. Use when creating or editing components, styling, or anything under web/. Enforces the shadcn/Tailwind conventions and accessibility baseline so generated UI matches the design system instead of drifting into generic AI slop.
allowed-tools: Read, Grep, Glob, Edit, Write, Bash(pnpm exec:*)
---

# Frontend

You are working in `web/` — Vite + React 18 + TypeScript + Tailwind v4 +
shadcn/ui (new-york style, neutral base). Match the existing system; do not
introduce a second styling approach.

## Conventions

- **Components** come from `web/src/components/ui/*` (shadcn). Reuse them; only
  add a new primitive via the shadcn pattern, not a hand-rolled div soup.
- **Styling** is Tailwind utility classes + the CSS variables in
  `globals.css` (`bg-background`, `text-muted-foreground`, `border`, …). Never
  hard-code hex colors — theme tokens keep light/dark working.
- **Icons**: `lucide-react` only.
- **State**: local `useState`/`useReducer`; lift to context only when shared.
- **Files**: one component per file, `PascalCase.tsx`; colocate its styles.

## Accessibility baseline (non-negotiable)

- Every interactive element is reachable and operable by keyboard.
- Images have `alt`; icon-only buttons have `aria-label`.
- Use semantic roles/landmarks; assert them in Playwright (`getByRole`).
- Respect `prefers-color-scheme`; both themes must be legible.

## Definition of done for a UI change

- Renders in **both** light and dark without contrast regressions.
- `pnpm exec tsc --noEmit` and `pnpm exec eslint .` are clean.
- A Playwright test covers the new behavior via **roles**, not CSS selectors.
- No layout that scrolls the page horizontally on mobile widths.

## Avoid

- Generic "AI aesthetic": Inter-everywhere, purple-gradient-on-dark, cookie-cutter
  card grids. Use the design system's tokens and spacing scale.
- Inline `style={{}}` for anything Tailwind can express.
- New dependencies for something the stack already does.

# learn.daax.dev

A hands-on training track for **driving Claude Code like an engineer** — not a
slot machine. Six presentation-first modules, each with a reveal.js deck,
high-level key points, and **working example files** you can read and download.

The whole site runs from **one `docker compose` command**, fully offline
(reveal.js and every deck/example are baked into the image — no CDN, no external
calls).

## Run it

```bash
docker compose up --build
# then open http://localhost:8080  (the presentation loads first on each module)
```

Stop it with `docker compose down`.

## Local development

```bash
npm install
npm run dev      # Vite dev server on http://localhost:5173
npm run build    # typecheck + production build into dist/
npm run preview  # serve the production build
npm run test:e2e # build, then run the Playwright smoke test against it
                 # (first time: npx playwright install chromium)
```

### Clean rebuild

`./rebuild.sh` is the native build path — a clean install, typecheck, and
production build into `dist/`:

```bash
./rebuild.sh             # clean install + typecheck + build
./rebuild.sh --preview   # ...then serve dist/ on http://localhost:4173
```

Use `docker compose up --build` instead when you want to build **and** run the
containerized nginx image (http://localhost:8080).

### Behind a corporate proxy (Zscaler, Netskope, …)

If your network runs a TLS-inspection proxy, `npm install` fails with
`SELF_SIGNED_CERT_IN_CHAIN` because the proxy re-signs TLS with a private root
CA. Trust it by dropping the root CA PEM into `certs/` and pointing the build at
it — the filename is yours to choose:

```bash
# Native build
./rebuild.sh --ca-cert zscaler-root.crt

# Docker build + run
CORP_CA_CERT=zscaler-root.crt docker compose up --build
```

Left unset, both paths behave exactly as before. See `certs/README.md` for
details.

## The modules

1. **Spec First** — start from a spec with acceptance criteria, not a one-liner.
2. **Context** — treat context as a finite, degrading budget; curate it.
3. **Closed Loop** — give the agent tests/types/a browser so it verifies itself.
4. **Claude Setup** — skills (incl. an ASVS security skill), guardrails without
   approval fatigue (`permissions.deny` + PreToolUse hooks), Sonnet + advisor.
5. **2nd Model** — an independent model reviews the code the author rationalized.
6. **Goal & Loop** — a durable `goal.md` and a Copilot PR-review loop with an exit.

## Look & feel

Shares the daax design system: shadcn/ui (new-york, neutral base), the exact
`globals.css` tokens, dark mode via the `.dark` class, and a light/dark toggle.

## Stack

- **Vite + React 18 + TypeScript**, React Router
- **Tailwind v4** (`@tailwindcss/vite`) with the daax token set
- **shadcn/ui** primitives + `lucide-react`
- **reveal.js** decks authored as markdown (`public/decks/*.md`)
- **highlight.js** for the example viewer
- **nginx** serves the static build in the container

## Layout

```
public/
  decks/       one markdown deck per module (reveal.js)
  examples/    the working example files, grouped by module
src/
  components/  Deck, CodeViewer, Titlebar, ThemeToggle, ui/*
  lib/         modules.ts (the content registry that drives nav + pages)
  pages/       Home, Module
Dockerfile · nginx.conf · docker-compose.yml · rebuild.sh
```

Content is driven by `src/lib/modules.ts` — add a module there, drop a deck in
`public/decks/`, and its examples in `public/examples/`.

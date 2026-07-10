#!/usr/bin/env bash
#
# verify.sh — the single gate a change must pass before it's "done".
#
# Give the agent ONE command that objectively answers "did I break anything?".
# Each stage is a closed loop: it fails loudly with output the agent can read
# and act on, instead of the agent guessing whether its change worked.
#
# Wire it into CLAUDE.md ("run `./verify.sh` after every change") so the agent
# self-checks, and into CI so humans get the same gate.

set -euo pipefail

step() { printf "\n\033[1m▶ %s\033[0m\n" "$1"; }

step "Typecheck"
pnpm exec tsc --noEmit

step "Lint"
pnpm exec eslint . --max-warnings=0

step "Unit + integration tests"
pnpm exec vitest run

step "Build"
pnpm exec vite build

step "Browser smoke (Playwright)"
pnpm exec playwright test --reporter=line

printf "\n\033[32m✓ verify passed — safe to commit\033[0m\n"

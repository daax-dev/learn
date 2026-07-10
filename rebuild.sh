#!/usr/bin/env bash
# rebuild.sh — clean native rebuild of learn.daax.dev.
#
#   ./rebuild.sh            clean install + typecheck + production build into dist/
#   ./rebuild.sh --preview  ...then serve the build on http://localhost:4173
#
# This is the native build path. To build *and run* in a container instead, use
#   docker compose up --build     # http://localhost:8080
set -euo pipefail

cd "$(dirname "$0")"

preview=false
for arg in "$@"; do
  case "$arg" in
    --preview) preview=true ;;
    -h|--help)
      grep -E '^#( |$)' "$0" | sed 's/^# \{0,1\}//'
      exit 0
      ;;
    *) echo "rebuild.sh: unknown option '$arg' (try --help)" >&2; exit 2 ;;
  esac
done

echo "==> Node $(node --version), npm $(npm --version)"

echo "==> Clean previous build"
rm -rf dist

echo "==> Install dependencies"
if [ -f package-lock.json ]; then
  npm ci
else
  npm install
fi

echo "==> Typecheck + production build"
npm run build

echo "==> Build complete — static site is in ./dist"

if [ "$preview" = true ]; then
  echo "==> Serving on http://localhost:4173 (Ctrl-C to stop)"
  npm run preview -- --host --port 4173
fi

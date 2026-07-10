#!/usr/bin/env bash
# rebuild.sh — clean native rebuild of learn.daax.dev.
#
#   ./rebuild.sh                     clean install + typecheck + production build into dist/
#   ./rebuild.sh --preview           ...then serve the build on http://localhost:4173
#   ./rebuild.sh --ca-cert FILE      trust a corporate TLS-inspection root CA for the build
#
# --ca-cert is for corporate proxies (Zscaler, Netskope, an internal MITM
# appliance) that re-sign TLS and make `npm install` fail with
# SELF_SIGNED_CERT_IN_CHAIN. Drop the root CA PEM into ./certs/ and pass its
# filename (or set CORP_CA_CERT=your-ca.crt in the environment). The name is
# yours to choose.
#
# This is the native build path. To build *and run* in a container instead, use
#   docker compose up --build     # http://localhost:8080
set -euo pipefail

cd "$(dirname "$0")"

preview=false
ca_cert="${CORP_CA_CERT:-}"
while [ $# -gt 0 ]; do
  case "$1" in
    --preview) preview=true ;;
    --ca-cert)
      shift
      [ $# -gt 0 ] || { echo "rebuild.sh: --ca-cert needs a filename" >&2; exit 2; }
      ca_cert="$1"
      ;;
    --ca-cert=*) ca_cert="${1#*=}" ;;
    -h|--help)
      grep -E '^#( |$)' "$0" | sed 's/^# \{0,1\}//'
      exit 0
      ;;
    *) echo "rebuild.sh: unknown option '$1' (try --help)" >&2; exit 2 ;;
  esac
  shift
done

# Trust a corporate root CA if one was requested. NODE_EXTRA_CA_CERTS is all npm
# needs — node appends it to its trust store at startup.
if [ -n "$ca_cert" ]; then
  # Accept a bare filename (resolved against ./certs/) or an explicit path.
  if [ -f "$ca_cert" ]; then
    ca_path="$ca_cert"
  elif [ -f "certs/$ca_cert" ]; then
    ca_path="certs/$ca_cert"
  else
    echo "rebuild.sh: CA cert '$ca_cert' not found (looked in ./ and ./certs/)" >&2
    exit 1
  fi
  export NODE_EXTRA_CA_CERTS="$(cd "$(dirname "$ca_path")" && pwd)/$(basename "$ca_path")"
  echo "==> Trusting corporate CA: $NODE_EXTRA_CA_CERTS"
fi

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

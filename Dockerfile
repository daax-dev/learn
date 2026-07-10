# syntax=docker/dockerfile:1

# --- build stage -------------------------------------------------------------
FROM node:22-alpine AS build
WORKDIR /app

# Optional: trust a corporate TLS-inspection root CA (Zscaler, Netskope, an
# internal MITM proxy, ...). Behind such a proxy `npm install` fails with
# SELF_SIGNED_CERT_IN_CHAIN because the proxy re-signs TLS with a private root.
# To trust it: drop the PEM into ./certs/ and build with
#   --build-arg CORP_CA_CERT=<your-file>   (e.g. via docker compose: CORP_CA_CERT=zscaler-root.crt)
# The filename is yours to choose. Left empty, this is a strict no-op.
#
# NODE_EXTRA_CA_CERTS is the load-bearing part: node/npm append it at startup,
# which is all the network step in this build (npm install) needs. Adding the
# cert to the system trust store is best-effort and never fatal — we avoid
# `apk add` on purpose, since that call would itself traverse the not-yet-trusted
# proxy and could break the build before the cert is installed.
COPY certs/ /usr/local/share/ca-certificates/corp/
ARG CORP_CA_CERT=
ENV NODE_EXTRA_CA_CERTS=${CORP_CA_CERT:+/usr/local/share/ca-certificates/corp/${CORP_CA_CERT}}
RUN if [ -n "$CORP_CA_CERT" ]; then \
      echo "==> Trusting corporate CA: $CORP_CA_CERT"; \
      test -f "/usr/local/share/ca-certificates/corp/$CORP_CA_CERT" \
        || { echo "ERROR: certs/$CORP_CA_CERT not found — put the PEM in ./certs/" >&2; exit 1; }; \
      command -v update-ca-certificates >/dev/null && update-ca-certificates || true; \
    fi

# Install deps first for better layer caching.
COPY package.json package-lock.json* ./
RUN npm install

# Build the static site. reveal.js and all assets are bundled into /app/dist —
# nothing is fetched from a CDN at runtime, so the container works fully offline.
#
# Sub-URI deploys: pass --build-arg BASE_PATH=/learn/ (trailing slash). The app,
# its assets, decks and examples are then all served under that prefix; put it
# behind a reverse proxy that routes that prefix to this container.
ARG BASE_PATH=/
ENV VITE_BASE_PATH=$BASE_PATH
COPY . .
RUN npm run build

# --- serve stage -------------------------------------------------------------
FROM nginx:1.27-alpine AS serve
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
# Use 127.0.0.1 (not localhost): localhost can resolve to IPv6 ::1 first, but
# nginx here listens on IPv4 :80 only, which would fail the check.
HEALTHCHECK --interval=10s --timeout=3s --retries=5 \
  CMD wget -qO- http://127.0.0.1/ >/dev/null 2>&1 || exit 1
CMD ["nginx", "-g", "daemon off;"]

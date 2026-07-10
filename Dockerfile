# syntax=docker/dockerfile:1

# --- build stage -------------------------------------------------------------
FROM node:22-alpine AS build
WORKDIR /app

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

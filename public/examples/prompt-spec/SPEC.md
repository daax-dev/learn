# SPEC: Rate-limit the public API

> A spec is a contract. It says what "done" means precisely enough that both
> you and the agent can check the result against it. Approve the plan derived
> from this spec **before** any code is written.

## 1. Objective

Protect the public REST API from abuse by adding per-client rate limiting,
returning standard `429` responses with retry metadata.

## 2. Context

- Service: `api/` (Node 22, Express 5, Redis already available as `redisClient`).
- Clients are identified by an `X-API-Key` header (validated upstream).
- Traffic is bursty; a token-bucket is preferred over a fixed window.

## 3. User stories

- As an operator, I can set a per-key limit so one client can't starve others.
- As a client, when I exceed my limit I get a clear `429` telling me when to retry.
- As an on-call engineer, I can see rate-limit rejections in the metrics.

## 4. Requirements

- R1. Token-bucket limiter keyed by `X-API-Key`, backed by Redis (atomic).
- R2. Default limit: **100 requests / 60s**, burst **20**. Configurable via env
  `RATE_LIMIT_RPM` / `RATE_LIMIT_BURST`.
- R3. On limit exceeded, respond `429` with headers:
  `Retry-After`, `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset`.
- R4. Emit a `ratelimit_rejected_total{key_hash}` counter (Prometheus).
- R5. Fail **open** if Redis is unreachable (log at WARN; do not block traffic).

## 5. Acceptance criteria (this is how we verify)

- [ ] A client under the limit is never throttled (integration test).
- [ ] The 101st request within 60s returns `429` with a positive `Retry-After`.
- [ ] `RateLimit-Remaining` decrements correctly across concurrent requests.
- [ ] With Redis down, requests still succeed and a WARN is logged (fault test).
- [ ] `pnpm verify` passes: typecheck, lint, unit + integration tests.

## 6. Constraints

- No new heavyweight dependencies; use the existing `redisClient`.
- p99 added latency < 3ms under nominal load.
- Keep the limiter as Express middleware in `api/src/middleware/rateLimit.ts`.

## 7. Out of scope (non-goals)

- Per-route or per-method limits (single global limit for now).
- A UI or admin endpoint for editing limits.
- Distributed quota reconciliation across regions.

## 8. Definition of done

All acceptance criteria checked, `pnpm verify` green, and a short note in
`docs/rate-limiting.md` describing the env vars and the fail-open behavior.

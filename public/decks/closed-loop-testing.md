# Closed-Loop Testing

### An agent that can see the result fixes its own mistakes

---

## Open loop vs. closed loop

**Open loop:** the agent writes code, says "done," and hopes.
You are the only thing that closes it — slowly, at review time.

**Closed loop:** the agent runs a check, *reads the failure*, and iterates —
without you in the loop for each round.

> Give the model a target and a way to measure against it, and it will
> iterate its way to correct.

---

## Give the agent eyes

An agent is only as good as its feedback signal. Provide:

- **Tests** — unit + integration; the behavior, pinned.
- **Type-checker** — `tsc --noEmit`: whole classes of bugs, for free.
- **Linter / build** — mechanical correctness gates.
- **A browser** — Playwright: does the UI actually work?

Each turns "I think it works" into "the check is green."

---

## TDD fits agents unusually well

The loop the model is *great* at:

1. Write the failing test first (from the spec's acceptance criteria).
2. Confirm it fails for the right reason.
3. Let the agent implement until it goes green.
4. Don't let it edit the test to make it pass.

The test is the objective function. The agent optimizes against it.

---

## Make verification one command

```bash
# verify.sh — the single gate a change must pass
tsc --noEmit          # types
eslint . --max-warnings=0
vitest run            # unit + integration
vite build            # it compiles
playwright test       # it works in a browser
```

Wire it into `CLAUDE.md`: *"run `./verify.sh` after every change."*
Now the agent self-checks. Wire the same command into CI for humans.

---

## Playwright: a real browser the agent can drive

For UI work, the agent needs to *see* the page, not imagine it.

- Navigate, click, type, fill forms — like a user.
- Assert on **roles and visible text**, not brittle CSS selectors.
- Screenshots + traces when something breaks.

```ts
await page.getByRole("button", { name: "Sign in" }).click();
await expect(page.getByRole("alert")).toHaveText(/email is required/i);
```

---

## Playwright MCP: eyes for the agent

The **Playwright MCP server** exposes the browser to Claude Code as tools.

- The agent drives a real browser and reads back an **accessibility-tree
  snapshot** — structured page state, not a pixel guess.
- It sees *why* a test failed and what's actually on screen.

```json
{ "mcpServers": { "playwright": {
  "command": "npx", "args": ["-y", "@playwright/mcp@latest", "--headless"] } } }
```

---

## Other feedback tools

The same principle, more surfaces:

- **Screenshots / visual diffs** — catch layout regressions.
- **`curl` an endpoint** — read the real HTTP response.
- **Run the app, read the logs** — the ground truth.
- **A REPL / script** — let the agent execute and observe, not speculate.

Any observable outcome can close a loop.

---

## Anti-patterns

- **"It works" with no evidence.** Require a passing check, not a claim.
- **No build gate.** The agent ships code that doesn't compile.
- **Flaky tests.** A red-for-no-reason test teaches the agent to ignore red.
- **Asserting on internals.** Test behavior; internals churn, behavior is the contract.

---

## Takeaways

1. Agents improve dramatically when they can **observe** the outcome.
2. Types, lint, build, tests = hard gates, run after every change.
3. TDD: the failing test is the objective function.
4. Playwright (+ MCP) gives the agent a real browser and a readable snapshot.
5. Never accept "done" without a green check.

*Next: configure Claude Code to make all this safe →*

# Videos to encode (not yet on daax.dev)

Strong, current videos that fit the learn.daax.dev sections but are **not** in the
daax video library yet. All URLs are real videos verified via search (approximate
dates marked `~` — worth a quick check before publishing a date). Once a video is
encoded on daax, move it into `src/lib/modules.ts` under that module's `videos`
(with its `https://daax.dev/news/videos/<slug>.html` URL) and drop it from here.

The daax library already covers most topics well (AIE World's Fair 2026 talks,
Claude Code updates, subagents, evals, harness engineering) — this is the **gap
list**, not a full recommendation set. Kiro is intentionally excluded.

## 1. Spec First — clear, testable intent / spec-driven dev
- **The New Code — Sean Grove, OpenAI** (AI Engineer, ~22 min) — https://www.youtube.com/watch?v=8rABwKRsec4
  The canonical "specs > code" talk: a versioned spec is the source of truth that compiles to docs, evals, model behavior, and code.
- **Let it Cook: Introducing Spec Kit for Spec-Driven Development** (VS Code, official; ~Sep 2025) — https://www.youtube.com/watch?v=DTw9X7MtU5s
  Official Spec Kit launch — `/specify → /plan → /tasks → implement`.
- **Spec-Driven Development Explained: The Workflow That Keeps AI Agents Aligned** — https://www.youtube.com/watch?v=2XI-lO7ANYw
  Practical rules for specs agents actually follow (modular, right-sized).

## 2. Managing Context — context engineering
- **AWS re:Invent 2025 — What Anthropic Learned Building AI Agents (AIM277)** (~Dec 2025) — https://www.youtube.com/watch?v=TledrLrVUQI
  Context engineering as the successor to prompt engineering; compaction + subagents.
- **Advanced Context Engineering for Agents** (Y Combinator, Dex Horthy; ~Sep 2025) — https://www.youtube.com/watch?v=IS_y40zY-hc
  Keep context in the 40–60% band; use subagents for isolation.

## 3. Closed-Loop Testing — verify your own work
- **Supercharged Testing: AI Workflows with Playwright + MCP** (Debbie O'Brien, Microsoft; ~late 2025) — https://www.youtube.com/watch?v=Numb52aJkJw
  Agent drives a real browser via Playwright MCP; planner/healer agents self-repair tests.
- **Claude Code + Playwright Automates Literally Anything** — https://www.youtube.com/watch?v=J-6pnl5DQg8
- **The Future of Agentic Coding with Claude Code** (Anthropic, Cherny & Albert; ~Sep 2025) — https://www.youtube.com/watch?v=iF9iV4xponk
  instruct → edit → test → verify loop.

## 4. Claude Settings — permissions, hooks, skills, advisor
- **Claude Code Advanced Patterns: Subagents, MCP, and Scaling** (Anthropic webinar; ~Mar 2026) — https://www.anthropic.com/webinars/claude-code-advanced-patterns
  MCP for internal services, subagents + hooks for guardrails.
- **Claude Code Deep Dive: Skills, Hooks & Sub-Agents** (~Jan 2026) — https://www.youtube.com/watch?v=62b5-4MLB_E

## 5. Verification — independent / automated review
- **GitHub Copilot AI Code Review in Visual Studio 2026** (~Mar 2026) — https://www.youtube.com/watch?v=omDvFGu8Vtc
  Copilot as an independent PR reviewer.
- **CodeRabbit Review 2025: Best AI Code Reviewer for GitHub (Hands-On)** (~Oct 2025) — https://www.youtube.com/watch?v=PerOfCQ7iCw
- **Best AI Tools for Code Review** (Graphite/Greptile/Qodo/CodeRabbit/Ellipsis; ~Mar 2026) — https://www.youtube.com/watch?v=MJqoW8vXwmc

## 6. Goal & Loop — persistent goal + the PR loop
- **Reflecting on a Year of Claude Code** (Anthropic, Cherny & Cat Wu; ~Jun 2026) — https://www.youtube.com/watch?v=Hth_tLaC2j8
  Strongest add: "from agents to loops," the loop as a recursive goal, routines / auto mode / definition-of-done.
- **Anthropic Masterclass on Building Agent Harnesses** (Cole Medin; ~May 2026) — https://www.youtube.com/watch?v=efRIrLXoOVA
  observe → plan → act → reflect harness cycle.
- **Full Pull Request Lifecycle Using Agent Mode and GitHub MCP** (Postman; ~Dec 2025) — https://www.youtube.com/watch?v=VX1zP3irSYU
  End-to-end PR loop via GitHub MCP.

## Avoid (dated / superseded)
- *Claude Code best practices* (May 2025) and *Mastering Claude Code in 30 minutes* (May 2025) — canonical but ~14 months old; prefer the 2026 material above.

> Rule: don't add a video here (or to the site) without a real, verified URL.

# Claude Code Settings

### Skills, guardrails without approval fatigue, and the advisor

---

## Three things to get right

1. **Skills** — package expertise the agent loads on demand.
2. **Guardrails** — block dangerous actions *without* death-by-approval.
3. **The advisor** — run cheap, consult strong before you commit.

---

## Skills: expertise on demand

A **Skill** is a folder with a `SKILL.md` — YAML frontmatter + instructions.
Claude loads the *description* always, the *body* only when the task calls for it
(progressive disclosure).

```markdown
---
name: "ASVS Verify & Attest"
description: Evaluate an app against OWASP ASVS 5.0 (L1/L2/L3) and produce an
  evidence-backed PASS/FAIL/N-A/NEEDS-EVIDENCE attestation. Use to assess,
  audit, or attest a codebase against application security requirements.
---
# ASVS Verify & Attest
...the body: the asvs command workflow the agent runs when this skill fires...
```

---

## A skill per lens

- **frontend** — component + a11y conventions; kills generic "AI slop" UI.
- **backend** — validation at boundaries, repository pattern, error shape.
- **security (ASVS)** — the worked example →

`allowed-tools` *declares and auto-approves* the tools a skill uses — it isn't
a sandbox. Hard limits come from `permissions.deny`, not the skill.

---

## The ASVS security skill (real)

A real skill — **`github.com/jpoley/sec` → `.claude/skills/asvs-verify/`** — a
deterministic `asvs` engine with the bundled OWASP ASVS 5.0 dataset
(**345 reqs / 17 chapters**, levels L1/L2/L3), not a "review security" prompt.

Scope is *derived from the dataset*; every verdict carries evidence:

```
FAIL  V5.3.4  routes/search.ts:22  SQL by string interpolation → injection.
      Fix: parameterized query `db.query('… WHERE name=$1', [q])`.
PASS  V2.1.1  auth/password.ts:8   argon2id, cost set  [evidence: file:line]
NEEDS-EVIDENCE  V6.x  runtime auth test not run — an honest "not verified"
```

`asvs report` fails the integrity check unless every PASS/FAIL has evidence and
every FAIL a remediation. **Provable AppSec, not vibes.**

---

## The core problem: approval exhaustion

Prompt the human for *everything* and they rubber-stamp *everything* —
including the one dangerous action that mattered.

The fix is not "prompt more." It's **allow the safe, hard-block the dangerous,
and prompt only for the real middle.**

---

## permissions: allow / deny / ask

`.claude/settings.json` — committed, shared by the team:

```json
"permissions": {
  "allow": ["Bash(git status)", "Bash(git diff:*)", "Bash(rg:*)",
            "Bash(pnpm test:*)", "Read(//workspace/**)"],
  "deny":  ["Bash(git push --force:*)", "Bash(gh pr merge:*)",
            "Bash(rm -rf:*)", "Read(./.env)", "WebFetch"],
  "ask":   ["Bash(git push:*)", "Write(./**)"]
}
```

>>>

## How each list behaves

- **allow** → runs with **no prompt**. A generous read-only allow-list is what
  actually ends approval fatigue.
- **deny** → **hard block, no prompt, no override.** This is how you stop
  force-push and PR-merge *deterministically*.
- **ask** → prompt. Reserve it for the genuinely consequential — so a prompt
  still means something.

---

## Hooks: deterministic guardrails in code

A **PreToolUse hook** runs before a matched tool. Exit non-zero (2) → the
action is **blocked** and your stderr is fed back to the model as the reason.

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          { "type": "command", "command": ".claude/hooks/block-dangerous.sh" }
        ]
      }
    ]
  }
}
```

Logic a static list can't express — obfuscated force-push, piped `rm -rf` —
and it *teaches* the model why.

---

## The hook, blocking with a reason

```bash
cmd="$(jq -r '.tool_input.command' <<<"$payload")"
if grep -Eq 'git\s+push\s+.*(--force|-f)\b' <<<"$cmd"; then
  echo "BLOCKED: force-push rewrites shared history." >&2
  exit 2   # <- vetoes the action; model self-corrects
fi
```

No human was interrupted. The dangerous action simply cannot happen.

---

## Lock down MCP & file access

- Don't `enableAllProjectMcpServers`. Enumerate: `enabledMcpjsonServers:
  ["playwright"]`. The agent only gets the tools the task needs.
- `Read(...)` denies keep `.env`, secrets, and out-of-tree paths off-limits.
- Least privilege per skill via `allowed-tools`.

Scope the blast radius *before* you need it to be small.

---

## Sonnet + the advisor

Run the *work* on a fast, cheaper model (**Sonnet**). Before committing to an
approach — or before declaring done — consult a **stronger advisor** (**Opus**).

- The worker moves fast and cheap on the bulk of the task.
- The advisor sees the full transcript and catches the flawed plan early.
- Rule: **advisor ≥ worker** in capability, or it's just an echo.

Anthropic's numbers: **Sonnet + Opus advisor** scored **+2.7 pts** on
SWE-bench Multilingual at **~12% less** than Opus solo; **Haiku + Opus advisor**
hit **41% vs 20%** on BrowseComp for **~85% less** per task.

---

## Takeaways

1. Skills package expertise (frontend / backend / **ASVS security**) loaded on demand.
2. `permissions.deny` hard-blocks with no prompt; a broad **allow**-list kills approval fatigue.
3. PreToolUse **hooks** block force-push / PR-merge deterministically, with a reason.
4. Scope MCP servers and file reads to the task.
5. Work on Sonnet; consult a stronger **advisor** at the decision points.

*Next: get an independent model to review the code →*

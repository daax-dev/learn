#!/usr/bin/env bash
#
# .claude/hooks/block-dangerous.sh
#
# A PreToolUse hook. Claude Code passes the tool call as JSON on stdin. If this
# script exits with code 2, the tool call is BLOCKED and whatever we print to
# stderr is fed back to the model as the reason — so it self-corrects instead of
# nagging the human. Exit 0 = allow.
#
# This catches things a static deny-list can miss (obfuscated flags, piped
# force-pushes) and lets you attach a teaching message to the block.

set -euo pipefail

# The hook receives {"tool_name": "...", "tool_input": {"command": "..."}} on stdin.
payload="$(cat)"

# Prefer jq; fall back to a grep if jq isn't installed.
if command -v jq >/dev/null 2>&1; then
  cmd="$(printf '%s' "$payload" | jq -r '.tool_input.command // ""')"
else
  cmd="$payload"
fi

deny() {
  echo "BLOCKED by block-dangerous.sh: $1" >&2
  exit 2
}

# --- destructive git history rewrites -------------------------------------
if printf '%s' "$cmd" | grep -Eq 'git\s+push\s+.*(--force|-f)\b'; then
  deny "force-push rewrites shared history. Push normally, or open a new branch."
fi

if printf '%s' "$cmd" | grep -Eq 'git\s+reset\s+--hard'; then
  deny "hard reset discards work. Use 'git stash' or a revert commit instead."
fi

# --- unattended PR mutations ----------------------------------------------
if printf '%s' "$cmd" | grep -Eq 'gh\s+pr\s+(merge|edit)\b'; then
  deny "PR merge/edit must be done by a human reviewer, not the agent."
fi

# --- filesystem foot-guns --------------------------------------------------
if printf '%s' "$cmd" | grep -Eq 'rm\s+-rf\s+(/|~|\$HOME)'; then
  deny "refusing 'rm -rf' on a root/home path."
fi

exit 0

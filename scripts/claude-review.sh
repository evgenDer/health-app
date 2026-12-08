#!/bin/sh
# Local Claude review of one pushed commit, posted to the branch's open PR.
# Usage: scripts/claude-review.sh <branch> <sha>. Called by scripts/git-hooks/pre-push.
# CLAUDE_REVIEW_DRY=1 prints the review instead of posting it.
set -eu
branch=$1
sha=$2
short=$(git rev-parse --short "$sha")
echo "[$(date '+%F %T')] $branch $short: start"

pr=$(gh pr view "$branch" --json number,state -q 'select(.state == "OPEN") | .number' 2>/dev/null || true)
if [ -z "$pr" ]; then
  echo "[$(date '+%F %T')] $branch $short: no open PR, skipped"
  exit 0
fi
base=$(gh pr view "$pr" --json baseRefName -q .baseRefName)
git fetch -q origin "$base"

# Review a detached copy of the pushed commit, so switching branches meanwhile changes nothing.
tmp=$(mktemp -d)
trap 'git worktree remove --force "$tmp/wt" >/dev/null 2>&1 || true; rm -rf "$tmp"' EXIT
git worktree add -q --detach "$tmp/wt" "$sha"
cd "$tmp/wt"

review=$(claude -p "Review the change \`git diff origin/$base...HEAD\` (PR #$pr). Look for real bugs: wrong logic, crashes, edge cases, removed guards, broken callers. Also flag clear breaks of the rules in CLAUDE.md, quoting the rule. Skip style preferences. Never open, read or quote files in data/, models/, *.env or token.json, and never write health values. Reply with only a Markdown list of findings, most severe first, each as: **file:line** - problem - fix, where line is the line number in the file at HEAD, not in the diff. If there are none, reply exactly: No issues found." \
  --permission-mode default \
  --allowedTools "Bash(git diff:*)" "Bash(git log:*)" "Bash(git show:*)" Read Grep Glob </dev/null)

body=$(printf '### Local Claude review of %s\n\n%s\n' "$short" "$review")
if [ "${CLAUDE_REVIEW_DRY:-0}" = "1" ]; then
  printf '%s\n' "$body"
  exit 0
fi
printf '%s\n' "$body" | gh pr comment "$pr" --body-file -
echo "[$(date '+%F %T')] $branch $short: posted to PR #$pr"

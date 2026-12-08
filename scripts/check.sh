#!/usr/bin/env bash
# The CI checks, in one place: run by the pre-push hook, `make check`, and later by CI.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

step() { printf '\n==> %s\n' "$1"; }

step "ruff"
uv run ruff check .

step "pytest"
uv run pytest -q

if [ -f evals/run_evals.py ]; then
  step "evals"
  uv run python evals/run_evals.py
fi

if [ ! -d mobile/node_modules ]; then
  echo "mobile/node_modules missing: run 'npm --prefix mobile install'" >&2
  exit 1
fi

step "mobile typecheck"
(cd mobile && npx tsc --noEmit)

step "mobile lint"
(cd mobile && npx expo lint)

step "mobile tests"
npm --prefix mobile test -- --watchAll=false

printf '\nall checks passed\n'

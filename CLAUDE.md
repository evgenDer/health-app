# CLAUDE.md — health-app

A personal health-and-work app: Python core and API, Expo app, Postgres. This file holds the rules for building it. Planning, designs and learning material live outside the repo (see `CLAUDE.local.md`, not committed).

## Git
- One feature = one branch = one PR into `main`. Never push to `main` directly. Never merge, push, publish or deploy to production without asking me.
- Branch names describe the feature: kebab-case, milestone prefix, then what the branch adds, e.g. `m1-onboarding-screens`, `m1-apple-health-import`. Not `m1-data-in`, `feature-1`, `fix` or `wip`. Setup and tooling work that belongs to no feature says what it sets up, e.g. `local-env`.
- A branch holds only its feature: setup, tooling or another feature's changes go on their own branch.

## Stack and commands
- Python 3.12, uv, pytest. Install: `uv sync`. Tests: `uv run pytest -q`. Lint: `uv run ruff check .`
- Evals: `uv run python evals/run_evals.py` (deterministic, fake client) — gates in `evals/gates.yaml`
- UI: Expo (React Native, TypeScript) in `mobile/`. Install: `npm --prefix mobile install`. Run: `cd mobile && npx expo start` (`--web` for the browser). Tests: `npm --prefix mobile test`. Typecheck: `cd mobile && npx tsc --noEmit`. Lint: `cd mobile && npx expo lint`. Add packages with `npx expo install`, never plain npm. See `mobile/AGENTS.md`.
- Models: `AGENT_MODEL = "claude-sonnet-5-5"`, `CHEAP_MODEL = "claude-haiku-5-5"` in `src/healthapp/config.py`
- Database: Postgres 17 in Docker Compose. Start: `docker compose up -d db`. Migrate: `uv run alembic upgrade head`. Connection strings `DATABASE_URL`, `TEST_DATABASE_URL`, `AGENT_DATABASE_URL` live in `.env` (never committed). The agent uses the read-only role `agent_ro`.
- Local stack: `make env` once (creates `.env` from `.env.example`), then `make up` runs db + api + Expo web in Docker (api http://localhost:8000/health, web http://localhost:8081), or `make dev` runs db in Docker and api + Expo on the Mac (fastest reload, Expo Go on the phone). `make help` lists the rest. Ports bind to 127.0.0.1 only.
- API: FastAPI in `src/healthapp/api/` (the API the Expo app calls); only `/health` and `/healthz` so far, endpoints come with their features.

## Rules for the product
- No diagnoses, no burnout score, no treatment or medication advice. A diagnosis appears only quoted from a doctor's document with its date.
- The LLM never does arithmetic or unit conversion. Numbers come from SQL/Python; units via `pint` with a whitelist.
- Every insight carries n, period, effect with interval, data quality, alternatives. Too little data → "not enough data yet", no number.
- Influences (training, cycle, caffeine, alcohol, supplements, medications, weather, stress, illness…) are factors in `config/factors.yaml`; they are logged and analysed, never prescribed. Experiments never start, stop or change a medication or supplement dose.
- Agents (investigator, skeptic, weekly agent, assistant) have budgets and tool policies; they read and propose, never write directly.
- Calendar writes, outgoing drafts and memory writes require an explicit approval token (human-in-the-loop).
- Calendar: metadata only. Never store or send event titles or descriptions to a model.
- Timestamps in UTC; daily features in `Europe/Warsaw`; a sleep night belongs to the wake date; missing data is NaN, never 0.
- Tests use fake LLM clients. CI never calls a paid API except manual judge runs.
- Code review by Claude runs on my Claude subscription, never an API key: the GitHub workflow `.github/workflows/claude-review.yml` only on PRs labelled `ready-for-review` (secret `CLAUDE_CODE_OAUTH_TOKEN`), and the local push hook (`make hooks`) on my own `claude` login.

## Rules for you, the coding agent, about my data
- **Never open, read, print or summarize files in `data/`, `models/`, `*.env`, `token.json` or any real export** unless I explicitly ask in that message. Use fixtures and synthetic data instead.
- Never commit real health data, documents, tokens or keys. Check `git status` before every commit.
- Never paste health values into logs, commit messages, PR descriptions or issues.
- Production holds real data; staging only synthetic data.

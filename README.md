# health-app (working name)

A personal app that connects what may influence how I feel (training, sleep, activity, cycle, caffeine, alcohol, supplements, weather, work load, stress) with how I actually feel and my medical documents, and helps me understand them honestly: personal baselines, careful statistics, and AI agents that only act after I approve.

What it never does: diagnoses, treatment or dose advice, fertility predictions, or sharing data with an employer.

## Layout

| Path | What |
|---|---|
| `src/healthapp/` | Python core: ingest, features, analysis, agents; `api/` is the FastAPI app the Expo app calls |
| `tests/` | pytest, with fixtures and fake LLM clients only |
| `evals/` | Deterministic evals and quality gates |
| `mobile/` | Expo (React Native, TypeScript) app |
| `docker-compose.yml`, `Dockerfile`, `Makefile` | Local stack: Postgres, API, Expo web |
| `CLAUDE.md` | Build rules for Claude Code |

## Run it

```bash
make env   # once: creates .env from .env.example, then set the password
make up    # Postgres + API + Expo web in Docker
```

- API: http://localhost:8000/health
- Web app: http://localhost:8081
- On the phone: `make dev` (Postgres in Docker, API and Expo on the Mac), then scan the QR code with Expo Go.
- `make help` lists all commands; `make test` runs Python and mobile tests.

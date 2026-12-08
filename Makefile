# One-word commands for the local stack. `make help` lists them.
.PHONY: help env hooks up down logs db api web dev test check psql

help: ## list commands
	@grep -E '^[a-z]+:.*##' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  make %-6s %s\n", $$1, $$2}'

env: ## create .env from .env.example (once)
	@test -f .env || (cp .env.example .env && echo "created .env: set POSTGRES_PASSWORD and the URLs")

hooks: ## run the CI checks before every git push (once)
	git config core.hooksPath .githooks
	@echo "pre-push hook on: runs scripts/check.sh"

up: env ## db + api + Expo web, all in Docker
	docker compose up -d --build --wait db api
	docker compose up -d web
	@echo "api  http://localhost:8000/health"
	@echo "web  http://localhost:8081"

down: ## stop the stack (the data volume is kept)
	docker compose down

logs: ## follow logs of all services
	docker compose logs -f

db: env ## only Postgres in Docker
	docker compose up -d --wait db

api: db ## API on the Mac, reloads on save
	uv run --env-file .env uvicorn healthapp.api.app:app --reload --port 8000

web: ## Expo on the Mac (w = browser, QR = Expo Go on the phone)
	cd mobile && npx expo start

dev: db ## db in Docker, then API and Expo on the Mac in one terminal
	uv run --env-file .env uvicorn healthapp.api.app:app --reload --port 8000 & \
	cd mobile && npx expo start

test: ## Python and mobile tests
	uv run pytest -q
	npm --prefix mobile test -- --watchAll=false

check: ## all CI checks: ruff, pytest, evals, tsc, expo lint, jest
	scripts/check.sh

psql: ## SQL shell in the db container
	docker compose exec db sh -c 'psql -U "$$POSTGRES_USER" -d "$$POSTGRES_DB"'

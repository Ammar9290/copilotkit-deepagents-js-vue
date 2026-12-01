#!/usr/bin/env bash
# CI only: writes backend/.env and frontend/.env from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
#   backend/.env   read by the LangGraph JS dev server (langgraph.json "env"): the Deep Agents
#   frontend/.env  read by the Copilot Runtime (tsx --env-file=.env): BuiltInAgents, Intelligence threads
# Every agent runs on gpt-6-luna (OPENAI_MODEL default in backend/src/shared.ts).
set -eu
: > backend/.env
: > frontend/.env
add() { # file, name, warning
  local v="${!2:-}"
  if [ -n "$v" ]; then printf '%s=%s\n' "$2" "$v" >> "$1"
  else echo "::warning::secret $2 is not set; $3"; fi
}
add backend/.env OPENAI_API_KEY "the servers start, but every Deep Agent call fails"
add frontend/.env OPENAI_API_KEY "the Quickstart's BuiltInAgent fails"
add frontend/.env CPK_INTELLIGENCE_API_KEY "the Threads pages run on the in-memory runner"
printf 'COPILOTKIT_TELEMETRY_DISABLED=true\n' >> frontend/.env

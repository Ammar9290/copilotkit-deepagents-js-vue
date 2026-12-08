#!/usr/bin/env bash
# HARNESS: starts every Deep Agents (JavaScript) + Vue server on its harness ports (QA-RULES §4: never 3000/8000).
#   8612 LangGraph JS dev server (backend/, createDeepAgent graphs; doc: 8123, set with --port)
#   8611 Copilot Runtime (frontend/server.ts; doc: 8200, set with the app's own RUNTIME_PORT override);
#        reaches the Deep Agents through LANGGRAPH_DEPLOYMENT_URL
#   5210 Vite (doc: 5173, set with --port); RUNTIME_ORIGIN points its /api proxy at 8611
#   8613 Components and surfaces: the doc's own server.ts (frontend/genui-components/server.ts; doc: 8200, CHANGED in the file)
#   5211 Components and surfaces: its own small Vite app (frontend/genui-components/, shares frontend/node_modules)
# Keys: backend/.env and frontend/.env (OPENAI_API_KEY; frontend also CPK_INTELLIGENCE_API_KEY); see .env.example.
# A missing .env starts the servers without keys.
cd "$(dirname "$0")"
mkdir -p logs
envflag() { [ -f "$1/.env" ] && echo "--env-file=.env"; }

(cd backend && npx langgraphjs dev --port 8612 --no-browser > ../logs/langgraph-8612.log 2>&1) &
(cd frontend && RUNTIME_PORT=8611 LANGGRAPH_DEPLOYMENT_URL=http://localhost:8612 npx tsx $(envflag .) server.ts > ../logs/runtime-8611.log 2>&1) &
(cd frontend && RUNTIME_ORIGIN=http://localhost:8611 npx vite --port 5210 --strictPort > ../logs/vite-5210.log 2>&1) &
# ADDED (2026-12-08): Components and surfaces page (React docs page, Vue tab), its own runtime and Vite app.
(cd frontend/genui-components && npx tsx $( [ -f ../.env ] && echo --env-file=../.env ) server.ts > ../../logs/genui-runtime-8613.log 2>&1) &
(cd frontend && npx vite --config genui-components/vite.config.ts > ../logs/genui-vite-5211.log 2>&1) &
wait

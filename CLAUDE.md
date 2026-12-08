# Deep Agents (JavaScript) + vue harness

<!-- GENERATED from registry.json by 2-shared/qa-kit/registry.py. Do not edit: change the registry entry. -->

Docs QA harness for CopilotKit + Deep Agents (JavaScript) (vue): https://docs.copilotkit.ai/vue/deepagents. One route per doc page, doc code verbatim, one clip per working page. The goal is to find doc defects; fixes that hide one are banned.

## Rules

`.qa/` is the vendored copy of the shared tooling and rules (written by the sync script; never edit it here). Only the core is always loaded; open the pack for the job at hand.

@.qa/rules/CORE.md

- Building or changing a page, probing, findings: [.qa/rules/packs/build.md](.qa/rules/packs/build.md)
- Recorder actions and clips: [.qa/rules/packs/clip.md](.qa/rules/packs/clip.md)
- Doc drift and versions: [.qa/rules/packs/drift.md](.qa/rules/packs/drift.md)

Every clip is watched by a person before it is uploaded. Never review, score or summarise a recorded clip, and never build anything that does.

## This harness

- Ports (never 3000 / 8000):
  - **5210**: frontend (Vite; doc: 5173, via --port); proxies /api to 8611
  - **5211**: Vite for frontend/genui-components/ (Components and surfaces page only (React-sidebar page, Vue tab, own app); shares frontend/node_modules)
  - **8611**: Copilot Runtime (frontend/server.ts; doc: 8200, via RUNTIME_PORT): /api/copilotkit and one runtime per page under /api/pages/<page>
  - **8612**: Deep Agents (LangGraph JS dev server, backend/langgraph.json; doc: 8123, via --port / LANGGRAPH_DEPLOYMENT_URL), one graph per agent
  - **8613**: Components and surfaces: the doc's own server.ts (frontend/genui-components/server.ts; doc: 8200), BuiltInAgent + TanStack AI
- Keys: `OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`. Names in `.env.example`; values in gitignored env files locally and GitHub secrets in CI. Never print or commit them.
- Two Node servers: the Copilot Runtime (`frontend/server.ts`, one CopilotRuntime per page) and the LangGraph JS dev server (`backend/`, `createDeepAgent` graphs); the Vite app reaches the runtime through its dev proxy.
- Every Deep Agent and BuiltInAgent runs on gpt-6-luna (`OPENAI_MODEL` default in `backend/src/shared.ts`).
- Env files: `backend/.env` (`OPENAI_API_KEY`, read by langgraph.json) and `frontend/.env` (`OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`, read by `tsx --env-file`).
- Each doc page is a route in `frontend/` with a chrome-free `/<route>/demo-chat`.
- Page statuses are taken from the team QA doc, not probed.
- Start everything: `bash start-all.sh`. Recorder: `autorecorder/` (`npm run record -- --pages=<id>`, `doctor`); `autorecorder/core/` is generated, never edited here.
- `assignment.json` is the single record per page: status, findings, and for a working page its clip.

## Working from this repo alone

The rules mention files of the pipeline workspace (`registry.json`, `2-shared/qa-kit/sync.sh`, `registry.py`, `3-output/`). Without that workspace:
- Shared tools are in `.qa/`: `python .qa/pages/deliver.py`, `node .qa/tools/drift.mjs`, `npx tsx ../.qa/tools/probe.mts` (from `autorecorder/`).
- Put downloaded CI runs and approved clips in `out/<YYYY-MM-DD>/runs/` and `out/<YYYY-MM-DD>/deliver/` (gitignored), in place of `3-output/<date>/`.
- Ports, CI settings, the rules and `autorecorder/core/` are set in the pipeline workspace: never edit them here; ask the owner.

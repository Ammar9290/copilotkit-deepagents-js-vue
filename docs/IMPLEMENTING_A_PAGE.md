# Implementing a doc page in this harness

Read this before adding or changing any route. The Quickstart route is the
worked example: `frontend/src/routes/quickstart/` + `frontend/server/runtimes/quickstart.ts`.

## The rules (non-negotiable)

1. **Snippets go in verbatim.** Copy the Vue page's code exactly — including
   `// [!code highlight]` markers. A snippet that fails as published *is the
   finding*. Do not fix it, do not "improve" it.
2. **Broken stays broken.** If the page's code crashes, does not compile, or
   silently does nothing, the route keeps that code, the status is `broken`
   or `partial`, and the notes say exactly what fails and why (with the
   error text). Never paper over a defect so a page looks green.
3. **Ambiguity is a defect.** Undefined identifiers, missing imports, missing
   files the snippet references, unstated prerequisites, React/Angular code on
   a Vue page, Python-only backends, 404 links — each is a finding even if you
   could infer a fix.
4. **Minimum glue, always marked.** Where the harness must add something the
   page omits (a runtime URL, an agent, a file the snippet imports but never
   shows), keep it as small as possible and mark it in the code with a
   `harness:` comment, and list it as a finding.
5. **Never reuse prose.** Notes text is your own words. Link the doc.
6. Every finding pins versions where relevant (`@copilotkit/vue` 1.87.0,
   `@copilotkit/runtime` 1.87.0, `deepagents` 1.16.x).

## Where things go

| What | Where |
|---|---|
| Notes page (route `/x/y`) | `frontend/src/routes/x/y/Notes.vue` — use `RouteNotes` |
| Live demo (route `/x/y/demo-chat`) | `frontend/src/routes/x/y/Demo.vue` — wrap in `DemoFrame` |
| The doc's own files (App.vue, components/…) | `frontend/src/routes/x/y/` beside Demo.vue, named as the page names them |
| The page's runtime | `frontend/server/runtimes/<slug>.ts` → `definePageRuntime({ basePath: "/api/pages/<slug>", runtime })` |
| The page's Deep Agent | `backend/src/<file>.ts` exporting `agent`; graph id already declared in `backend/langgraph.json` |
| Doc markdown | `doc-snapshot/pages/*.md` (fetched with `<url>.md`) |

Routes are file-based (`import.meta.glob`) — never edit `router.ts`.
Do **not** edit shared files: `nav-config.ts`, `server.ts`, `langgraph.json`,
`frontend/src/components/*`, `package.json`. Statuses live in `nav-config.ts`
and are updated centrally.

## How a demo reaches its agent

Most Vue snippets render `<CopilotChat />` with no `agent-id`, so they talk to
the runtime agent registered as `default`. Each page therefore gets its own
runtime whose `default` is *that page's* agent:

```ts
// frontend/server/runtimes/frontend-tools.ts
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/frontend-tools",
  runtime: new CopilotRuntime({ agents: { default: deepAgent("frontend_tools_agent") } }),
  description: "Frontend Tools — frontend_tools_agent",
});
```

If the page names a different key (`agent-id="my-agent"`), register that key
too so the snippet stays verbatim. In the page's `<CopilotKitProvider>` the
only change is `runtime-url="/api/pages/<slug>"` (Vite proxies `/api` to the
runtime on :8202), marked with a `harness:` comment.

A page that wires the HTTP layer itself (Express, custom auth) exports
`listener` instead of `runtime`; it receives every request under `basePath`.

## Running and verifying

Three processes (already running during development):

```bash
cd backend  && npm run dev          # LangGraph dev server :8126 (hot-reloads graphs)
cd frontend && npm run dev:runtime  # Copilot Runtime :8202 (tsx watch)
cd frontend && npm run dev          # Vite :5175
```

`tsx watch` does **not** see new files in `server/runtimes/` — after adding one,
`touch frontend/server.ts` and wait ~8 s. Check it mounted:
`curl localhost:8202/health`.

Smoke-test an agent without a browser (thread ids must be UUIDs for LangGraph):

```bash
U=$(node -e 'console.log(crypto.randomUUID())')
curl -sN -X POST localhost:8202/api/pages/<slug>/agent/default/run \
  -H 'content-type: application/json' \
  -d "{\"threadId\":\"$U\",\"runId\":\"r1\",\"messages\":[{\"id\":\"m1\",\"role\":\"user\",\"content\":\"hi\"}],\"tools\":[],\"context\":[],\"state\":{},\"forwardedProps\":{}}"
```

Screenshot pages (and optionally send one prompt) with Playwright:

```bash
MSYS_NO_PATHCONV=1 node scripts/shot.mjs <outDir> "/x/y" "/x/y/demo-chat|your prompt"
```

It prints console errors per page. **Look at the PNG** — a clean console is not
proof a feature works. Type-check with `cd frontend && npx vue-tsc --noEmit -p tsconfig.app.json`
(type errors that come from verbatim doc code are findings, not things to fix).

## Status vocabulary

- `working` — the page's code runs as printed (plus marked glue) and the feature visibly works.
- `partial` — runs, but part of what the page promises does not happen.
- `broken` — the page's code fails (crash, compile error, nothing renders, feature absent).
- `reference` — nothing to run (overview/link page, or premium-only).

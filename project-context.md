# Project Goal

QA on the CopilotKit **Vue + Deep Agents** docs
(<https://docs.copilotkit.ai/vue/deepagents?frontend=vue&backend=deepagents>).
The job is **finding bugs and ambiguity in those doc pages** as a Vue reader who
picked Deep Agents (TypeScript) would hit them. The React/TypeScript tab of the
same docs is the sibling repo's job (`CPK-DeepAgent-ts-NEW`); where Vue diverges
from it, that divergence is a finding. The deliverable is README §8–§9 (statuses
and findings), plus one recording per page.

## Layout

| Path | What it is |
|---|---|
| `doc-snapshot/` | The markdown behind every tracked page (fetched with `<url>.md`) + `manifest.json` (sha256, 404s) |
| `frontend/` | Vite + Vue 3 harness. Each doc page = `/route` (notes + source) and `/route/demo-chat` (live, recorded) |
| `frontend/server.ts`, `frontend/server/` | The Copilot Runtime — one Node process on :8202 mounting one runtime per page |
| `backend/` | Deep Agents (`createDeepAgent`) on the LangGraph JS dev server, :8126 |
| `autorecorder/` | Per-page demo capture (doc → code → live feature), ported from the React repo; `core/` unchanged |
| `docs/IMPLEMENTING_A_PAGE.md` | How a route is built — read before adding one |

## Rules

1. Snippets go in **verbatim**, highlighted ones especially. A snippet that fails
   as published is the finding — do not fix it.
2. Broken pages keep their broken implementation; the clip exists to show the defect.
3. Ambiguity is a defect: missing steps, undefined identifiers, React code on a
   Vue page, Python-only backends, 404 links. Report it even if inference makes it work.
4. Harness glue is minimal and marked `harness:` in the code (usually just the
   provider's `runtime-url`).
5. Every finding pins installed versions (`@copilotkit/vue` / `@copilotkit/runtime` 1.87.0).

## The one structural finding behind everything

No page under `/vue/deepagents` wires a Deep Agent. The Quickstart registers
`BuiltInAgent` as `default`; the backend snippets elsewhere are BuiltInAgent,
Next.js route files, or Python. Every Deep Agent in `backend/` was written by
this repo in the shape of the React Deep Agents Quickstart, and connected via
`LangGraphAgent` (`frontend/server/lib/deep-agent.ts`). Re-read the Python /
React sources when those pages move.

## Gaps the pipeline misses — check by hand

- **New/removed pages** — no snapshot diff runs automatically; re-fetch
  `doc-snapshot/manifest.json` URLs (`<url>.md`) and compare sha256.
- **Pages served outside `/vue/deepagents`** — the Built-in Agent guides
  (server-tools, mcp-servers, advanced-configuration, model-selection) 404
  under the Vue tree and are tracked at the doc root.
- **Tabbed demos** — a standard recorder take drives the first tab only.
- **Silent failures** — clean console, no error, feature absent. Watch clips.

## Done

Routes implemented · statuses in `nav-config.ts` match README §8 ·
`npm run record:doctor` exits 0 · clips recorded **and watched**.

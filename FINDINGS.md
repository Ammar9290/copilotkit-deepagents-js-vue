# Findings: CopilotKit docs, Deep Agents (JavaScript) + Vue

Open doc defects for https://docs.copilotkit.ai/vue/deepagents (Vue selected, agent built with LangChain Deep Agents in TypeScript), found by following each page verbatim in this harness. Statuses come from the team QA doc. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/vue` 1.91.0, `@copilotkit/runtime` 1.91.0, `@copilotkit/sdk-js` 1.91.0, `deepagents` 1.17.1, `@langchain/langgraph` 1.7.7, `@langchain/langgraph-cli` 1.9.0, `vue` 3.5.47, Vite 8 · every agent on `gpt-6-luna` · Node 24.19.0, npm 11.17.0 · Microsoft Windows 11 Pro · docs https://docs.copilotkit.ai/vue/deepagents, snapshot 2026-11-12 in `doc-snapshot/`. CI installs npm `latest` CopilotKit each run.

## Dev blockers (seen with `vite` and normal use of the page)

### [HITL Overview](https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop)
- **#1** The page's TypeScript `interrupt()` agent works on the wire, but the frontend that answers it is React-only. **Result:** in a Vue chat the question never appears and the run stalls. (Team QA doc: ❌.)

### [Pausing the Agent for Input](https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop/useInterrupt)
- **#2** The picker renders, but every Vue `resolve` sends an object while the page's agent stores a string (`agentName`). **Error:** resume ends in `RUN_ERROR` "Expected string, received object". The matching frontend step is React-only and `lookupUserDepartment` is undefined. (Team QA doc: ❌.)

### [Headless Interrupts](https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop/headless)
- **#3** The page prints no backend for the interrupt it resolves. **Result:** Approve against a borrowed agent ends in `RUN_ERROR`; Cancel only dismisses the panel. (Team QA doc: ❌.)

### [Sub-agents](https://docs.copilotkit.ai/vue/deepagents/multi-agent/subagents)
- **#4** The page says the feature is "Not available for Langchain DeepAgents yet" and prints no code; its text still points at an excerpt and "tool code below" that do not exist. (Team QA doc: ❌.)

### [Components and surfaces](https://docs.copilotkit.ai/deepagents/generative-ui/components)
- **#5** The Vue tab's `server.ts` calls TanStack's `chat({ adapter: openaiText("gpt-6-luna"), messages, systemPrompts: [...], tools, abortController })` with no `threadId`. **Error:** every run ends with `Agent execution failed: Error: chat() needs a threadId. Pass a non-empty string, for example the id of the conversation.` (`@tanstack/ai` 1.11.0). **Result:** the chat shows only the user message; no table renders (local probe 2/2, 2026-12-08). Same defect as the React tab (deepagents-js/react FINDINGS.md #8).

### [Adopt from A2UI](https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui)
- **#6** The Vue "After" catalog cannot be built from the page: it registers `component: Airport` and `component: Arrow` and uses `z`, none of which is imported or defined anywhere on the page (the Vue tab also says `@copilotkit/vue` has no custom v0.9 catalog, so there are no renderers to carry over). **Doc:** Vue tab, "After" catalog: `createGenerativeUI({ id: "acme/flights@1", extends: [standardUI], components: { Airport: { component: Airport, ..., props: z.object({ code: z.string(), city: z.string() }) }, Arrow: { component: Arrow, ... } } })`. **Error:** the demo fails to load: `ReferenceError: Airport is not defined` (app-ui.after.ts:10). **Confirmed by harness:** with `z` imported and harness-written `Airport.vue` / `Arrow.vue` (`src/app-ui.ts`, not mounted) the agent renders Airport, Arrow, Airport. Local probe 2/2 fail, 2026-12-08. Same defect as the React tab (deepagents-js/react, from-a2ui route).

## Minor notes
- Quickstart: the page registers a `BuiltInAgent` and never wires a Deep Agent; the Deep Agent connection (`LangGraphAgent` → LangGraph JS dev server, `frontend/server/lib/deep-agent.ts`) comes from the React Deep Agents Quickstart.
- Programmatic Control: the page's App renders only Run/Stop, so the run is visible only through the harness's log panel (status from the source harness, not the team doc).
- Threads pages need a CopilotKit Intelligence key (`CPK_INTELLIGENCE_API_KEY`, `frontend/.env`); the drawer's `public-license-key="ck_pub_..."` is the doc's literal placeholder.
- Model: the Deep Agent graphs default to `gpt-6-luna` (`OPENAI_MODEL`, `backend/src/shared.ts`; CHANGED: user's instruction, doc: `gpt-4o` from the React Quickstart).
- HARNESS: ports remapped (Vite 5210, doc 5173 via `--port`; runtime 8611, doc 8200 via `RUNTIME_PORT`, and the Quickstart's absolute `runtime-url`; LangGraph 8612, doc 8123 via `--port` / `LANGGRAPH_DEPLOYMENT_URL`).
- Surfaces (Vue tab): `FeaturedProducts.vue` imports `type { Product } from "../product"` and `ProductRow from "./ProductRow.vue"`, neither shown on the page (the reader's own product type and row; ADDED in `surfaces/src/`).
- Standard catalog: the component table links to `/claude-sdk-python/generative-ui/components/standard-catalog/<name>` on the Deep Agents page.
- Components sub-pages (React docs pages, Vue tab, 2026-12-08): no runtime is printed; each route runs on its own path of this repo's runtime (8611) with the Deep Agent `genui_agent` (`markdown_mode_agent` for Markdown mode), as the React harness points its sub-pages at its own `/api/copilotkit`.

## Build-only (`vue-tsc` / `vite build`)
- `vue-tsc --noEmit -p tsconfig.app.json` reports 58 type errors in verbatim doc code; `vite build` succeeds.

## Doc drift 2026-12-02

- Auth (`auth`, N/A) page gone (404): marked `retired`.
- Quickstart is now reached in-content only; Programmatic control is no longer linked anywhere (`reachable: none`, dropped from recording).
- Shared state: the new "Read and write the state" step prints React code (`@copilotkit/react-core/v2`) on the Vue page (likely finding; not probed).

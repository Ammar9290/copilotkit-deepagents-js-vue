# CopilotKit + Deep Agents (TypeScript) · Vue Test Suite

A navigable, working test harness for every page of the CopilotKit **Vue + Deep Agents** docs: one route per page, built from the page's own Vue snippets, kept broken where the page is broken.

**Docs synced:** 2026-11-13 (`doc-snapshot/manifest.json`) · **Packages:** `@copilotkit/vue` 1.90.2 · `@copilotkit/runtime` 1.90.2 · `deepagents` 1.17.0 · `@copilotkit/sdk-js` 1.90.2 · Playwright 1.62.1 (recorder) · **Last full recording:** 2026-11-23, 13 pass · 37 issue · 0 fail (50 pages) · Vue 3.5 · Vite 7 · **Status:** 10 ✅ · 26 ⚠️ · 11 ❌ · 5 📄 (see [§8](#8-testing-checklist--current-status))

---

## 1. Overview

CopilotKit documents a Vue frontend for each agent backend. This repo tracks <https://docs.copilotkit.ai/vue/deepagents?frontend=vue&backend=deepagents>. Every page in the sidebar becomes a route here that runs what the page teaches, using its snippets **verbatim**. Where a snippet fails, it is left failing and the route says exactly how.

Each route has two faces:

- **`/<page>`**: notes. What the page demonstrates, how to drive it, every place the doc and the installed packages disagree, and the repo's own source, read off disk on each render.
- **`/<page>/demo-chat`**: the live feature, chrome-free. This is what the autorecorder films.

The React/TypeScript tab of the same docs is covered by the sibling repo `CPK-DeepAgent-ts-NEW`.

## 2. Architecture

```
Browser (Vue 3, :5210)
   │  <CopilotKitProvider runtime-url="/api/pages/<page>">   (Vite proxies /api → :8611)
   ▼
Copilot Runtime (Node, :8611)   frontend/server.ts — the Quickstart's server.ts,
   │                             mounting one CopilotRuntime per page under /api/pages/<page>
   │                             (+ the Quickstart's own at /api/copilotkit)
   ├── BuiltInAgent ───────────► OpenAI (in-process; Quickstart, Built-in Agent, Runtime pages)
   └── LangGraphAgent ─────────► LangGraph JS dev server (:8612) — backend/
                                   createDeepAgent(...) graphs, one per feature page ──► OpenAI
```

- **Frontend:** Vite + Vue 3 + TypeScript, everything from `@copilotkit/vue/v2`, styles from `@copilotkit/vue/styles.css`.
- **Runtime:** Node `http` + `createCopilotNodeListener({ cors: true })`, exactly as the Vue Quickstart sets it up.
- **Agents:** TypeScript Deep Agents (`createDeepAgent` + `copilotkitMiddleware`) on `@langchain/langgraph-cli`.

**Why one runtime per page.** Most Vue snippets render `<CopilotChat />` with no `agent-id`, which means "the agent registered as `default`". Giving each page its own runtime, whose `default` is that page's agent, lets the snippets run unchanged. The only line a demo changes is `runtime-url`, and it is marked `harness:`.

**The structural finding.** No page under `/vue/deepagents` wires a Deep Agent. The Quickstart registers `BuiltInAgent`, which its own callout says *replaces* your agent. Every other backend snippet is BuiltInAgent, a Next.js route file, or Python. The connection used here (`LangGraphAgent` → LangGraph dev server, `frontend/server/lib/deep-agent.ts`) comes from the React Deep Agents Quickstart.

## 3. Prerequisites

| Tool | Version |
|---|---|
| Node.js | 20+ (developed on 24.19) |
| npm | 10+ |
| OpenAI API key | required: every Deep Agent and every BuiltInAgent |
| Anthropic / Google keys | optional: only the Model Selection → Anthropic / Google routes |
| CopilotKit Intelligence key | optional: threads persistence and the Threads Drawer; without it those routes show what works locally |
| Chromium (Playwright 1.62.1) | for the autorecorder: `npx playwright install chromium` once. Pinned `~1.62.1`: the Chrome 159 build that ships with Playwright 1.65 crashes on headed launch on the dev machine, and the recorder must run headed |

No Python is needed. Every agent here is TypeScript.

## 4. Setup

```bash
git clone <this repo> CPK-DeepAgents-TS-Vue
cd CPK-DeepAgents-TS-Vue
npm run install:all          # frontend, backend and autorecorder
cp .env.example backend/.env
cp .env.example frontend/.env
```

Fill in both `.env` files:

| Variable | File | What it does |
|---|---|---|
| `OPENAI_API_KEY` | both | Deep Agents (backend) and BuiltInAgent (runtime) both call OpenAI |
| `OPENAI_MODEL` | backend | Model for every Deep Agent graph (default `gpt-4o`) |
| `ANTHROPIC_API_KEY`, `GOOGLE_API_KEY` | frontend | Only the matching Model Selection route |
| `CPK_INTELLIGENCE_API_KEY`, `COPILOTKIT_LICENSE_TOKEN` | frontend | Unlocks Intelligence threads and the Threads Drawer |
| `LANGGRAPH_DEPLOYMENT_URL` | frontend | Where page runtimes reach the Deep Agents (default `http://localhost:8612`) |
| `RUNTIME_PORT` | frontend | Runtime port (default `8611`) |
| `COPILOTKIT_TELEMETRY_DISABLED` | frontend | Silences the telemetry notice |

**Ports: 5210 / 8611 / 8612, not the docs' 5173 / 8200 / 8123.** This repo runs beside other CopilotKit harnesses on the same machine (another Vue harness owns 5173 and 8200, the React TS harness owns 8125, the Python one 8123). Those harnesses publish overlapping agent names, so a shared port would silently answer for the wrong project. The Quickstart's absolute `runtime-url` is the one doc line changed for this, and it is marked.

## 5. Running the project

Three terminals:

```bash
npm run dev:agent      # LangGraph dev server → "Server running at ::1:8612"
npm run dev:runtime    # Copilot Runtime      → "Copilot Runtime listening at http://localhost:8611/api/copilotkit"
                       #                        followed by one line per mounted page runtime
npm run dev            # Vite                 → "Local: http://localhost:5210/"
```

Open **<http://localhost:5210>**. The Introduction page probes the runtime and turns green when it answers.

Health checks: `curl localhost:8611/health` lists every mounted runtime. `curl localhost:8611/api/pages/sample/info` lists a page's agents.

### Recording every page (videos + statuses in one run)

```bash
npm run qa             # doctor --online (routes, doc URLs, selectors), then records every page
```

- **Videos:** `autorecorder/videos/DAJS-vue-<NN>-<Page>.webm`, in nav order.
- **Results:** `autorecorder/videos/RECORD_RESULTS.json` plus a run summary.

Each take opens the doc page, shows the relevant code in a simulated IDE, then drives the demo. Partial/Broken pages report `[ISSUE]` (exit 0); the take ends on the demo showing the defect, and the finding itself is in §8–9 and on the route's notes page. `npm run record -- --<page-id>` records one page; `npm run record:list` lists the ids.

## 6. What to expect: walkthrough

Every route's notes page has a **Try it** box with the exact prompt, what passing looks like, and what failing looks like. In short:

| Route | Try | Pass looks like |
|---|---|---|
| `/quickstart` | "Hi! What can you do?" | Streamed reply from `default` (BuiltInAgent, `openai:gpt-6-luna`) |
| `/prebuilt-components` | "What's the weather in Paris?" | Reply in Chat, Sidebar and Popup tabs |
| `/custom-look-and-feel/slots` | click "Show my open tickets" | Custom welcome screen / toolbar slots render |
| `/custom-look-and-feel/headless-ui` | "What's the weather in Tokyo?" | **Fails:** conversation blanks when the run ends |
| `/programmatic-control` | click "Run agent" | Log panel shows run events |
| `/threads-lifecycle` | Open conversation → prompt → New chat → Open conversation | Earlier conversation replays |
| `/generative-ui/components/*` | product / plan prompts | Your Vue components render in the chat (retry if a render is rejected) |
| `/generative-ui/mcp-apps` | "Draw a flowchart … in Excalidraw" | Excalidraw canvas inline |
| `/generative-ui/tool-based` | "What's the weather in Paris?" | WeatherCard inline |
| `/frontend-tools` | "Show me only sev1 incidents" | "Current filter" label changes to sev1 |
| `/shared-state/agent-readonly` | "Which workspace am I in?" | Answers "northstar", refuses to change it |
| `/human-in-the-loop` | "Schedule a meeting with Priya…" | Time-slot card; clicking resumes the run |
| `/human-in-the-loop/governed-actions` | "Apply a 25% discount to Acme Corp" | Approval card; "Approve and run" completes |
| `/built-in-agent/model-selection/openai` | "Say hi and name your model" | Reply naming the model |
| `/backend/runtime-endpoints` | demo probes | Live responses from every documented route |
| `/backend/ag-ui` | "hello agent" | Raw AG-UI event panel fills |

The full per-route expectation, including the failure signature for every broken page, is on each notes page.

## 7. How the code maps to the docs

- **Verbatim snippets** live beside each route's `Demo.vue` under the names the page gives them (`App.vue`, `components/…`, `src/…`).
- **Snippets that cannot load** (they fail to compile or reference undefined names) are kept verbatim too: in files the runtime loader skips (`_*.doc.ts`), or loaded through `server/lib/doc-glue.ts`, which reports the load error on the demo instead of crashing the server.
- **Harness glue** is any line marked `harness:`, and every route lists it as a finding.
- **Python-only backends** are written in TypeScript to the shape the Python describes. Those routes carry a "No TS backend on page" badge. "No Vue code on page" marks pages whose frontend is React-only.

## 8. Testing checklist / current status

Source of truth: `frontend/src/lib/nav-config.ts` (also rendered at `/status`).

**Getting Started**

| Doc page | Route | Status | Notes |
|---|---|---|---|
| [Introduction](https://docs.copilotkit.ai/vue/deepagents) | `/` | 📄 Reference |  |
| [Quickstart](https://docs.copilotkit.ai/vue/deepagents/quickstart) | `/quickstart` | ✅ Working | Verified 2026-11-13: CopilotChat streams a reply from the verbatim BuiltInAgent (openai:gpt-6-luna) runtime. No Deep Agent is involved — the page never wires one. |

**Basics**

| Doc page | Route | Status | Notes |
|---|---|---|---|
| [Prebuilt Components](https://docs.copilotkit.ai/vue/deepagents/prebuilt-components) | `/prebuilt-components` | ⚠️ Partial | Chat, Sidebar and Popup work as printed (agent my-agent). The 'Starter suggestions' section prints no code, and the chat-controls feedback snippet throws `analytics is not defined` on 👍. |

**Custom Look and Feel**

| Doc page | Route | Status | Notes |
|---|---|---|---|
| [Slots](https://docs.copilotkit.ai/vue/deepagents/custom-look-and-feel/slots) | `/custom-look-and-feel/slots` | ⚠️ Partial | The welcome-screen, toolbar-items, Tailwind, props-override and labels snippets work. The disclaimer slot never renders and leaves Send disabled, CustomMessageView/CustomToolbarAction are undefined, and the three-levels fragment crashes. |
| [Fully Headless UI](https://docs.copilotkit.ai/vue/deepagents/custom-look-and-feel/headless-ui) | `/custom-look-and-feel/headless-ui` | ❌ Broken | Inside the CopilotChatConfigurationProvider the page prescribes, HeadlessChat and RenderedMessages go blank as soon as each run finishes (reproduced 3×). Without that provider the conversation stays. |
| [Programmatic Control](https://docs.copilotkit.ai/vue/deepagents/programmatic-control) | `/programmatic-control` | ⚠️ Partial | AgentTrigger runs the `sales` agent and the subscribe callbacks fire, but the page's App renders only Run/Stop, so nothing is visible without a harness log panel. The page's setup section is marked 'not bundled for deepagents'. |
| [Inspector](https://docs.copilotkit.ai/vue/deepagents/inspector) | `/inspector` | 📄 Reference | No Vue code block (React TSX plus a console snippet). In a Vue app the Inspector mounts by default and `:enable-inspector="false"` removes it; Rich Threads/Learning are locked without Intelligence. |

**Threads**

| Doc page | Route | Status | Notes |
|---|---|---|---|
| [Threads](https://docs.copilotkit.ai/vue/deepagents/AG-UI-Streams) | `/threads` | 📄 Reference | /vue/deepagents/threads 308-redirects to AG-UI Streams, which has only a coding-agent prompt and CLI commands. The demo probes what the runtime offers without Intelligence: /threads returns 403 until identifyUser is set; mutations return 422. |
| [Threads Drawer](https://docs.copilotkit.ai/vue/deepagents/prebuilt-components/copilot-threads-drawer) | `/prebuilt-components/copilot-threads-drawer` | ❌ Broken | The drawer stays on 'Loading threads…' forever although GET /threads returns 200 with rows, and the chat in the page's App.vue resets to its welcome screen when the run ends. |
| [Headless Threads](https://docs.copilotkit.ai/vue/deepagents/headless-threads) | `/headless-threads` | ⚠️ Partial | ThreadSidebar lists the thread after a reload and clicking it replays history. Rename/Archive/Delete throw 'Thread mutations are not available', the pagination snippet throws `useThreads is not defined`, and the page's server.ts does not compile. |
| [Thread History Lifecycle](https://docs.copilotkit.ai/vue/deepagents/threads-lifecycle) | `/threads-lifecycle` | ⚠️ Partial | ThreadControls (Open conversation / New chat) works and InMemoryAgentRunner replays the thread, even after a reload. RestoreHistory.vue and the other snippets use undefined names (myApi, config, agent, copilotkit…). |

**Generative UI**

| Doc page | Route | Status | Notes |
|---|---|---|---|
| [Generative UI](https://docs.copilotkit.ai/vue/deepagents/generative-ui) | `/generative-ui` | 📄 Reference | An overview link list with no code. Two links leave the Vue section for React pages, and 'Your Components' returns 404. |
| [Components and surfaces](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components) | `/generative-ui/components` | ❌ Broken | The page's TanStack BuiltInAgent runtime, run verbatim, fails every run with RUN_ERROR "chat() needs a threadId" (@tanstack/ai 1.4.0). Adding threadId: input.threadId fixes it in a scratch copy. |
| [Surfaces](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/surfaces) | `/generative-ui/components/surfaces` | ⚠️ Partial | FeaturedProducts swaps its fallback row for the agent's grid and restores it after deleteSurface. It runs only with product.ts and ProductRow.vue, which the harness wrote because no page prints them. |
| [Catalogs](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/catalogs) | `/generative-ui/components/catalogs` | ✅ Working | The verbatim ProductGrid, ProductCard and shop-ui render a product grid in the chat. exportA2UICatalog fails to type-check on a Vue catalog (TS2345) but runs. |
| [Standard Catalog](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/standard-catalog) | `/generative-ui/components/standard-catalog` | ⚠️ Partial | standardUI and the MyCard override render, but the page's Vue setup installs no chart plugin, so the 'Chart works out of the box' claim shows a data table. |
| [State and actions](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/state-and-actions) | `/generative-ui/components/state-and-actions` | ⚠️ Partial | Add to cart runs useGenerativeUIFunction and updates app state. The printed ProductCard.vue never reads the bound inCart prop, and shop-ui.ts is printed twice with different contents. |
| [Theming](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/theming) | `/generative-ui/components/theming` | ✅ Working | The theme turns the Button amber and holds in dark mode via the `dark` class. The typo key is a type error, as the page says it should be. |
| [Transports](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/transports) | `/generative-ui/components/transports` | ✅ Working | The tool transport, the markdown transport and agentIds scoping each behave as described. The runtime snippet is a Next.js route file with `agent` undefined. |
| [Markdown Mode](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/markdown-mode) | `/generative-ui/components/markdown-mode` | ✅ Working | The verbatim App.vue with the markdown transport renders a slider-and-price block inside the reply from a tool-less Deep Agent. |
| [Adopt from A2UI](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/from-a2ui) | `/generative-ui/components/from-a2ui` | ⚠️ Partial | The After catalog renders Airport/Arrow/Airport only after adding the z, Airport and Arrow imports the snippet omits. The React a2ui-renderer sections and the Vue Before path are not runnable. |
| [A2UI](https://docs.copilotkit.ai/vue/deepagents/generative-ui/a2ui) | `/generative-ui/a2ui` | ⚠️ Partial | The printed runtime snippet does not compile (declares `const runtime` twice, never defines `myAgent`) and the page has no Vue code; the second form plus glue renders A2UI surfaces through the dynamic agent. |
| [Fixed Schema A2UI](https://docs.copilotkit.ai/vue/deepagents/generative-ui/a2ui/fixed-schema) | `/generative-ui/a2ui/fixed-schema` | ⚠️ Partial | Flight cards render, but only with a harness-written flight_schema.json (never printed) and stand-ins for the Python-only a2ui helpers (@copilotkit/sdk-js 1.87.0 has no a2ui export). |
| [Dynamic Schema A2UI](https://docs.copilotkit.ai/vue/deepagents/generative-ui/a2ui/dynamic-schema) | `/generative-ui/a2ui/dynamic-schema` | ⚠️ Partial | The runtime plus a TS reading of the Python agent render progressive surfaces, but the only frontend code is a React line with `myCatalog` undefined. |
| [JSON Render](https://docs.copilotkit.ai/vue/deepagents/generative-ui/json-render) | `/generative-ui/json-render` | ❌ Broken | All four frontend files are React (@json-render/react); a Vue chat shows the agent's spec as raw JSON text. |
| [Hashbrown](https://docs.copilotkit.ai/vue/deepagents/generative-ui/hashbrown) | `/generative-ui/hashbrown` | ❌ Broken | All frontend files are React (@hashbrownai/react beta); a Vue chat shows the agent's { ui: [...] } envelope as raw JSON text. |
| [MCP Apps](https://docs.copilotkit.ai/vue/deepagents/generative-ui/mcp-apps) | `/generative-ui/mcp-apps` | ✅ Working | The page's App.vue and runtime, with its placeholder server URL filled in as Excalidraw's /mcp endpoint, render an Excalidraw canvas inline with no frontend wiring. |
| [Open Generative UI](https://docs.copilotkit.ai/vue/deepagents/generative-ui/open-generative-ui) | `/generative-ui/open-generative-ui` | ⚠️ Partial | The runtime fragment and sandbox-functions.ts work (greeting card renders, notifyHost fires), but the page's frontend is React-only, so the Vue mount is harness-written. |
| [Tool Rendering](https://docs.copilotkit.ai/vue/deepagents/generative-ui/tool-rendering) | `/generative-ui/tool-rendering` | ⚠️ Partial | The Vue renderer reads parameters.city but the page's own backend tool takes `location`, so the card's city heading is blank and only the raw result shows. |
| [State Rendering](https://docs.copilotkit.ai/vue/deepagents/generative-ui/state-rendering) | `/generative-ui/state-rendering` | ❌ Broken | The page's TS Deep Agent streams `searches` correctly (190 STATE_SNAPSHOTs, all items marked done), but the page's Vue ResearchProgress.vue reads status/draft/completed/total, which nothing writes — it stays on Idle for the whole run. The step that does render `searches` is React-only. |
| [Component as tool](https://docs.copilotkit.ai/vue/deepagents/generative-ui/tool-based) | `/generative-ui/tool-based` | ✅ Working | The page's useComponent show_weather code runs unchanged (only the runtime URL differs) and type-checks; the WeatherCard renders inline. |

**App Control**

| Doc page | Route | Status | Notes |
|---|---|---|---|
| [Frontend Tools](https://docs.copilotkit.ai/vue/deepagents/frontend-tools) | `/frontend-tools` | ✅ Working | Verified: 'Show me only sev1 incidents' makes the agent call the browser tool filter_incidents and the 'Current filter' label changes to sev1. The page prints no backend; the Deep Agent is harness-written. |

**Shared State**

| Doc page | Route | Status | Notes |
|---|---|---|---|
| [Shared State](https://docs.copilotkit.ai/vue/deepagents/shared-state) | `/shared-state` | ⚠️ Partial | Agent-written notes render and setState(tone) reaches the thread, but two different snippets are both titled SharedWorkspace.vue, and the agent only sees the tone through a harness wrapModelCall (without it: NOT VISIBLE). |
| [Render agent state in your app](https://docs.copilotkit.ai/vue/deepagents/shared-state/rendering-in-app) | `/shared-state/rendering-in-app` | ⚠️ Partial | The canvas follows update_canvas live, but `done` is only an unstyled data-done attribute and the page's toggleItem write-back is never wired to anything. |
| [Agent Read-Only Context](https://docs.copilotkit.ai/vue/deepagents/shared-state/agent-readonly) | `/shared-state/agent-readonly` | ✅ Working | The agent answers 'northstar' from the useAgentContext value and declines to change it; no console errors. |

**Human In The Loop**

| Doc page | Route | Status | Notes |
|---|---|---|---|
| [HITL Overview](https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop) | `/human-in-the-loop` | ⚠️ Partial | useHumanInTheLoop works end to end, but the TimePickerCard.vue it imports is never shown (harness-written), `render:` fails vue-tsc, and the useInterrupt link 404s. |
| [Governed Action Approval UI](https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop/governed-actions) | `/human-in-the-loop/governed-actions` | ⚠️ Partial | Only require_approval on the useHumanInTheLoop path works. The useInterrupt card never renders (interrupt.metadata.action is never populated), and automatic allow/deny respond() leaves the run stalled. |

**Built-in agent**

| Doc page | Route | Status | Notes |
|---|---|---|---|
| [Built-in agent](https://docs.copilotkit.ai/vue/deepagents/built-in-agent) | `/built-in-agent` | 📄 Reference | A placeholder page with a published TODO and no code. The demo is a harness BuiltInAgent({model,tools,prompt}) with a getServerTime tool, and it works. |
| [Server Tools](https://docs.copilotkit.ai/server-tools) | `/built-in-agent/server-tools` | ⚠️ Partial | The first snippet (getWeather, maxSteps 2) works end to end. The other 4 have no imports and fail to load (defineTool / BuiltInAgent is not defined), and they call undefined search/db/searchFlights. |
| [MCP servers](https://docs.copilotkit.ai/mcp-servers) | `/built-in-agent/mcp-servers` | ❌ Broken | Every MCP URL is an example.com placeholder, so mcpServers agents answer with zero MCP tools (the failure is logged only on the server). The mcpClients snippets fail to load or fail at run (isTokenExpired is not defined). |
| [Advanced Configuration](https://docs.copilotkit.ai/advanced-configuration) | `/built-in-agent/advanced-configuration` | ⚠️ Partial | 7 of 9 snippets run, but `prompt` listed in overridableProperties is never read from forwardedProps (verified), multi-step fails to load (searchDocs undefined), and the Anthropic variant has no key. On runtime 1.90.0 the system-prompt snippet often ends after a built-in AGUISendStateSnapshot tool call with no text reply. |
| [Model Selection](https://docs.copilotkit.ai/model-selection) | `/built-in-agent/model-selection` | ⚠️ Partial | OpenAI model strings work. Every AI SDK model instance (createOpenAI / provider.chat / OpenRouter) fails with 'Unsupported model version v4' on the current @ai-sdk/openai 4.x, and the Azure snippet never imports BuiltInAgent. |
| [OpenAI](https://docs.copilotkit.ai/model-selection#openai) | `/built-in-agent/model-selection/openai` | ✅ Working | openai:gpt-6-luna streams a reply over openai.responses (only import/export glue added). |
| [Anthropic](https://docs.copilotkit.ai/model-selection#anthropic) | `/built-in-agent/model-selection/anthropic` | ❌ Broken | No ANTHROPIC_API_KEY in this environment, so every run ends with RUN_ERROR 'Anthropic API key is missing'. The Vue CopilotChat shows nothing on that error. |
| [Google](https://docs.copilotkit.ai/model-selection#google) | `/built-in-agent/model-selection/google` | ❌ Broken | No Google key here, so every run ends with RUN_ERROR. The error names GOOGLE_GENERATIVE_AI_API_KEY, while the page and runtime use GOOGLE_API_KEY. |

**Runtime**

| Doc page | Route | Status | Notes |
|---|---|---|---|
| [Copilot Runtime](https://docs.copilotkit.ai/vue/deepagents/backend/copilot-runtime) | `/backend/copilot-runtime` | ❌ Broken | As printed, the runtime registers no agents (connect returns 404 Agent not found), the default-agent/forwardHeaders snippets fail with 'CopilotRuntime is not defined', and App.vue renders nothing (<YourApp/> undefined). |
| [Runtime HTTP endpoints](https://docs.copilotkit.ai/vue/deepagents/backend/runtime-endpoints) | `/backend/runtime-endpoints` | ⚠️ Partial | Probed live, every listed route behaves as documented except GET /threads and POST /threads/clear, which return 403 thread_access_not_configured instead of a list / 204. |
| [Use any model router](https://docs.copilotkit.ai/vue/deepagents/backend/custom-agent) | `/backend/custom-agent` | ⚠️ Partial | All 3 Quick Start files fail to load (createCopilotEndpoint is never imported). The AI SDK tools and Custom examples work; the TanStack examples fail ('chat() needs a threadId') and AI SDK context/state is rejected by ai 7. |
| [AgentRunner and persistence](https://docs.copilotkit.ai/vue/deepagents/backend/agent-runner) | `/backend/agent-runner` | ⚠️ Partial | In-memory loss on restart and the throw-vs-supersede concurrency behaviour are verified, but SqliteAgentRunner cannot load (better-sqlite3 is not installed), so durable persistence is unproven. |
| [Connect AG-UI agents](https://docs.copilotkit.ai/vue/deepagents/backend/ag-ui) | `/backend/ag-ui` | ⚠️ Partial | The page's Vue code blocks are blank. The linked custom AG-UI agent classes work and the raw event panel shows every protocol event, but the registration route.ts fails on the '@/lib' alias. |
| [Authentication](https://docs.copilotkit.ai/vue/deepagents/auth) | `/auth` | ⚠️ Partial | The frontend snippet is React and the agent side is Python only. The page's onRequest/onBeforeHandler hooks work (401 / 403 / Authorization forwarded) with harness stubs, but the handler fails tsc ('user' is possibly 'null' twice). |

**Multi-agent**

| Doc page | Route | Status | Notes |
|---|---|---|---|
| [SubAgents](https://docs.copilotkit.ai/vue/deepagents/multi-agent/subagents) | `/multi-agent/subagents` | ❌ Broken | The page's 'live delegation log' section has no Vue code and its backend is Python only. The TS translation records delegations in state, and the log doubles on the next turn, as the page's own callout warns. |


## 9. Known issues / doc-vs-implementation discrepancies

Each route's notes page lists its findings in full, with error text and versions. The ones that affect the most readers:

**Whole doc set**
1. **No Deep Agent anywhere** under `/vue/deepagents`. The Quickstart wires `BuiltInAgent`, and every backend snippet is BuiltInAgent, Next.js route files, or Python. A reader who picked Deep Agents never connects one.
2. **Broken `/vue/deepagents/vue/...` links** (doubled `/vue`, 404) on Quickstart, Prebuilt Components, Shared State, HITL, Tool-based, Slots, Headless UI and Threads Drawer.
3. **React or Python where a Vue reader needs code.** JSON Render, Hashbrown, Open Generative UI, Inspector, Auth and the A2UI pages print React frontends. Shared State, Tool Rendering, the A2UI pages, SubAgents and Auth print Python-only backends.
4. **Next.js runtime files on Vue pages** (`app/api/copilotkit/route.ts`) on Copilot Runtime, Transports, A2UI and others, although the Vue Quickstart's runtime is a Node server.
5. **Built-in Agent guides are not under `/vue/deepagents`.** Server Tools, MCP servers, Advanced Configuration and Model Selection 404 there. `/vue/deepagents/built-in-agent` is a placeholder whose published markdown still contains `{/* TODO: Placeholder … */}`.
6. **Snippets that reference code no page shows:** `TimePickerCard.vue`, `product.ts`, `ProductRow.vue`, `flight_schema.json`, `useCartStore`, `analytics`, `myApi`, `CustomMessageView`, `executeSideEffect`, `myAgent`.

**Version drift (re-checked 2026-11-23 on CopilotKit 1.90.0 / deepagents 1.17.0; first seen on 1.87.0)**
- `@tanstack/ai` 1.4.0 → 1.8.0 (still) requires `threadId` in `chat()`. The TanStack runtime on *Components and surfaces* and *Use any model router* fails every run with `chat() needs a threadId`.
- `@ai-sdk/openai` 4.x model instances are rejected by the runtime ("Unsupported model version v4"). Only the `@ai-v6` tag on *Model Selection* hints at this.
- `@copilotkit/runtime` 1.90.0 still nests `@ag-ui/client` 1.0.2, while the top level has 1.0.5. Runtime behaviour is fine, but `LangGraphAgent`/`HttpAgent` fail to type-check as `AbstractAgent` (TS2769). *Write your own AG-UI agent* tells you to install `@ag-ui/client@1.0.2`.

**Behaviour that contradicts the page (verified)**
- *Fully Headless UI*: inside the prescribed `CopilotChatConfigurationProvider`, the conversation blanks when each run ends.
- *Threads Drawer*: stays on "Loading threads…" although `GET /threads` returns rows.
- *Governed Actions*: the `useInterrupt` card never renders (`interrupt.metadata.action` is never populated), and automatic allow/deny `respond()` stalls the run.
- *Advanced Configuration*: `prompt` in `overridableProperties` is ignored. A `model` override is honoured. On runtime 1.90.0 the system-prompt snippet ("Always check the knowledge base", no such tool) often ends after a built-in `AGUISendStateSnapshot` tool call with no text reply; on 1.87.0 it answered.
- *Tool Rendering*: the Vue card reads `parameters.city`, but the page's own backend tool takes `location`.
- *Shared State*: "the agent reads it back on its next turn" is false without extra code. Measured: the reply was "NOT VISIBLE".
- *State Rendering*: the Vue component reads `status`/`draft`/`completed`/`total`; the page's Deep Agent writes only `searches`. The component stays on "Idle" for the whole run. The page also opens by saying Deep Agents is not supported, then prints a working Deep Agent.
- *A2UI Fixed vs Dynamic*: they disagree on what `injectA2UITool: false` does.
- *Runtime HTTP endpoints*: `GET /threads` / `POST /threads/clear` return 403 `thread_access_not_configured`. The `identifyUser` option that unlocks them is never mentioned.

## 10. Troubleshooting

From the docs' own troubleshooting notes, translated into this repo's actual symptoms:

| Symptom | Cause / fix |
|---|---|
| Chat renders unstyled | `@copilotkit/vue/styles.css` import missing from `frontend/src/main.ts` |
| No reply, `/info` fails | Runtime not running (`npm run dev:runtime`) or `OPENAI_API_KEY` missing from `frontend/.env` |
| `Failed to create thread … Invalid uuid` | A raw curl test used a non-UUID `threadId`; LangGraph requires UUIDs (the browser sends them) |
| Deep Agent route says "Agent … not found" or HTTP 500 for a few seconds | The runtime restarted (`tsx watch`); retry |
| CORS error in the browser | Use the proxied `/api/...` URL, or keep `cors: true` on the listener |
| A new `server/runtimes/*.ts` isn't mounted | `tsx watch` doesn't see new files: `touch frontend/server.ts` |
| Port already in use | Another harness is on 5173/8200/8125; this repo uses 5210/8611/8612 |
| A generative-UI render is silently missing | The model's render was rejected (unknown prop/component); ask again. `render_ui` is a frontend tool, so the run ends with no text |
| Anthropic / Google route: RUN_ERROR, empty chat | No key for that provider; the Vue `CopilotChat` shows nothing on RUN_ERROR |
| Inspector covers other demos | Its open state persists per origin; close it on `/inspector/demo-chat` |

## 11. Project structure

```
CPK-DeepAgents-TS-Vue/
├── CLAUDE.md / project-context.md      process + goal
├── docs/IMPLEMENTING_A_PAGE.md         how a route is built (read before adding one)
├── doc-snapshot/                       markdown of every tracked page + manifest (sha256, 404s)
├── frontend/
│   ├── server.ts                       Copilot Runtime :8611, mounts server/runtimes/*
│   ├── server/lib/deep-agent.ts        LangGraphAgent → :8612 (the Deep Agent connection)
│   ├── server/lib/page-runtime.ts      definePageRuntime({ basePath, runtime | listener })
│   ├── server/runtimes/<page>.ts       one runtime per doc page
│   ├── server/pages/<page>/            verbatim runtime-side snippets
│   ├── vite.config.ts                  /api proxy + /__source (source panels)
│   └── src/
│       ├── lib/nav-config.ts           routes, doc URLs, statuses — single source of truth
│       ├── components/                 shell: NavSidebar, RouteNotes, DemoFrame, SourceCode…
│       ├── router.ts                   file-based: routes/<path>/{Notes,Demo}.vue
│       └── routes/<path>/              Notes.vue, Demo.vue, the doc's own files
├── backend/
│   ├── langgraph.json                  17 graph ids
│   └── src/*.ts                        createDeepAgent graphs (one per feature page)
├── autorecorder/                       Playwright recorder; core/ unchanged from the React repo
│   ├── config/{project,pages,selectors}.config.ts
│   ├── actions/vue.actions.ts          vueTake(): tab → prompt/button → click → issue note
│   └── videos/                         output
└── scripts/shot.mjs                    screenshot + console-error check for any route
```

## 12. References

All pages under <https://docs.copilotkit.ai/vue/deepagents>, plus the doc-root Built-in Agent guides:

- **Getting Started:** [Introduction / Quickstart](https://docs.copilotkit.ai/vue/deepagents/quickstart)
- **Basics:** [Prebuilt Components](https://docs.copilotkit.ai/vue/deepagents/prebuilt-components)
- **Custom Look and Feel:** [Slots](https://docs.copilotkit.ai/vue/deepagents/custom-look-and-feel/slots) · [Fully Headless UI](https://docs.copilotkit.ai/vue/deepagents/custom-look-and-feel/headless-ui) · [Programmatic Control](https://docs.copilotkit.ai/vue/deepagents/programmatic-control) · [Inspector](https://docs.copilotkit.ai/vue/deepagents/inspector)
- **Threads:** [AG-UI Streams (/threads)](https://docs.copilotkit.ai/vue/deepagents/AG-UI-Streams) · [Threads Drawer](https://docs.copilotkit.ai/vue/deepagents/prebuilt-components/copilot-threads-drawer) · [Headless Threads](https://docs.copilotkit.ai/vue/deepagents/headless-threads) · [Thread History Lifecycle](https://docs.copilotkit.ai/vue/deepagents/threads-lifecycle)
- **Generative UI:** [Overview](https://docs.copilotkit.ai/vue/deepagents/generative-ui) · Declarative: [Components and surfaces](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components), [Surfaces](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/surfaces), [Catalogs](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/catalogs), [Standard Catalog](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/standard-catalog), [State and actions](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/state-and-actions), [Theming](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/theming), [Transports](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/transports), [Markdown Mode](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/markdown-mode), [Adopt from A2UI](https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/from-a2ui) · A2UI: [Overview](https://docs.copilotkit.ai/vue/deepagents/generative-ui/a2ui), [Fixed Schema](https://docs.copilotkit.ai/vue/deepagents/generative-ui/a2ui/fixed-schema), [Dynamic Schema](https://docs.copilotkit.ai/vue/deepagents/generative-ui/a2ui/dynamic-schema), [JSON Render](https://docs.copilotkit.ai/vue/deepagents/generative-ui/json-render), [Hashbrown](https://docs.copilotkit.ai/vue/deepagents/generative-ui/hashbrown) · Open-Ended: [MCP Apps](https://docs.copilotkit.ai/vue/deepagents/generative-ui/mcp-apps), [Open Generative UI](https://docs.copilotkit.ai/vue/deepagents/generative-ui/open-generative-ui), [Tool Rendering](https://docs.copilotkit.ai/vue/deepagents/generative-ui/tool-rendering), [State Rendering](https://docs.copilotkit.ai/vue/deepagents/generative-ui/state-rendering), [Component as tool](https://docs.copilotkit.ai/vue/deepagents/generative-ui/tool-based)
- **App Control:** [Frontend Tools](https://docs.copilotkit.ai/vue/deepagents/frontend-tools)
- **Shared State:** [Shared State](https://docs.copilotkit.ai/vue/deepagents/shared-state) · [Render agent state in your app](https://docs.copilotkit.ai/vue/deepagents/shared-state/rendering-in-app) · [Agent Read-Only Context](https://docs.copilotkit.ai/vue/deepagents/shared-state/agent-readonly)
- **Human In The Loop:** [HITL Overview](https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop) · [Governed Action Approval UI](https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop/governed-actions)
- **Built-in agent:** [Built-in agent](https://docs.copilotkit.ai/vue/deepagents/built-in-agent) · [Server Tools](https://docs.copilotkit.ai/server-tools) · [MCP servers](https://docs.copilotkit.ai/mcp-servers) · [Advanced Configuration](https://docs.copilotkit.ai/advanced-configuration) · [Model Selection (OpenAI / Anthropic / Google)](https://docs.copilotkit.ai/model-selection)
- **Runtime:** [Copilot Runtime](https://docs.copilotkit.ai/vue/deepagents/backend/copilot-runtime) · [Runtime HTTP endpoints](https://docs.copilotkit.ai/vue/deepagents/backend/runtime-endpoints) · [Use any model router](https://docs.copilotkit.ai/vue/deepagents/backend/custom-agent) · [AgentRunner and persistence](https://docs.copilotkit.ai/vue/deepagents/backend/agent-runner) · [Connect AG-UI agents](https://docs.copilotkit.ai/vue/deepagents/backend/ag-ui) · [Authentication](https://docs.copilotkit.ai/vue/deepagents/auth)
- **Multi-agent:** [SubAgents](https://docs.copilotkit.ai/vue/deepagents/multi-agent/subagents)

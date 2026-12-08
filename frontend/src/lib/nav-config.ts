/**
 * The nav, every route header, the status page, the recorder's page list and
 * the README status table all describe a doc page from here — once.
 *
 * Route paths mirror the doc URLs under docs.copilotkit.ai/vue/deepagents.
 * Groups and `section`s follow the page list this repo was asked to cover, in
 * that order. Pages that are not served under /vue/deepagents (the Built-in
 * Agent guides live at the framework-neutral doc root) say so in `docPath`.
 *
 * `agentId` is the runtime agents-map key a route's demo drives — registered in
 * `frontend/server/agents/*.ts`. Routes without one are reference-only.
 */

export const DOCS_ORIGIN = "https://docs.copilotkit.ai";
export const DOCS_ROOT = `${DOCS_ORIGIN}/vue/deepagents`;

export type RouteStatus = "working" | "partial" | "reference" | "broken" | "not-started";

export interface RouteMeta {
  path: string;
  title: string;
  /** Path under docs.copilotkit.ai, including any anchor the page needs. */
  docPath: string;
  summary: string;
  status: RouteStatus;
  statusNote?: string;
  /** Sub-heading inside the group, mirroring a doc sidebar folder. */
  section?: string;
  /** Owns a chrome-free live surface at `<path>/demo-chat`. */
  hasDemo?: boolean;
  /** Runtime agents-map key the demo addresses. */
  agentId?: string;
  /** The page prints no Vue code at all (React/Angular/Python only). */
  noVueCode?: boolean;
  /** The page prints no TypeScript backend (Python only, or none). */
  noTsBackend?: boolean;
}

export interface NavGroup {
  title: string;
  routes: RouteMeta[];
}

export const NAV: NavGroup[] = [
  {
    title: "Getting Started",
    routes: [
      {
        path: "/",
        title: "Introduction",
        docPath: "/vue/deepagents",
        summary: "What this harness covers, how the three processes fit together, and the live agent roster.",
        status: "reference",
      },
      {
        path: "/quickstart",
        hasDemo: true,
        agentId: "default",
        title: "Quickstart",
        docPath: "/vue/deepagents/quickstart",
        summary:
          "CopilotKitProvider + CopilotChat against a Node Copilot Runtime (:8611 here, :8200 on the page) — the plumbing every other route stands on.",
        status: "working",
        statusNote:
          "Verified 2026-11-13: CopilotChat streams a reply from the verbatim BuiltInAgent (openai:gpt-6-luna) runtime. No Deep Agent is involved — the page never wires one.",
      },
    ],
  },
  {
    title: "Basics",
    routes: [
      {
        path: "/prebuilt-components",
        hasDemo: true,
        title: "Prebuilt Components",
        docPath: "/vue/deepagents/prebuilt-components",
        summary: "CopilotChat, CopilotSidebar and CopilotPopup side by side, with starter suggestions.",
        status: "partial",
        statusNote:
          "Chat, Sidebar and Popup work as printed (agent my-agent). The 'Starter suggestions' section prints no code, and the chat-controls feedback snippet throws `analytics is not defined` on 👍.",
        noTsBackend: true,
      },
    ],
  },
  {
    title: "Custom Look and Feel",
    routes: [
      {
        path: "/custom-look-and-feel/slots",
        hasDemo: true,
        title: "Slots",
        docPath: "/vue/deepagents/custom-look-and-feel/slots",
        summary: "Replacing chat sub-components through Vue named and scoped slots.",
        status: "partial",
        statusNote:
          "The welcome-screen, toolbar-items, Tailwind, props-override and labels snippets work. The disclaimer slot never renders and leaves Send disabled, CustomMessageView/CustomToolbarAction are undefined, and the three-levels fragment crashes.",
        noTsBackend: true,
      },
      {
        path: "/custom-look-and-feel/headless-ui",
        hasDemo: true,
        title: "Fully Headless UI",
        docPath: "/vue/deepagents/custom-look-and-feel/headless-ui",
        summary: "A chat built from useAgent / useCopilotKit with none of the prebuilt surfaces.",
        status: "broken",
        statusNote:
          "Inside the CopilotChatConfigurationProvider the page prescribes, HeadlessChat and RenderedMessages go blank as soon as each run finishes (reproduced 3×). Without that provider the conversation stays.",
        noTsBackend: true,
      },
      {
        path: "/programmatic-control",
        hasDemo: true,
        title: "Programmatic Control",
        docPath: "/vue/deepagents/programmatic-control",
        summary: "Driving agent runs from your own buttons and code instead of the chat box.",
        status: "partial",
        statusNote:
          "AgentTrigger runs the `sales` agent and the subscribe callbacks fire, but the page's App renders only Run/Stop, so nothing is visible without a harness log panel. The page's setup section is marked 'not bundled for deepagents'.",
        noTsBackend: true,
      },
      {
        path: "/inspector",
        hasDemo: true,
        title: "Inspector",
        docPath: "/vue/deepagents/inspector",
        summary: "The localhost dev Inspector: agents, AG-UI events, threads.",
        status: "reference",
        statusNote:
          "No Vue code block (React TSX plus a console snippet). In a Vue app the Inspector mounts by default and `:enable-inspector=\"false\"` removes it; Rich Threads/Learning are locked without Intelligence.",
        noVueCode: true,
        noTsBackend: true,
      },
    ],
  },
  {
    title: "Threads",
    routes: [
      {
        path: "/threads",
        hasDemo: true,
        title: "Threads",
        docPath: "/vue/deepagents/AG-UI-Streams",
        summary: "/threads permanently redirects to AG-UI Streams — persisted conversations and the thread API.",
        status: "reference",
        statusNote:
          "/vue/deepagents/threads 308-redirects to AG-UI Streams, which has only a coding-agent prompt and CLI commands. The demo probes what the runtime offers without Intelligence: /threads returns 403 until identifyUser is set; mutations return 422.",
        noVueCode: true,
        noTsBackend: true,
      },
      {
        path: "/prebuilt-components/copilot-threads-drawer",
        hasDemo: true,
        title: "Threads Drawer",
        docPath: "/vue/deepagents/prebuilt-components/copilot-threads-drawer",
        summary: "The ready-made thread switcher beside a chat surface.",
        status: "broken",
        statusNote:
          "The drawer stays on 'Loading threads…' forever although GET /threads returns 200 with rows, and the chat in the page's App.vue resets to its welcome screen when the run ends.",
        noTsBackend: true,
      },
      {
        path: "/headless-threads",
        hasDemo: true,
        title: "Headless Threads",
        docPath: "/vue/deepagents/headless-threads",
        summary: "A thread list built by hand over useThreads.",
        status: "partial",
        statusNote:
          "ThreadSidebar lists the thread after a reload and clicking it replays history. Rename/Archive/Delete throw 'Thread mutations are not available', the pagination snippet throws `useThreads is not defined`, and the page's server.ts does not compile.",
      },
      {
        path: "/threads-lifecycle",
        hasDemo: true,
        title: "Thread History Lifecycle",
        docPath: "/vue/deepagents/threads-lifecycle",
        summary: "Creating, switching, restoring and deleting threads and their history.",
        status: "partial",
        statusNote:
          "ThreadControls (Open conversation / New chat) works and InMemoryAgentRunner replays the thread, even after a reload. RestoreHistory.vue and the other snippets use undefined names (myApi, config, agent, copilotkit…).",
      },
    ],
  },
  {
    title: "Generative UI",
    routes: [
      {
        path: "/generative-ui",
        title: "Generative UI",
        docPath: "/vue/deepagents/generative-ui",
        summary: "The overview page: a link list to every generative-UI approach.",
        status: "reference",
        statusNote:
          "An overview link list with no code. Two links leave the Vue section for React pages, and 'Your Components' returns 404.",
      },
      {
        path: "/generative-ui/components",
        section: "Declarative",
        hasDemo: true,
        title: "Components and surfaces",
        // CHANGED (2026-12-08, owner's request): built from the Vue tab of the React docs page (React sidebar),
        // as its own small Vite app (genui-components/, :5211; runtime server.ts :8613).
        docPath: "/deepagents/generative-ui/components",
        summary: "The agent renders standard components (tables, charts, maps) in the chat, on the doc's own BuiltInAgent + TanStack AI runtime.",
        status: "broken",
        statusNote:
          "The Vue tab's server.ts calls TanStack chat() without a threadId; every run fails with \"chat() needs a threadId\" (FINDINGS.md #5).",
      },
      {
        path: "/generative-ui/components/surfaces",
        section: "Declarative",
        hasDemo: true,
        title: "Surfaces",
        // CHANGED (2026-12-08, owner's request): built from the Vue tab of the React docs page (React sidebar).
        docPath: "/deepagents/generative-ui/components/surfaces",
        summary: "Named areas of the page the agent can render into.",
        status: "working",
        statusNote:
          "The agent renders a ProductGrid into the featured target, replacing the fallback row. product.ts and ProductRow.vue are ADDED (the page imports them but never shows them).",
        noTsBackend: true,
      },
      {
        path: "/generative-ui/components/catalogs",
        section: "Declarative",
        hasDemo: true,
        title: "Catalogs",
        // CHANGED (2026-12-08, owner's request): built from the Vue tab of the React docs page (React sidebar).
        docPath: "/deepagents/generative-ui/components/catalogs",
        summary: "Declaring which components the agent may use, and their props schema.",
        status: "working",
        statusNote:
          "The verbatim ProductGrid, ProductCard and shop-ui render a product grid in the chat.",
        noTsBackend: true,
      },
      {
        path: "/generative-ui/components/standard-catalog",
        section: "Declarative",
        hasDemo: true,
        title: "Standard Catalog",
        // CHANGED (2026-12-08, owner's request): built from the Vue tab of the React docs page (React sidebar).
        docPath: "/deepagents/generative-ui/components/standard-catalog",
        summary: "The built-in component set, and overriding or omitting entries.",
        status: "working",
        statusNote:
          "standardUI renders a Table in the chat; the MyCard override tab uses the page's overrides catalog.",
        noTsBackend: true,
      },
      {
        path: "/generative-ui/components/state-and-actions",
        section: "Declarative",
        hasDemo: true,
        title: "State and actions",
        // CHANGED (2026-12-08, owner's request): built from the Vue tab of the React docs page (React sidebar).
        docPath: "/deepagents/generative-ui/components/state-and-actions",
        summary: "Generated components reading app state and firing actions back.",
        status: "working",
        statusNote:
          "A ProductCard renders and Add to cart runs useGenerativeUIFunction, updating the cart store.",
        noTsBackend: true,
      },
      {
        path: "/generative-ui/components/theming",
        section: "Declarative",
        hasDemo: true,
        title: "Theming",
        // CHANGED (2026-12-08, owner's request): built from the Vue tab of the React docs page (React sidebar).
        docPath: "/deepagents/generative-ui/components/theming",
        summary: "Styling generated surfaces with theme tokens.",
        status: "working",
        statusNote:
          "The theme turns the Button amber and holds in dark mode via the `dark` class.",
        noTsBackend: true,
      },
      {
        path: "/generative-ui/components/transports",
        section: "Declarative",
        hasDemo: true,
        title: "Transports",
        // CHANGED (2026-12-08, owner's request): built from the Vue tab of the React docs page (React sidebar).
        docPath: "/deepagents/generative-ui/components/transports",
        summary: "How generated UI reaches the client.",
        status: "working",
        statusNote:
          "The tool transport renders a Table; markdown transport and agentIds scoping are on the other tabs.",
        noTsBackend: true,
      },
      {
        path: "/generative-ui/components/markdown-mode",
        section: "Declarative",
        hasDemo: true,
        title: "Markdown Mode",
        // CHANGED (2026-12-08, owner's request): built from the Vue tab of the React docs page (React sidebar).
        docPath: "/deepagents/generative-ui/components/markdown-mode",
        summary: "Components embedded inside streamed markdown.",
        status: "working",
        statusNote:
          "The verbatim App.vue with the markdown transport renders a slider-and-price block inside the reply.",
        noTsBackend: true,
      },
      {
        path: "/generative-ui/components/from-a2ui",
        section: "Declarative",
        hasDemo: true,
        title: "Adopt from A2UI",
        // CHANGED (2026-12-08, owner's request): built from the Vue tab of the React docs page (React sidebar).
        docPath: "/deepagents/generative-ui/components/from-a2ui",
        summary: "Migrating an A2UI catalog to components and surfaces.",
        status: "broken",
        statusNote:
          "The Vue \"After\" catalog uses Airport, Arrow and z, never imported or defined on the page: ReferenceError: Airport is not defined (FINDINGS.md #6).",
        noTsBackend: true,
      },
      {
        path: "/generative-ui/a2ui",
        section: "A2UI",
        hasDemo: true,
        title: "A2UI",
        docPath: "/vue/deepagents/generative-ui/a2ui",
        summary: "The A2UI overview: agent-emitted declarative UI rendered by the A2UI renderer.",
        status: "partial",
        statusNote:
          "The printed runtime snippet does not compile (declares `const runtime` twice, never defines `myAgent`) and the page has no Vue code; the second form plus glue renders A2UI surfaces through the dynamic agent.",
        noVueCode: true,
        noTsBackend: true,
      },
      {
        path: "/generative-ui/a2ui/fixed-schema",
        section: "A2UI",
        hasDemo: true,
        title: "Fixed Schema A2UI",
        docPath: "/vue/deepagents/generative-ui/a2ui/fixed-schema",
        summary: "A2UI with a schema fixed ahead of time on the agent.",
        status: "partial",
        statusNote:
          "Flight cards render, but only with a harness-written flight_schema.json (never printed) and stand-ins for the Python-only a2ui helpers (@copilotkit/sdk-js 1.87.0 has no a2ui export).",
        noVueCode: true,
        noTsBackend: true,
      },
      {
        path: "/generative-ui/a2ui/dynamic-schema",
        section: "A2UI",
        hasDemo: true,
        title: "Dynamic Schema A2UI",
        docPath: "/vue/deepagents/generative-ui/a2ui/dynamic-schema",
        summary: "A2UI where the model generates the schema per response.",
        status: "partial",
        statusNote:
          "The runtime plus a TS reading of the Python agent render progressive surfaces, but the only frontend code is a React line with `myCatalog` undefined.",
        noVueCode: true,
        noTsBackend: true,
      },
      {
        path: "/generative-ui/json-render",
        section: "A2UI",
        hasDemo: true,
        title: "JSON Render",
        docPath: "/vue/deepagents/generative-ui/json-render",
        summary: "Rendering agent JSON specs through json-render.",
        status: "broken",
        statusNote:
          "All four frontend files are React (@json-render/react); a Vue chat shows the agent's spec as raw JSON text.",
        noVueCode: true,
        noTsBackend: true,
      },
      {
        path: "/generative-ui/hashbrown",
        section: "A2UI",
        hasDemo: true,
        title: "Hashbrown",
        docPath: "/vue/deepagents/generative-ui/hashbrown",
        summary: "Rendering agent output through Hashbrown.",
        status: "broken",
        statusNote:
          "All frontend files are React (@hashbrownai/react beta); a Vue chat shows the agent's { ui: [...] } envelope as raw JSON text.",
        noVueCode: true,
        noTsBackend: true,
      },
      {
        path: "/generative-ui/mcp-apps",
        section: "Open-Ended",
        hasDemo: true,
        title: "MCP Apps",
        docPath: "/vue/deepagents/generative-ui/mcp-apps",
        summary: "MCP servers that ship their own UI, rendered in the chat.",
        status: "working",
        statusNote:
          "The page's App.vue and runtime, with its placeholder server URL filled in as Excalidraw's /mcp endpoint, render an Excalidraw canvas inline with no frontend wiring.",
      },
      {
        path: "/generative-ui/open-generative-ui",
        section: "Open-Ended",
        hasDemo: true,
        title: "Open Generative UI",
        docPath: "/vue/deepagents/generative-ui/open-generative-ui",
        summary: "The agent writes arbitrary HTML/JS rendered in a sandbox.",
        status: "partial",
        statusNote:
          "The runtime fragment and sandbox-functions.ts work (greeting card renders, notifyHost fires), but the page's frontend is React-only, so the Vue mount is harness-written.",
        noVueCode: true,
      },
      {
        path: "/generative-ui/tool-rendering",
        section: "Open-Ended",
        hasDemo: true,
        title: "Tool Rendering",
        docPath: "/vue/deepagents/generative-ui/tool-rendering",
        summary: "Rendering backend tool calls as UI in the chat.",
        status: "partial",
        statusNote:
          "The Vue renderer reads parameters.city but the page's own backend tool takes `location`, so the card's city heading is blank and only the raw result shows.",
        noTsBackend: true,
      },
      {
        path: "/generative-ui/state-rendering",
        section: "Open-Ended",
        hasDemo: true,
        agentId: "researcher",
        title: "State Rendering",
        docPath: "/vue/deepagents/generative-ui/state-rendering",
        summary: "Rendering the agent's live state (progress, drafts) in your own Vue component.",
        status: "broken",
        statusNote:
          "The page's TS Deep Agent streams `searches` correctly (190 STATE_SNAPSHOTs, all items marked done), but the page's Vue ResearchProgress.vue reads status/draft/completed/total, which nothing writes — it stays on 'Idle' for the whole run. The step that does render `searches` is React-only.",
        noVueCode: false,
      },
      {
        path: "/generative-ui/tool-based",
        section: "Open-Ended",
        hasDemo: true,
        title: "Component as tool",
        docPath: "/vue/deepagents/generative-ui/tool-based",
        summary: "A frontend component exposed to the agent as a callable tool.",
        status: "working",
        statusNote:
          "The page's useComponent show_weather code runs unchanged (only the runtime URL differs) and type-checks; the WeatherCard renders inline.",
        noTsBackend: true,
      },
    ],
  },
  {
    title: "App Control",
    routes: [
      {
        path: "/frontend-tools",
        hasDemo: true,
        title: "Frontend Tools",
        docPath: "/vue/deepagents/frontend-tools",
        summary: "A tool whose handler runs in the browser and changes the app.",
        status: "working",
        statusNote:
          "Verified: 'Show me only sev1 incidents' makes the agent call the browser tool filter_incidents and the 'Current filter' label changes to sev1. The page prints no backend; the Deep Agent is harness-written.",
        noTsBackend: true,
      },
      {
        // ADDED: WebMCP (tracked page, route added 2026-12-02)
        path: "/webmcp",
        hasDemo: true,
        title: "WebMCP",
        docPath: "/vue/deepagents/webmcp",
        summary: "A frontend tool mirrored onto document.modelContext for browser agents.",
        status: "not-started",
        statusNote: "Status from assignment.json (N/A); route added, not probed.",
        noTsBackend: true,
      },
    ],
  },
  {
    title: "Shared State",
    routes: [
      {
        path: "/shared-state",
        hasDemo: true,
        title: "Shared State",
        docPath: "/vue/deepagents/shared-state",
        summary: "Agent and app reading and writing one state object.",
        status: "partial",
        statusNote:
          "Agent-written notes render and setState(tone) reaches the thread, but two different snippets are both titled SharedWorkspace.vue, and the agent only sees the tone through a harness wrapModelCall (without it: NOT VISIBLE).",
        noTsBackend: true,
      },
      {
        path: "/shared-state/rendering-in-app",
        hasDemo: true,
        title: "Render agent state in your app",
        docPath: "/vue/deepagents/shared-state/rendering-in-app",
        summary: "Showing the agent's live state outside the chat.",
        status: "partial",
        statusNote:
          "The canvas follows the agent's state (data-done flips to true in the DOM), but `done` is invisible, and the page's toggleItem write-back is a loose snippet wired to nothing that doesn't compile on its own (`agent` undefined).",
        noTsBackend: true,
      },
      {
        path: "/shared-state/streaming",
        hasDemo: true,
        agentId: "writer",
        title: "State Streaming",
        docPath: "/vue/deepagents/shared-state/streaming",
        summary: "Streaming a tool argument into agent state token by token, rendered live in a Vue component.",
        status: "broken",
        statusNote:
          "The page's TS Deep Agent streams `searches` correctly (27 STATE_SNAPSHOTs, items marked done), but the page's Vue StreamingDocument.vue reads `document` from agent `writer`, which nothing writes — it shows 'Waiting for a draft…' for the whole run. The step that renders `searches` is React-only.",
      },
      {
        path: "/shared-state/agent-readonly",
        hasDemo: true,
        title: "Agent Read-Only Context",
        docPath: "/vue/deepagents/shared-state/agent-readonly",
        summary: "App data the agent can read but not change.",
        status: "working",
        statusNote:
          "The agent answers 'northstar' from the useAgentContext value and declines to change it; no console errors.",
        noTsBackend: true,
      },
    ],
  },
  {
    title: "Human In The Loop",
    routes: [
      {
        path: "/human-in-the-loop",
        hasDemo: true,
        title: "HITL Overview",
        docPath: "/vue/deepagents/human-in-the-loop",
        summary: "Pausing the agent for a person's answer.",
        status: "partial",
        statusNote:
          "useHumanInTheLoop works as printed (the page now prints TimePickerCard.vue). The page's TS interrupt() agent works on the wire, but its frontend is React-only, so in a plain Vue chat the question never appears and the chat stalls.",
      },
      {
        path: "/human-in-the-loop/useInterrupt",
        hasDemo: true,
        title: "useInterrupt",
        docPath: "/vue/deepagents/human-in-the-loop/useInterrupt",
        summary:
          "Pausing a Deep Agent with interrupt() in a middleware hook and resuming it from a Vue #interrupt slot or headless slotProps.",
        status: "broken",
        statusNote:
          "The picker renders, but every Vue resolve sends an object while the page's agent stores a string (agentName) — resume ends in RUN_ERROR 'Expected string, received object'. The matching frontend step is React-only; lookupUserDepartment is undefined.",
      },
      {
        path: "/human-in-the-loop/headless",
        hasDemo: true,
        title: "Headless Interrupts",
        docPath: "/vue/deepagents/human-in-the-loop/headless",
        summary: "Resolving an agent interrupt from plain Vue UI with useInterrupt({ renderInChat: false }) — no chat mounted.",
        status: "partial",
        statusNote:
          "Start → pause → Approve/Cancel panel works, but the page prints no backend; Approve against the borrowed agent ends in RUN_ERROR, and Cancel only dismisses (legacy on_interrupt flow, no standard interrupt).",
        noTsBackend: true,
      },
      {
        path: "/human-in-the-loop/governed-actions",
        hasDemo: true,
        title: "Governed Action Approval UI",
        docPath: "/vue/deepagents/human-in-the-loop/governed-actions",
        summary: "Gating a side-effecting action behind an approval card.",
        status: "partial",
        statusNote:
          "Approve/Reject clicks on the useHumanInTheLoop path work (allow no longer auto-responds), but deny's auto-respond still stalls the run, and the useInterrupt card never renders because interrupt.metadata.action doesn't exist for LangGraph. Re-checked on 1.90.0.",
      },
    ],
  },
  {
    title: "Built-in agent",
    routes: [
      {
        path: "/built-in-agent",
        hasDemo: true,
        title: "Built-in agent",
        docPath: "/vue/deepagents/built-in-agent",
        summary: "CopilotKit's in-process agent — no separate agent server.",
        status: "reference",
        statusNote:
          "A placeholder page with a published TODO and no code. The demo is a harness BuiltInAgent({model,tools,prompt}) with a getServerTime tool, and it works.",
        noVueCode: true,
        noTsBackend: true,
      },
      {
        path: "/built-in-agent/server-tools",
        hasDemo: true,
        title: "Server Tools",
        docPath: "/server-tools",
        summary: "Tools defined on the runtime and executed server-side by BuiltInAgent.",
        status: "partial",
        statusNote:
          "The first snippet (getWeather, maxSteps 2) works end to end. The other 4 have no imports and fail to load (defineTool / BuiltInAgent is not defined), and they call undefined search/db/searchFlights.",
        noVueCode: true,
      },
      {
        path: "/built-in-agent/mcp-servers",
        hasDemo: true,
        title: "MCP servers",
        docPath: "/mcp-servers",
        summary: "Giving BuiltInAgent tools from an MCP server.",
        status: "broken",
        statusNote:
          "Every MCP URL is an example.com placeholder, so mcpServers agents answer with zero MCP tools (the failure is logged only on the server). The mcpClients snippets fail to load or fail at run (isTokenExpired is not defined).",
        noVueCode: true,
      },
      {
        path: "/built-in-agent/advanced-configuration",
        hasDemo: true,
        title: "Advanced Configuration",
        docPath: "/advanced-configuration",
        summary: "BuiltInAgent options beyond model and prompt.",
        status: "partial",
        statusNote:
          "7 of 9 snippets run, but `prompt` listed in overridableProperties is never read from forwardedProps (verified), multi-step fails to load (searchDocs undefined), and the Anthropic variant has no key. On runtime 1.90.0 the system-prompt snippet often ends after a built-in AGUISendStateSnapshot tool call with no text reply.",
        noVueCode: true,
      },
      {
        path: "/built-in-agent/model-selection",
        section: "Model Selection",
        hasDemo: true,
        title: "Model Selection",
        docPath: "/model-selection",
        summary: "Choosing the model behind BuiltInAgent, by provider string or AI SDK model.",
        status: "partial",
        statusNote:
          "OpenAI model strings work. Every AI SDK model instance (createOpenAI / provider.chat / OpenRouter) fails with 'Unsupported model version v4' on the current @ai-sdk/openai 4.x, and the Azure snippet never imports BuiltInAgent.",
        noVueCode: true,
      },
      {
        path: "/built-in-agent/model-selection/openai",
        section: "Model Selection",
        hasDemo: true,
        title: "OpenAI",
        docPath: "/model-selection#openai",
        summary: "BuiltInAgent on an openai: model string.",
        status: "working",
        statusNote:
          "openai:gpt-6-luna streams a reply over openai.responses (only import/export glue added).",
        noVueCode: true,
      },
      {
        path: "/built-in-agent/model-selection/anthropic",
        section: "Model Selection",
        hasDemo: true,
        title: "Anthropic",
        docPath: "/model-selection#anthropic",
        summary: "BuiltInAgent on an anthropic: model string.",
        status: "broken",
        statusNote:
          "No ANTHROPIC_API_KEY in this environment, so every run ends with RUN_ERROR 'Anthropic API key is missing'. The Vue CopilotChat shows nothing on that error.",
        noVueCode: true,
      },
      {
        path: "/built-in-agent/model-selection/google",
        section: "Model Selection",
        hasDemo: true,
        title: "Google",
        docPath: "/model-selection#google",
        summary: "BuiltInAgent on a google: model string.",
        status: "broken",
        statusNote:
          "No Google key here, so every run ends with RUN_ERROR. The error names GOOGLE_GENERATIVE_AI_API_KEY, while the page and runtime use GOOGLE_API_KEY.",
        noVueCode: true,
      },
    ],
  },
  {
    title: "Runtime",
    routes: [
      {
        path: "/backend/copilot-runtime",
        hasDemo: true,
        title: "Copilot Runtime",
        docPath: "/vue/deepagents/backend/copilot-runtime",
        summary: "The runtime itself: agents map, default agent, middleware, header forwarding.",
        status: "broken",
        statusNote:
          "As printed, the runtime registers no agents (connect returns 404 Agent not found), the default-agent/forwardHeaders snippets fail with 'CopilotRuntime is not defined', and App.vue renders nothing (<YourApp/> undefined).",
      },
      {
        path: "/backend/runtime-endpoints",
        hasDemo: true,
        title: "Runtime HTTP endpoints",
        docPath: "/vue/deepagents/backend/runtime-endpoints",
        summary: "The exact HTTP routes the runtime serves, probed live.",
        status: "partial",
        statusNote:
          "Probed live, every listed route behaves as documented except GET /threads and POST /threads/clear, which return 403 thread_access_not_configured instead of a list / 204.",
      },
      {
        path: "/backend/custom-agent",
        hasDemo: true,
        title: "Use any model router",
        docPath: "/vue/deepagents/backend/custom-agent",
        summary: "BuiltInAgent factory mode over AI SDK / TanStack AI / a custom backend.",
        status: "partial",
        statusNote:
          "All 3 Quick Start files fail to load (createCopilotEndpoint is never imported). The AI SDK tools and Custom examples work; the TanStack examples fail ('chat() needs a threadId') and AI SDK context/state is rejected by ai 7.",
        noVueCode: true,
      },
      {
        path: "/backend/agent-runner",
        hasDemo: true,
        title: "AgentRunner and persistence",
        docPath: "/vue/deepagents/backend/agent-runner",
        summary: "In-memory vs SQLite runners and what survives a restart.",
        status: "partial",
        statusNote:
          "In-memory loss on restart and the throw-vs-supersede concurrency behaviour are verified, but SqliteAgentRunner cannot load (better-sqlite3 is not installed), so durable persistence is unproven.",
        noVueCode: true,
      },
      {
        path: "/backend/ag-ui",
        hasDemo: true,
        title: "Connect AG-UI agents",
        docPath: "/vue/deepagents/backend/ag-ui",
        summary: "Registering any AG-UI agent, with the raw event stream visible.",
        status: "partial",
        statusNote:
          "The page's Vue code blocks are blank. The linked custom AG-UI agent classes work and the raw event panel shows every protocol event, but the registration route.ts fails on the '@/lib' alias.",
        noVueCode: true,
        noTsBackend: true,
      },
      {
        path: "/auth",
        hasDemo: true,
        title: "Authentication",
        docPath: "/vue/deepagents/auth",
        summary: "Passing a token from the provider through the runtime to the agent.",
        status: "partial",
        statusNote:
          "The frontend snippet is React and the agent side is Python only. The page's onRequest/onBeforeHandler hooks work (401 / 403 / Authorization forwarded) with harness stubs, but the handler fails tsc ('user' is possibly 'null' twice).",
        noVueCode: true,
        noTsBackend: true,
      },
    ],
  },
  {
    title: "Multi-agent",
    routes: [
      {
        path: "/multi-agent/subagents",
        hasDemo: true,
        title: "SubAgents",
        docPath: "/vue/deepagents/multi-agent/subagents",
        summary: "A supervisor Deep Agent delegating to sub-agents.",
        status: "broken",
        statusNote:
          "The page now prints no code and says the feature isn't available for Deep Agents; its text still points at an excerpt and 'tool code below' that no longer exist. Everything on this route is harness-written.",
        noVueCode: true,
        noTsBackend: true,
      },
    ],
  },
];

export const ALL_ROUTES: RouteMeta[] = NAV.flatMap((g) => g.routes);

export function findRoute(path: string): RouteMeta | undefined {
  return ALL_ROUTES.find((r) => r.path === path);
}

export function docUrl(route: RouteMeta): string {
  return `${DOCS_ORIGIN}${route.docPath}`;
}

export function demoPath(route: RouteMeta): string | undefined {
  if (!route.hasDemo) return undefined;
  return route.path === "/" ? "/demo-chat" : `${route.path}/demo-chat`;
}

export const STATUS_LABEL: Record<RouteStatus, string> = {
  working: "Working",
  partial: "Partial",
  reference: "Reference",
  broken: "Broken",
  "not-started": "Not started",
};

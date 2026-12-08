/**
 * One entry per in-scope ✅ doc page with a demo, in the live Vue docs sidebar order.
 * Clip names are DPJ-vue-<NN>-<videoName>, NN from this order; they match assignment.json.
 *
 * Not registered (built routes stay in the app):
 *  - ❌ pages (HITL Overview, Pausing the Agent for Input, Headless Interrupts, Sub-agents): no clip.
 *    Components and surfaces (❌, FINDINGS.md #5) is registered so it can be probed; core/working.ts films only ✅ pages.
 *  - Backend sidebar section (Runtime pages, Inspector) and Authentication: out of scope (QA-RULES §9).
 *  - Intelligence pages (Threads / AG-UI Streams, Thread & History Lifecycle): QA-RULES §9.
 *  - Built-in Agent guides and the Generative UI declarative / A2UI / Open Generative UI routes:
 *    not in the current Vue Deep Agents sidebar.
 */

import { definePages } from '../core/types';

export const PAGES = definePages([
  {
    "id": "quickstart",
    "name": "Quickstart",
    "videoName": "Quickstart",
    "docPath": "quickstart",
    "route": "quickstart",
    "ideFile": "frontend/src/routes/quickstart/App.vue",
    "startLine": 10,
    "endLine": 24,
    "prompt": "Hi! What can you do?"
  },
  {
    "id": "prebuilt-components",
    "name": "Prebuilt Components",
    "videoName": "PrebuiltComponents",
    "docPath": "prebuilt-components",
    "route": "prebuilt-components",
    "ideFile": "frontend/src/routes/prebuilt-components/App.vue",
    "startLine": 10,
    "endLine": 24,
    "prompt": "What's the weather in Paris?"
  },
  {
    "id": "custom-look-and-feel-slots",
    "name": "Slots",
    "videoName": "CustomLookAndFeelSlots",
    "docPath": "custom-look-and-feel/slots",
    "route": "custom-look-and-feel/slots",
    "ideFile": "frontend/src/routes/custom-look-and-feel/slots/SupportChat.vue",
    "startLine": 6,
    "endLine": 23,
    "prompt": "Show my open tickets"
  },
  {
    "id": "custom-look-and-feel-headless-ui",
    "name": "Fully Headless UI",
    "videoName": "CustomLookAndFeelHeadlessUi",
    "docPath": "custom-look-and-feel/headless-ui",
    "route": "custom-look-and-feel/headless-ui",
    "ideFile": "frontend/src/routes/custom-look-and-feel/headless-ui/HeadlessChat.vue",
    "startLine": 5,
    "endLine": 43,
    "prompt": "What's the weather in Tokyo?"
  },
  {
    "id": "programmatic-control",
    "name": "Programmatic Control",
    "videoName": "ProgrammaticControl",
    "docPath": "programmatic-control",
    "route": "programmatic-control",
    "ideFile": "frontend/src/routes/programmatic-control/components/AgentTrigger.vue",
    "startLine": 5,
    "endLine": 41,
    "prompt": "(clicks Run agent)"
  },
  {
    "id": "copilot-threads-drawer",
    "name": "Threads Drawer",
    "videoName": "CopilotThreadsDrawer",
    "docPath": "prebuilt-components/copilot-threads-drawer",
    "route": "prebuilt-components/copilot-threads-drawer",
    "ideFile": "frontend/src/routes/prebuilt-components/copilot-threads-drawer/App.vue",
    "startLine": 6,
    "endLine": 31,
    "prompt": "What's the weather in Rome?"
  },
  {
    "id": "headless-threads",
    "name": "Headless Threads",
    "videoName": "HeadlessThreads",
    "docPath": "headless-threads",
    "route": "headless-threads",
    "ideFile": "frontend/src/routes/headless-threads/components/ThreadSidebar.vue",
    "startLine": 5,
    "endLine": 37,
    "prompt": "Remember the word MANGO, then tell me in one full sentence what word you will remember."
  },
  {
    "id": "frontend-tools",
    "name": "Frontend Tools",
    "videoName": "FrontendTools",
    "docPath": "frontend-tools",
    "route": "frontend-tools",
    "ideFile": "frontend/src/routes/frontend-tools/components/DashboardAgent.vue",
    "startLine": 2,
    "endLine": 29,
    "prompt": "Show me only sev1 incidents"
  },
  {
    "id": "generative-ui-tool-based",
    "name": "Component as tool",
    "videoName": "GenerativeUiToolBased",
    "docPath": "generative-ui/tool-based",
    "route": "generative-ui/tool-based",
    "ideFile": "frontend/src/routes/generative-ui/tool-based/components/AgentExperience.vue",
    "startLine": 1,
    "endLine": 16,
    "prompt": "What's the weather in Paris?"
  },
  {
    "id": "generative-ui-tool-rendering",
    "name": "Tool Rendering",
    "videoName": "GenerativeUiToolRendering",
    "docPath": "generative-ui/tool-rendering",
    "route": "generative-ui/tool-rendering",
    "ideFile": "frontend/src/routes/generative-ui/tool-rendering/components/AgentExperience.vue",
    "startLine": 13,
    "endLine": 17,
    "prompt": "What's the weather in Tokyo?"
  },
  {
    "id": "generative-ui-state-rendering",
    "name": "State Rendering",
    "videoName": "GenerativeUiStateRendering",
    "docPath": "generative-ui/state-rendering",
    "route": "generative-ui/state-rendering",
    "ideFile": "frontend/src/routes/generative-ui/state-rendering/src/components/ResearchProgress.vue",
    "startLine": 2,
    "endLine": 23,
    "prompt": "Research the history of Vue.js: plan 3 searches and mark them done as you go.",
    "waitAfterPromptMs": 8000
  },
  {
    "id": "generative-ui-mcp-apps",
    "name": "MCP Apps",
    "videoName": "GenerativeUiMcpApps",
    "docPath": "generative-ui/mcp-apps",
    "route": "generative-ui/mcp-apps",
    "ideFile": "frontend/server/runtimes/generative-ui-mcp-apps.ts",
    "startLine": 17,
    "endLine": 32,
    "prompt": "Draw a simple flowchart of a user login process in Excalidraw",
    "waitAfterPromptMs": 8000
  },
  {
    "id": "shared-state",
    "name": "Shared State",
    "videoName": "SharedState",
    "docPath": "shared-state",
    "route": "shared-state",
    "ideFile": "frontend/src/routes/shared-state/components/SharedWorkspace.vue",
    "startLine": 10,
    "endLine": 47,
    "prompt": "Add three notes: draft Q3 plan, email Dana, book venue. Then tell me what tone I prefer."
  },
  {
    "id": "shared-state-rendering-in-app",
    "name": "Render agent state in your app",
    "videoName": "SharedStateRenderingInApp",
    "docPath": "shared-state/rendering-in-app",
    "route": "shared-state/rendering-in-app",
    "ideFile": "frontend/src/routes/shared-state/rendering-in-app/components/Canvas.vue",
    "startLine": 7,
    "endLine": 60,
    "prompt": "Rename the project to Beta launch and add an item 'Write launch blog post'."
  },
  {
    "id": "shared-state-streaming",
    "name": "State Streaming",
    "videoName": "SharedStateStreaming",
    "docPath": "shared-state/streaming",
    "route": "shared-state/streaming",
    "ideFile": "frontend/src/routes/shared-state/streaming/src/components/StreamingDocument.vue",
    "startLine": 2,
    "endLine": 27,
    "prompt": "Research tide pools: plan 3 searches and mark them done as you go, then draft a short document.",
    "waitAfterPromptMs": 8000
  },
  {
    "id": "shared-state-agent-readonly",
    "name": "Agent Read-Only Context",
    "videoName": "SharedStateAgentReadonly",
    "docPath": "shared-state/agent-readonly",
    "route": "shared-state/agent-readonly",
    "ideFile": "frontend/src/routes/shared-state/agent-readonly/components/WorkspaceContext.vue",
    "startLine": 2,
    "endLine": 17,
    "prompt": "Which workspace am I in? Then try to switch it to 'southwind'."
  },
  {
    "id": "human-in-the-loop-governed-actions",
    "name": "Governed Action Approval UI",
    "videoName": "HumanInTheLoopGovernedActions",
    "docPath": "human-in-the-loop/governed-actions",
    "route": "human-in-the-loop/governed-actions",
    "ideFile": "frontend/src/routes/human-in-the-loop/governed-actions/components/GovernedActionCard.vue",
    "startLine": 2,
    "endLine": 48,
    "prompt": "Apply a 25% discount to customer Acme Corp."
  },
  {
    "id": "webmcp",
    "name": "WebMCP",
    "videoName": "WebMCP",
    "docPath": "webmcp",
    "route": "webmcp",
    "ideFile": "frontend/src/routes/webmcp/components/OrderSearch.vue",
    "startLine": 3,
    "endLine": 24,
    "extraTabs": [{ "filePath": "frontend/src/routes/webmcp/webmcp.ts", "startLine": 3, "endLine": 26 }],
    "prompt": "Search my open orders"
  },
  // ADDED (2026-12-08, owner's request): Components and surfaces, the React docs page's Vue tab, built in its
  // own small Vite app (frontend/genui-components/, :5211; the doc's server.ts :8613). The demo route redirects
  // there. docStorage opens the doc on the Vue tab (the docs site keeps the framework tab in localStorage).
  {
    "id": "generative-ui-components",
    "name": "Components and surfaces",
    "videoName": "GenerativeUiComponents",
    "docPath": "https://docs.copilotkit.ai/deepagents/generative-ui/components",
    "route": "generative-ui/components",
    "docStorage": { "frontend_framework": "vue" },
    "ideFile": "frontend/genui-components/src/App.vue",
    "startLine": 1,
    "endLine": 16,
    "extraTabs": [
      { "filePath": "frontend/genui-components/src/main.ts", "startLine": 1, "endLine": 7 },
      { "filePath": "frontend/genui-components/server.ts", "startLine": 1, "endLine": 38 }
    ],
    "prompt": "Compare the Starter, Team, and Enterprise plans in a table",
    "waitAfterPromptMs": 6000,
    "timeouts": { "replyStartMs": 90000 },
    "expectUi": [{ "name": "table", "selector": "table" }]
  },
]);

export const SKIP_RECORDING: Record<string, string> = {
  "programmatic-control": "Doc page no longer linked from sidebar or any page (reachable: none, 2026-12-02)",
};

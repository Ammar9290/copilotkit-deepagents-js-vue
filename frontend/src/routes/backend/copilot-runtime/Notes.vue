<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "The runtime file is a Next.js route handler on a Vue page",
    tone: "warn",
    body: "The setup snippet is `app/api/copilotkit/[[...slug]]/route.ts` exporting `GET/POST/PATCH/DELETE` — a Next.js App Router file. A Vue (Vite) app has no such router; the page only says \"for Express, NestJS, or plain Node.js HTTP variants, see the quickstart\". Here the handler runs unchanged behind `createCopilotNodeHandler` (harness), with requests rebased onto its `/api/copilotkit`.",
  },
  {
    title: "Assembled as printed, the runtime serves no agent",
    tone: "warn",
    body: [
      "The setup snippet registers `agents: { /* your agents go here */ }`. `/info` returns `\"agents\":{}` and `POST …/agent/default/connect` → `404 {\"error\":\"Agent not found\",\"message\":\"Agent 'default' does not exist\"}` (live in the demo).",
      "The \"default agent\" snippet that would fill it imports `BuiltInAgent` but not `CopilotRuntime` → `ReferenceError: CopilotRuntime is not defined`. The agent-key snippet (`HttpAgent`, no imports) and the `forwardHeaders` snippet (`myAgent`, never defined) fail the same way. The chat on the right uses a harness runtime that combines the setup and default-agent snippets; it answers normally.",
    ],
  },
  {
    title: "`<YourApp />` is never defined",
    tone: "warn",
    body: "Both Vue snippets render `<YourApp />` with no import or registration. Vue warns `Failed to resolve component: YourApp` and renders an empty element — the demo shows the page's App.vue rendering nothing.",
  },
  {
    title: "The \"Legacy vs. v2\" callout refers to helpers \"above\" that are not on the page",
    body: "It says `copilotRuntimeNextJSAppRouterEndpoint` / `…NodeHttpEndpoint` / `…NestEndpoint` are \"the helpers above\"; the Vue page shows only `createCopilotRuntimeHandler`. It also says \"Both styles work in v1.50\" on a page whose packages are 1.87.0.",
  },
  {
    title: "Direct-connection snippet: version clash and placeholder",
    body: "`App.direct.vue` (`agents__unsafe_dev_only` with `new HttpAgent({ url: \"https://my-agent.example.com\" })`) fails vue-tsc: `Type 'HttpAgent' is not assignable to type 'AbstractAgent'` — the app's `@ag-ui/client` is 1.0.4 while `@copilotkit/vue` types against its own 1.0.2. The URL is a placeholder, so it is type-checked but not mounted.",
  },
  {
    title: "Not exercised",
    body: "`a2ui: {}`, `mcpApps` (the page's `http://localhost:3108/mcp` server is not provided) and the Intelligence learning-container examples (`CopilotKitIntelligence`, `chooseLearningContainer` undefined, needs a project key) are recorded only. Header forwarding is verified on the Authentication route: `authorization` and `x-tenant-id` reached the agent, `x-forwarded-for` was stripped.",
  },
];

const sources: SourceRef[] = [
  { title: "app/api/copilotkit/[[...slug]]/route.ts — setup (mounted)", file: "frontend/server/pages/backend-copilot-runtime/route.ts", region: "setup" },
  { title: "src/App.vue — the page's frontend", file: "frontend/src/routes/backend/copilot-runtime/App.vue", region: "app" },
  { title: "The default agent (fails to load)", file: "frontend/server/pages/backend-copilot-runtime/route.default-agent.ts" },
  { title: "Which name identifies an agent (fails to load)", file: "frontend/server/pages/backend-copilot-runtime/route.agent-key.ts" },
  { title: "forwardHeaders policy (fails to load)", file: "frontend/server/pages/backend-copilot-runtime/route.forward-headers.ts" },
  { title: "src/App.vue — direct AG-UI connection", file: "frontend/src/routes/backend/copilot-runtime/App.direct.vue", region: "app-direct" },
  { title: "Mount (harness)", file: "frontend/server/runtimes/backend-copilot-runtime.ts" },
  { title: "Setup + default agent, assembled (harness)", file: "frontend/server/runtimes/backend-copilot-runtime-default-agent.ts" },
];
</script>

<template>
  <RouteNotes
    path="/backend/copilot-runtime"
    :what="[
      'The Copilot Runtime is the server endpoint between the Vue provider and the agents: an `agents` map keyed by the names the frontend asks for, a runner that stores threads, middleware, and header forwarding to the agent.',
      'The demo mounts the page\'s setup route as printed (left: its App.vue and live probes of its endpoints) and, on the right, the runtime a reader gets by combining the setup and “default agent” snippets.',
    ]"
    :try-it="{
      prompts: ['Hi! Which agent am I talking to?'],
      expect: 'Right: a reply from the default BuiltInAgent. Left: the page\'s runtime advertises no agents and its connect route 404s; the three other runtime snippets fail to load.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>

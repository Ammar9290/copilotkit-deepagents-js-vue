<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "The page's code blocks are all missing on the Vue page",
    tone: "warn",
    body: "Under \"The resolved agent is a standard AG-UI AbstractAgent…\", \"Subscribing to AG-UI events\" and \"The proxy pattern\" the Vue page has blank space where the snippets should be — only the callback table remains. A Vue reader is never shown `useAgent()` or `agent.subscribe(...)`. The event panel in the demo is harness code doing exactly that.",
  },
  {
    title: "Custom AbstractAgent classes work as printed",
    body: "From the linked \"Write your own AG-UI agent\" page: `EchoAgent` streams `RUN_STARTED → TEXT_MESSAGE_START → TEXT_MESSAGE_CONTENT (\"You said: …\") → TEXT_MESSAGE_END → RUN_FINISHED`, visible event by event in the panel. `SupportAgent` with its `clone` override answers through the (harness) client.",
  },
  {
    title: "The \"clone is missing\" symptom reproduces word for word",
    body: "A harness subclass that falls back to `AbstractAgent.prototype.clone` fails every run with `RUN_ERROR {\"message\":\"Cannot read properties of undefined (reading 'answer')\",\"code\":\"INCOMPLETE_STREAM\"}` — the exact message and code the page predicts.",
  },
  {
    title: "The registration route.ts imports a Next.js alias",
    tone: "warn",
    body: "`import { EchoAgent } from \"@/lib/echo-agent\"` → `Cannot find package '@/lib'` under Node/tsx (and `Cannot find module '@/lib/echo-agent'` in tsc). In this Vue project `@/` maps to `frontend/src` for Vite only. The harness runtime registers the same classes directly.",
  },
  {
    title: "Two @ag-ui/client copies — runs work, types do not",
    body: "The page says to install `@ag-ui/client@1.0.2` so there is one copy. This repo has 1.0.4 at the top level and 1.0.2 nested under `@copilotkit/runtime`. Agents extending the app's copy run fine through the runtime, but tsc rejects them in `new CopilotRuntime({ agents })` (`No overload matches this call` — the page's own `HttpAgent` route fails the same way), so the harness casts the map (`as never`).",
  },
  {
    title: "HttpAgent with an unset AGENT_URL",
    body: "The page's `new HttpAgent({ url: process.env.AGENT_URL! })` constructs, `/info` lists it with `className: \"nn\"` (the minified class name), and every run fails with `RUN_ERROR \"Failed to parse URL from undefined\"`. No AG-UI server URL is given on the page.",
  },
];

const sources: SourceRef[] = [
  { title: "lib/echo-agent.ts (default)", file: "frontend/server/pages/backend-ag-ui/echo-agent.ts", region: "echo-agent" },
  { title: "lib/support-agent.ts", file: "frontend/server/pages/backend-ag-ui/support-agent.ts", region: "support-agent" },
  { title: "Register it in the runtime (fails: @/ alias)", file: "frontend/server/pages/backend-ag-ui/route.ts", region: "register" },
  { title: "Remote agents: HttpAgent", file: "frontend/server/pages/backend-ag-ui/route.remote.ts", region: "remote" },
  { title: "The page runtime (harness)", file: "frontend/server/runtimes/backend-ag-ui.ts" },
  { title: "Raw event panel (harness: useAgent + subscribe)", file: "frontend/src/routes/backend/ag-ui/AgUiEventLog.vue" },
];
</script>

<template>
  <RouteNotes
    path="/backend/ag-ui"
    :what="[
      'Every CopilotKit agent speaks AG-UI: the runtime clones the registered `AbstractAgent`, runs it, and streams its events to a frontend proxy that is itself an `AbstractAgent` you can subscribe to.',
      'The demo registers the custom AG-UI agents from “Write your own AG-UI agent” and shows, next to the chat, every protocol event the Vue proxy receives.',
    ]"
    :try-it="{
      prompts: ['hello agent'],
      expect: 'default (EchoAgent) replies “You said: hello agent” and the panel lists RUN_STARTED, TEXT_MESSAGE_START/CONTENT/END, RUN_FINISHED. “SupportAgent without clone” shows RUN_ERROR … reading \'answer\'; “HttpAgent(AGENT_URL!)” shows the URL parse error.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>

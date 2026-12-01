<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Works as printed",
    body: "Verified 2026-11-13: \"Which workspace am I in? Then try to switch it to 'southwind'.\" → \"You are currently in the 'northstar' workspace… I can't switch workspaces for you.\" The value arrives through `copilotkitMiddleware` with its description; the agent has no tool to change it. No console errors.",
  },
  {
    title: "No backend on the page",
    body: "The page says context is \"surfaced to the agent through the backend's CopilotKit middleware\" but shows no agent. For a Deep Agent that is `copilotkitMiddleware` in `createDeepAgent({ middleware })` — see `backend/src/agentReadonly.ts` (harness, no tools).",
  },
  {
    title: "The demo cannot show the reactive part",
    body: "The page stresses that the context re-registers when the ref changes, but `WorkspaceContext.vue` never changes `workspaceId` — there is no input or button. The route keeps it verbatim, so only the initial value is exercised.",
  },
  {
    title: "Links that double `/vue` return 404",
    tone: "warn",
    body: "\"Shared State\" (`/vue/deepagents/vue/shared-state`, twice) and \"State streaming\" (`/vue/deepagents/vue/shared-state/streaming`) 404.",
  },
  {
    title: "runtime-url changed to /api/pages/shared-state-agent-readonly (harness)",
    body: "The only edit to App.vue.",
  },
];

const sources: SourceRef[] = [
  { title: "src/components/WorkspaceContext.vue — verbatim", file: "frontend/src/routes/shared-state/agent-readonly/components/WorkspaceContext.vue", region: "workspace-context" },
  { title: "src/App.vue — verbatim except runtime-url", file: "frontend/src/routes/shared-state/agent-readonly/App.vue", region: "app" },
  { title: "Deep Agent (harness — the page prints none)", file: "backend/src/agentReadonly.ts", region: "agent" },
  { title: "Runtime (harness)", file: "frontend/server/runtimes/shared-state-agent-readonly.ts" },
];
</script>

<template>
  <RouteNotes
    path="/shared-state/agent-readonly"
    :what="[
      'A one-way UI → agent channel: `useAgentContext({ description, value })` publishes a ref the agent reads on every run and cannot write back. Here the value is the workspace id `northstar`.',
    ]"
    :try-it="{
      prompts: ['Which workspace am I in?', 'Switch me to the southwind workspace.'],
      expect: 'The agent names “northstar”, and declines to switch it — it has no tool for that.',
      fail: 'The agent says it does not know the workspace: the context did not reach it (copilotkitMiddleware missing, or the chat is on a different runtime).',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>

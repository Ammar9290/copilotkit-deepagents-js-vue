<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "The page's app shows nothing after you click Run agent",
    tone: "warn",
    body: [
      "`AgentTrigger.vue` + `App.vue` render two buttons and nothing else. The run happens — `POST /agent/sales/run` goes out and the agent answers — but no message, result or status is ever shown, so a reader following the page sees only the Stop button flicker.",
      "The demo adds a marked harness panel (`RunEvents.vue`) that prints `agent.messages` and the subscribe callbacks so the run can be seen. Verified 2026-11-13: the user message *Summarize the latest sales data* and the reply both appear there; the page's own components show neither.",
    ],
  },
  {
    title: "No runtime and no `sales` agent — the setup block is skipped for Deep Agents",
    tone: "warn",
    body: "The markdown carries `<!-- setup skipped: programmatic-control-setup is not bundled for deepagents -->` where the setup should be. The snippet addresses `useAgent({ agentId: \"sales\" })`; nothing on the page registers a `sales` agent. The harness registers `sales` → `sample_agent`, which has no sales data, so it answers by asking for the data.",
  },
  {
    title: "The `agent.subscribe` snippet has no component and an undeclared `agent`",
    body: "It is a bare `ts` block: `watch(agent, …)` with `agent` never declared, and no file it belongs in. Placed in `components/RunEvents.vue` with a harness `useAgent({ agentId: \"sales\" })`. With that, `onRunStartedEvent` and `onRunFinalized` fire as described (logged `started` → `done`).",
  },
  {
    title: "Interrupt pause/resume is declared unavailable on this page",
    body: "\"Resolving a pause from a button\" says interrupt-style pause/resume isn't available on this framework, yet `@copilotkit/vue` 1.87.0 exports `useInterrupt` and the runtime's `/info` reports `humanInTheLoop.interrupts: true` for the LangGraph agent. Not exercised here; recorded as a contradiction for the HITL routes to settle.",
  },
  {
    title: "Relative links `./human-in-the-loop` resolve under the page",
    body: "The two `./human-in-the-loop` links resolve to `/vue/deepagents/programmatic-control/human-in-the-loop`, not the HITL page. `<IntegrationGrid path=\"programmatic-control\" />` is an unrendered MDX component in the markdown.",
  },
];

const sources: SourceRef[] = [
  { title: "src/components/AgentTrigger.vue — the page's code", file: "frontend/src/routes/programmatic-control/components/AgentTrigger.vue", region: "agent-trigger" },
  { title: "src/App.vue — the page's code (+ marked harness lines)", file: "frontend/src/routes/programmatic-control/App.vue", region: "programmatic-app" },
  { title: "Subscribing to agent events — the page's ts block", file: "frontend/src/routes/programmatic-control/components/RunEvents.vue", region: "run-events" },
  { title: "RunEvents.vue — whole file (harness shell + visible log)", file: "frontend/src/routes/programmatic-control/components/RunEvents.vue" },
  { title: "Runtime — sales + default → sample_agent (harness)", file: "frontend/server/runtimes/programmatic-control.ts", region: "programmatic-control-runtime" },
  { title: "Doc snapshot — programmatic-control.md", file: "doc-snapshot/pages/programmatic-control.md" },
];
</script>

<template>
  <RouteNotes
    path="/programmatic-control"
    :what="[
      'Starting an agent run from your own button instead of a chat box: `agent.addMessage(...)` then `copilotkit.runAgent({ agent })`, with `stopAgent` to cancel and `agent.subscribe(...)` to observe the run.',
      'There is no chat UI on purpose — the page’s App.vue renders only Run / Stop. The panel under them is harness, so the run is visible.',
    ]"
    :try-it="{
      prompts: ['(no prompt — click Run agent; it sends “Summarize the latest sales data”)'],
      expect: 'Stop enables while the run streams; the harness panel shows started → done and the user + assistant messages.',
      fail: 'Nothing at all: the runtime was restarting (GET /info 500) — reload. Messages but no reply: the LangGraph server on :8612 is down.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>

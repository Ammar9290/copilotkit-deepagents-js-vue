<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "The page prints no backend",
    tone: "warn",
    body: "No agent (Python or TypeScript) and no runtime. The Vue code only implies \"an agent called `interrupt-headless` that interrupts\", and the Start prompt (\"Prepare the governed action.\") hints at some governed-action agent that is never shown. Harness: graph `headless_interrupt_agent` re-exports the useInterrupt page's TypeScript Deep Agent unchanged (it interrupts before its first model call), registered as `interrupt-headless` and `default`.",
  },
  {
    title: "Start → pause works; Approve crashes the resumed run",
    tone: "warn",
    body: [
      "Verified 2026-11-23 on `@copilotkit/vue` 1.90.0 / `@copilotkit/runtime` 1.90.0 / `@copilotkit/sdk-js` 1.90.0 / `deepagents` 1.17.0: **Start** runs the agent, it pauses, and the panel switches to **Approve** / **Cancel** — that part of the page holds.",
      "**Approve** sends `forwardedProps.command.resume = { choice: \"approve\" }`. The agent stores the resume value in a string field, so the run ends with `RUN_ERROR: Validation failed for field \"agentName\": … \"Expected string, received object\"`. The panel silently returns to **Start** with no reply; the page's UI never surfaces the error (the harness panel does). With no backend printed, the page gives no way to know what payload its agent expects.",
    ],
  },
  {
    title: "The interrupt's text never shows",
    body: "The LangGraph adapter sends the legacy `on_interrupt` custom event and a `RUN_FINISHED` with no `outcome`, so `slotProps.interrupt` is `null` and the panels show their fallbacks (\"Pick an option\", \"Approve this action?\"). The agent's question is only in `slotProps.event.value`, which neither snippet reads. The page's opening says resolve/cancel resume \"using the AG-UI standard flow\" — not with this adapter.",
  },
  {
    title: "Cancel does not resume or cancel the run",
    body: "On the legacy flow `cancel()` logs `[CopilotKit] useInterrupt: cancel() is not supported for legacy on_interrupt interrupts; dismissing.`, sends nothing, and the panel goes back to **Start** while the graph stays paused on the server.",
  },
  {
    title: "ApprovalPanel cannot start anything",
    body: "\"The primitives\" `ApprovalPanel.vue` renders only once an interrupt is pending and the page gives it no trigger or `App.vue`. Harness: a `CopilotChat` on `interrupt-headless` sits below it purely to start a run. Same Approve outcome: `resume = { approved: true }` → the same `RUN_ERROR`.",
  },
  {
    title: "App.vue points at the Quickstart runtime",
    body: "`runtime-url=\"/api/copilotkit\"` — in this repo that is the Quickstart's BuiltInAgent, which has no `interrupt-headless`. Harness: changed to this page's runtime.",
  },
  {
    title: "Page changed since the first snapshot",
    body: "The earlier snapshot of this page said headless interrupts were \"Not available on this framework\" and pointed at `useHumanInTheLoop`. The current page gives full Vue code but still no Deep Agents backend.",
  },
];

const sources: SourceRef[] = [
  { title: "src/components/HeadlessInterruptPanel.vue — the page's code", file: "frontend/src/routes/human-in-the-loop/headless/src/components/HeadlessInterruptPanel.vue", region: "headless-panel" },
  { title: "src/App.vue — the page's code (runtime-url + harness slot)", file: "frontend/src/routes/human-in-the-loop/headless/src/App.vue", region: "app" },
  { title: "src/components/ApprovalPanel.vue — the page's code", file: "frontend/src/routes/human-in-the-loop/headless/src/components/ApprovalPanel.vue", region: "approval-panel" },
  { title: "Agent — harness re-export (the page prints none)", file: "backend/src/headlessInterrupt.ts" },
  { title: "…which is the useInterrupt page's TypeScript Deep Agent", file: "backend/src/useInterrupt.ts", region: "agent" },
  { title: "Runtime", file: "frontend/server/runtimes/human-in-the-loop-headless.ts" },
  { title: "Harness: primitives tab host (not the page's)", file: "frontend/src/routes/human-in-the-loop/headless/PrimitivesTab.vue" },
  { title: "Harness run-state panel (not the page's)", file: "frontend/src/routes/human-in-the-loop/headless/RunStatePanel.vue" },
];
</script>

<template>
  <RouteNotes
    path="/human-in-the-loop/headless"
    :what="[
      'Handling an agent interrupt with no chat: `useInterrupt({ renderInChat: false })` returns reactive `slotProps` you render anywhere, and `useAgent` + `useCopilotKit().runAgent` start the run from a plain button.',
      'Two tabs: the page\'s App.vue + HeadlessInterruptPanel.vue (Start → Approve/Cancel), and its standalone ApprovalPanel.vue. A dashed harness panel shows run state, `state.agentName` and any `RUN_ERROR`.',
    ]"
    :try-it="{
      prompts: ['Click Start, then Approve.'],
      expect: 'Per the page: the run pauses, Approve continues it. What actually happens: the pause works (Start → Pick an option / Approve / Cancel); Approve sends { choice: \'approve\' } and the harness panel shows RUN_ERROR “Validation failed for field agentName”; the panel drops back to Start.',
      fail: 'Start does nothing / no Approve button: the runtime /api/pages/human-in-the-loop-headless is not mounted or LangGraph (:8612) is not serving headless_interrupt_agent.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>

<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "The Vue picker and the page's agent are for two different interrupts",
    tone: "warn",
    body: [
      "The only agent the page prints (Python and TypeScript tabs) pauses in a `beforeModel` hook with a plain string, \"Before we start, what would you like to call me?\", and stores the answer in `agentName` (a `z.string()`). The Vue `MeetingChat.vue` is written for a `schedule_meeting` tool whose payload is `{ topic, attendee }` and resolves with `{ chosen_label, chosen_time }`. That tool is described in prose but printed nowhere, in either language.",
      "Verified 2026-11-23 on `@copilotkit/vue` 1.90.0 / `@copilotkit/runtime` 1.90.0 / `@copilotkit/sdk-js` 1.90.0 / `deepagents` 1.17.0: the picker **does** render in the chat's `#interrupt` slot, but reads \"Pick a time for a call\" (the string is not JSON, so `readValue` returns `{}`) and never shows the agent's actual question.",
    ],
  },
  {
    title: "Resolving with an object crashes the run",
    tone: "warn",
    body: [
      "Clicking **Tomorrow at 09:00** sends `forwardedProps.command.resume = { chosen_label, chosen_time }`. The agent's `agentName` schema is a string, so the resumed run ends in `RUN_ERROR: Validation failed for field \"agentName\": … \"Expected string, received object\"`. The chat shows nothing at all — the picker disappears, no reply, no console error; only the inspector badge turns red (the harness panel prints the error).",
      "Every Vue resolve on the page sends an object (`{ cancelled: true }`, `{ approved: true }`, `{ ok: true }`, `{ code: … }`), so no Vue snippet on the page can complete a run against the page's own agent. Resuming with a plain string (what the React form sends) works: raw `curl` with `resume: \"Ziggy\"` → `TEXT_MESSAGE_*` \"My name is Ziggy.\" and `state.agentName = \"Ziggy\"`.",
    ],
  },
  {
    title: "The frontend step that matches the agent is React-only",
    tone: "warn",
    body: "Step 3 \"Handle the interrupt in your frontend\" prints `app/page.tsx` with `useInterrupt` from `@copilotkit/react-core/v2` and a `render` prop — the one snippet whose text-input form fits the name interrupt. It cannot run on a Vue page; it is kept under `printed/` for reference.",
  },
  {
    title: "Only the legacy flow happens with this backend",
    body: "The LangGraph adapter emits a `CUSTOM` `on_interrupt` event and a `RUN_FINISHED` **without** an `outcome`. So `slotProps.interrupt` is `null` and `interrupts` is `[]` everywhere: ApprovalPanel falls back to \"Approve this action?\" and the multi-interrupt list renders zero items. The page's standard-flow sections (`interrupt.message`, `interrupts`, `resolve(payload, id)`, `responseSchema`) cannot be exercised with the agent it prints.",
  },
  {
    title: "Cancel does not cancel",
    body: "With the legacy flow, `slotProps.cancel()` only dismisses the panel and logs `[CopilotKit] useInterrupt: cancel() is not supported for legacy on_interrupt interrupts; dismissing.` No request is sent; the graph stays paused. The page does say this in the legacy-flow section, but its ApprovalPanel example offers Cancel as if it works.",
  },
  {
    title: "Multiple interrupts: both gates reject the page's interrupt",
    body: "The two `enabled` gates look for `type: \"ask\"` / `\"approval\"`. The page's agent sends a plain string with no `type`, so nothing reaches the chat slot and the run sits paused with no UI. The fragment also has no import and no template, and never says where the two shapes render.",
  },
  {
    title: "`handler` sample calls an undefined function",
    tone: "warn",
    body: "`lookupUserDepartment()` is never defined or imported. vue-tsc: `HandlerPreprocess.vue(30,30): error TS2304: Cannot find name 'lookupUserDepartment'.` At runtime: `[CopilotKit] useInterrupt handler failed: ReferenceError: lookupUserDepartment is not defined`. `slotProps` is still set (`event` present, `result: null`), but the page renders nothing with it. `readValue` is taken from the previous sample, as its comment says (harness).",
  },
  {
    title: "Agent ids are never registered",
    body: "The snippets use `gen-ui-interrupt`, and ApprovalPanel / the multi-interrupt list use the implicit `default`. `App.vue` points at `/api/copilotkit` and the page shows no runtime. Harness: this page's runtime registers both keys against the page's agent; `runtime-url` changed.",
  },
  {
    title: "Panels with no way to start a run",
    body: "ApprovalPanel and the multi-interrupt list only render once an interrupt is pending, and the page gives them no chat or trigger. Harness: a `CopilotChat` is placed beside each so a run can begin.",
  },
  {
    title: "Cross-framework link",
    body: "\"See Headless interrupts\" links `/vue/human-in-the-loop/headless`, which drops the `deepagents` segment and leaves the Deep Agents docs (the Deep Agents page is `/vue/deepagents/human-in-the-loop/headless`).",
  },
];

const sources: SourceRef[] = [
  { title: "src/components/MeetingChat.vue — the page's code", file: "frontend/src/routes/human-in-the-loop/useInterrupt/src/components/MeetingChat.vue", region: "meeting-chat" },
  { title: "src/App.vue — the page's code (runtime-url + harness slot)", file: "frontend/src/routes/human-in-the-loop/useInterrupt/src/App.vue", region: "app" },
  { title: "Multiple interrupts — the page's fragment (harness wrapper)", file: "frontend/src/routes/human-in-the-loop/useInterrupt/MultipleInterrupts.vue" },
  { title: "Preprocess with handler — the page's fragment (harness wrapper)", file: "frontend/src/routes/human-in-the-loop/useInterrupt/HandlerPreprocess.vue" },
  { title: "src/components/ApprovalPanel.vue — the page's code", file: "frontend/src/routes/human-in-the-loop/useInterrupt/src/components/ApprovalPanel.vue", region: "approval-panel" },
  { title: "Multi-interrupt list — the page's template (harness script)", file: "frontend/src/routes/human-in-the-loop/useInterrupt/MultiInterruptList.vue" },
  { title: "app/page.tsx — printed React step (not run)", file: "frontend/src/routes/human-in-the-loop/useInterrupt/printed/page.tsx" },
  { title: "agent.ts — the page's TypeScript Deep Agent, verbatim", file: "backend/src/useInterrupt.ts", region: "agent" },
  { title: "Runtime", file: "frontend/server/runtimes/human-in-the-loop-useinterrupt.ts" },
  { title: "Harness run-state panel (not the page's)", file: "frontend/src/routes/human-in-the-loop/useInterrupt/RunStatePanel.vue" },
];
</script>

<template>
  <RouteNotes
    path="/human-in-the-loop/useInterrupt"
    :what="[
      'Pausing a Deep Agent with LangGraph\'s `interrupt()` from a middleware hook, showing a Vue component for the pending interrupt (in the chat\'s `#interrupt` slot or anywhere via `slotProps`), and resuming the run with whatever `resolve(...)` receives.',
      'The demo has one tab per Vue snippet on the page, all against the page\'s own TypeScript Deep Agent. A dashed harness panel on top shows run state, `state.agentName` and any `RUN_ERROR`, because the page\'s UI swallows errors.',
    ]"
    :try-it="{
      prompts: ['Book a call with Alice about the Q3 roadmap.'],
      expect: 'Per the page: a time picker, then the agent confirms the booked time. What actually happens: the picker appears (reading “a call”), clicking a time sends an object, and the harness panel shows RUN_ERROR “Validation failed for field agentName … Expected string, received object”; no reply.',
      fail: 'No picker at all: LangGraph (:8612) is not serving use_interrupt_agent, or the runtime /api/pages/human-in-the-loop-useinterrupt is not mounted.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>

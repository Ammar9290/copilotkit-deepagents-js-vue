<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Pattern 1 (useHumanInTheLoop) runs as printed",
    body: [
      "The page now prints both `MeetingApproval.vue` and `TimePickerCard.vue`; both are in the route verbatim. Verified 2026-11-23 (`@copilotkit/vue` 1.90.0): \"Schedule a meeting with Priya about the Q3 roadmap.\" → the model calls `schedule_meeting`, the card \"Pick a time for Q3 roadmap\" with one button \"Tomorrow at 09:00\" appears in the chat, clicking it resumes the run, and the agent replies \"The meeting with Priya about the Q3 roadmap is scheduled for 9:00 AM.\"",
      "The printed card offers a single hard-coded slot (`chosen_time: '09:00'`) and no way to decline, and it is unstyled — an unadorned paragraph and button inside the chat.",
    ],
  },
  {
    title: "`render: TimePickerCard` fails vue-tsc with the page's own card",
    tone: "warn",
    body: "`MeetingApproval.vue(15,11): error TS2322` — the printed card declares only `args` and `respond`, but `render` is typed `Component<VueHumanInTheLoopRenderProps<T>>`, which vue-tsc reads as requiring `name, description, toolCallId, status, result` on the component (`@copilotkit/vue` 1.90.0). It runs fine; only the types disagree with the page.",
  },
  {
    title: "The page's frontend for `interrupt()` is React, not Vue",
    tone: "warn",
    body: [
      "Step 3 \"Handle the interrupt in your frontend\" prints `app/page.tsx` with `useInterrupt` from `@copilotkit/react-core/v2` and JSX. Nothing Vue is printed for this pattern on this page; it only names `useInterrupt` and `CopilotChat`'s `#interrupt` slot and links elsewhere. The route does not port the React code.",
      "Step 1 has a Python tab and a TypeScript tab. The TypeScript one is in `backend/src/hitlName.ts` verbatim (graph `hitl_name_agent`), including its model id `openai:gpt-6-luna` — no other Deep Agent page fixes a model, and the rest of this backend uses `OPENAI_MODEL`.",
    ],
  },
  {
    title: "The page's TS interrupt agent works on the wire",
    body: [
      "Raw run (curl, UUID thread): \"hi\" → `STEP_STARTED AgentState.before_model`, then `CUSTOM on_interrupt` with value `\"Before we start, what would you like to call me?\"`, then a plain `RUN_FINISHED` (no `outcome: \"interrupt\"`). Resuming the same thread with `forwardedProps.command.resume: \"Luna\"` → the final `STATE_SNAPSHOT` has `agentName: \"Luna\"` and the model answers \"Hi! I'm Luna. What can I help you with?\" — so `zodState` and `exposeState: [\"agentName\"]` do what Step 2 says.",
      "Note the runtime's `/run` endpoint returns an empty body unless the request sends `accept: text/event-stream`.",
    ],
  },
  {
    title: "With a plain Vue `<CopilotChat>` the interrupt is invisible and the chat stalls",
    tone: "warn",
    body: [
      "Demo tab 2 (harness: `<CopilotChat agent-id=\"hitl-name\">`, no interrupt renderer because the page prints none for Vue). Verified 2026-11-23: after \"hi\" the chat shows only the user bubble — the question never appears, no error in the console. Typing \"Luna\" sends a new run without a resume command; the runtime forwards only the new message, LangGraph re-emits `on_interrupt`, and `RUN_FINISHED` follows. \"Luna\" is never added to the thread (LangGraph state: still `next: [AgentState.before_model]`, one human message). The chat is stuck from the first message on.",
      "In one of two browser runs the second message instead reset the chat to its empty welcome screen (\"How can I help you today?\").",
    ],
  },
  {
    title: "\"Deep dive\" and \"headless\" links leave the Deep Agents docs",
    tone: "warn",
    body: "The `useInterrupt` deep dive and the headless interrupts guide link to `/vue/human-in-the-loop/useInterrupt` and `/vue/human-in-the-loop/headless` (no `/deepagents`). Both resolve (200), but to the framework-neutral (Built-in Agent) variants, which open with a banner telling the reader to use `useHumanInTheLoop` on that framework. The Deep Agents variants exist at `/vue/deepagents/human-in-the-loop/useInterrupt` and `/headless`.",
  },
  {
    title: "Page text and page code disagree on the state field and on the demo",
    body: [
      "Step 1's prose says the middleware declares an `agent_name` field; the TypeScript tab uses `agentName`. The prose also says Deep Agents have no live demo on these pages, which is why the code is inline.",
      "Step 3 says an object interrupt value arrives as a JSON string; this page's agent interrupts with a plain string, so that does not apply here.",
    ],
  },
  {
    title: "No App.vue and no backend for Pattern 1",
    body: "The page says to mount the registration component under `CopilotKitProvider` but prints no App.vue — the route's App.vue is harness. Pattern 1 needs only `copilotkitMiddleware`; `backend/src/hitl.ts` (harness) adds a prompt telling the model to call `schedule_meeting`.",
  },
];

const sources: SourceRef[] = [
  { title: "src/components/MeetingApproval.vue — verbatim", file: "frontend/src/routes/human-in-the-loop/components/MeetingApproval.vue", region: "meeting-approval" },
  { title: "src/components/TimePickerCard.vue — verbatim", file: "frontend/src/routes/human-in-the-loop/components/TimePickerCard.vue", region: "time-picker-card" },
  { title: "App.vue — harness (the page prints none)", file: "frontend/src/routes/human-in-the-loop/App.vue", region: "app" },
  { title: "Deep Agent for Pattern 1 (harness — the page prints none)", file: "backend/src/hitl.ts", region: "agent" },
  { title: "agent.ts (TypeScript tab, interrupt() in a middleware hook) — verbatim", file: "backend/src/hitlName.ts", region: "agent" },
  { title: "Tab 2 chat — harness (the page's frontend for this is React)", file: "frontend/src/routes/human-in-the-loop/HarnessNameAgentChat.vue", region: "name-agent-chat" },
  { title: "Runtime (harness)", file: "frontend/server/runtimes/human-in-the-loop.ts" },
];
</script>

<template>
  <RouteNotes
    path="/human-in-the-loop"
    :what="[
      'Tab 1 — the tool-based pattern: `useHumanInTheLoop` registers `schedule_meeting` with the page\'s `TimePickerCard`. When the model calls the tool the card appears in the chat and the run waits until the card calls `respond(...)`; that value becomes the tool result.',
      'Tab 2 — the page\'s TypeScript Deep Agent that pauses with `interrupt()` in a `beforeModel` hook to ask for its name. The page handles that pause only in React, so the tab drives the agent with a plain Vue chat to show what actually happens without a renderer.',
    ]"
    :try-it="{
      prompts: ['Schedule a meeting with Priya about the Q3 roadmap.', '(tab 2) hi', '(tab 2) Luna'],
      expect: 'Tab 1: a “Pick a time for …” card with a “Tomorrow at 09:00” button; clicking it resumes the agent, which confirms 9:00. Tab 2: nothing visible happens after “hi”, and “Luna” gets no answer — that is the finding, not a harness fault.',
      fail: 'Tab 1: the agent asks for a time in prose (the tool never reached the model), or the button stays disabled (the call never reached the executing phase).',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>

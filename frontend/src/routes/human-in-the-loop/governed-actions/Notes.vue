<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Page change: the HITL card no longer auto-approves `allow`",
    body: [
      "`GovernedActionCard.vue` now drops the `allow` branch: no \"Allowed by policy\" line, no auto-`respond(true)`, and the buttons show for any verdict except `deny`. The page adds that the model writes `verdict`, so the card must never approve without a click. The route's card is updated to the new version verbatim; the other printed blocks were re-diffed and are unchanged.",
      "Verified 2026-11-23 (`@copilotkit/vue` 1.90.0): \"Apply a 5% discount to customer Bolt Ltd.\" (`allow` under the harness prompt's rule; the verdict the model actually wrote was not captured) → card with summary and \"Approve and runReject\"; clicking Approve resumes the run and the agent confirms the discount. The old allow-stall is gone because the page no longer auto-responds.",
    ],
  },
  {
    title: "`require_approval` via the HITL tool works",
    body: "Verified 2026-11-23: \"Apply a 25% discount to customer Acme Corp.\" → `approve_governed_action` with `verdict: \"require_approval\"`, card with Approve/Reject, clicking \"Approve and run\" resumes the run, `apply_discount` runs, and the agent replies \"A 25% discount has been successfully applied to Acme Corp.\"",
  },
  {
    title: "`deny` still stalls the run",
    tone: "warn",
    body: "The card's `watchEffect` still calls `submitDecision(false)` as soon as `verdict: \"deny\"` streams in. Re-verified 2026-11-23: \"Apply a 60% discount to customer Zed Inc.\" → the card shows \"Blocked by policy\" and the summary, but no second run is ever sent (45 s observed) — the agent never gets the rejection and never replies. Likely the same cause as before: `respond` is called before the HITL resolver is armed, and is then silently ignored.",
  },
  {
    title: "The interrupt card still never renders: `interrupt.metadata.action` does not exist for a LangGraph agent",
    tone: "warn",
    body: [
      "Re-verified 2026-11-23 (`@copilotkit/runtime` 1.90.0): \"Send an email to lee@partner.test …\" → the runtime streams `CUSTOM on_interrupt` whose `value` is the envelope as a JSON **string**, then a plain `RUN_FINISHED` with no `outcome: \"interrupt\"`. In the browser nothing renders — only the user bubble — and the action can be neither approved nor rejected.",
      "`GovernedActionApproval.vue` reads `slotProps.value?.interrupt?.metadata?.action`; the AG-UI LangGraph adapter fills `metadata` only with `{ langgraph: { raw, ns, resumable, when } }`, so no backend payload can reach that path. The page now links \"how your agent emits the interrupt\" to Pausing the Agent for Input, but that link goes to the framework-neutral page (see below) and does not explain `metadata.action` either.",
    ],
  },
  {
    title: "The HITL card does not show what is being approved",
    tone: "warn",
    body: "The page's guardrail says to show the exact action arguments before approval, and the new text claims \"The approval card shows the action, its reference, and its arguments\" — but `GovernedActionCard`'s `args` type omits `tool` and `arguments`, and its template shows only the summary (plus \"Blocked by policy\" for deny). The two buttons are unstyled and run together (\"Approve and runReject\").",
  },
  {
    title: "On the tool path the verdict comes from the LLM",
    body: "`approve_governed_action` still takes `verdict` as a tool argument. The page now admits the model can write any verdict and tells the backend to re-check policy, but prints no backend to do it. The route's prompt gives the model a discount rule; on the interrupt path the harness backend computes the verdict (`emailPolicy`).",
  },
  {
    title: "No agent, and `handleApproval` calls an undefined `executeSideEffect`",
    tone: "warn",
    body: "The page prints the envelope and the resume handler but no agent, no tool, and no `executeSideEffect`. `backend/src/governedActions.ts` keeps `GovernedAction` and `handleApproval` verbatim and adds a logging `executeSideEffect`, a `send_email` tool that interrupts and an `apply_discount` tool for the HITL path — all harness.",
  },
  {
    title: "Links leave the Deep Agents docs",
    tone: "warn",
    body: "The new inline links point to `/vue/human-in-the-loop/useInterrupt`, `/vue/frontend-tools` and `/vue/human-in-the-loop` (no `/deepagents`). All return 200, but the HITL ones open the framework-neutral variants (the useInterrupt one tells the reader to use `useHumanInTheLoop` instead); `/vue/frontend-tools` happens to match the Deep Agents page byte for byte.",
  },
  {
    title: "`render: GovernedActionCard` fails vue-tsc",
    body: "`GovernedActionTool.vue(22,11): error TS2322` — `render` is typed `Component<VueHumanInTheLoopRenderProps<T>>`, which demands `name, description, toolCallId, status, result` the printed card does not declare (`@copilotkit/vue` 1.90.0). Runs regardless.",
  },
  {
    title: "runtime-url changed to /api/pages/human-in-the-loop-governed-actions (harness)",
    body: "The only edit to App.vue.",
  },
];

const sources: SourceRef[] = [
  { title: "src/components/GovernedActionApproval.vue — verbatim (interrupt path)", file: "frontend/src/routes/human-in-the-loop/governed-actions/components/GovernedActionApproval.vue", region: "governed-action-approval" },
  { title: "src/components/GovernedActionTool.vue — verbatim", file: "frontend/src/routes/human-in-the-loop/governed-actions/components/GovernedActionTool.vue", region: "governed-action-tool" },
  { title: "src/components/GovernedActionCard.vue — verbatim (current page version)", file: "frontend/src/routes/human-in-the-loop/governed-actions/components/GovernedActionCard.vue", region: "governed-action-card" },
  { title: "src/App.vue — verbatim except runtime-url", file: "frontend/src/routes/human-in-the-loop/governed-actions/App.vue", region: "app" },
  { title: "Envelope + handleApproval — verbatim (backend)", file: "backend/src/governedActions.ts", region: "handle-approval" },
  { title: "Deep Agent (harness — the page prints none)", file: "backend/src/governedActions.ts", region: "agent" },
  { title: "Runtime (harness)", file: "frontend/server/runtimes/human-in-the-loop-governed-actions.ts" },
];
</script>

<template>
  <RouteNotes
    path="/human-in-the-loop/governed-actions"
    :what="[
      'An approval checkpoint for side-effecting actions, carried as a small envelope (`id`, `summary`, `tool`, `reference`, `verdict`, `arguments`). Two paths: a graph interrupt rendered by `useInterrupt({ renderInChat: false })`, and an LLM-called HITL tool `approve_governed_action` rendered in the chat.',
      'Here `send_email` takes the interrupt path (server-side policy: `@acme.test` allow, `@competitor.test` deny, anything else needs approval) and discounts take the HITL-tool path.',
    ]"
    :try-it="{
      prompts: ['Apply a 25% discount to customer Acme Corp.', 'Apply a 5% discount to customer Bolt Ltd.', 'Apply a 60% discount to customer Zed Inc.', 'Send an email to lee@partner.test with subject “Contract” saying the draft is ready.'],
      expect: '25% and 5%: an approval card in the chat; Approve resumes the run and the discount is applied. 60% shows “Blocked by policy” and then stalls; the email shows nothing at all — see findings.',
      fail: 'For the 25% case, no card: the model skipped approve_governed_action, or the tool never reached it.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>

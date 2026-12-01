<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Everything that runs on this route is harness-written — nothing comes from the page",
    tone: "warn",
    body: [
      "The current page (re-fetched 2026-11-23) has **zero code blocks**. The earlier version printed a Python `create_agent` backend; that is gone, and no Vue, TypeScript or Deep Agents code replaced it.",
      "The supervisor and sub-agents in `backend/src/subagents.ts`, the runtime, `App.vue` and the `HarnessDelegations.vue` state dump are all harness code, kept from the previous version of this route (a TypeScript translation of the old Python). They show the idea works with a Deep Agent; they test nothing the page prints.",
    ],
  },
  {
    title: "The page opens by saying it does not apply to Deep Agents",
    tone: "warn",
    body: "A banner at the top says this feature is not available for LangChain Deep Agents yet, that the page's code comes from a showcase demo Deep Agents lacks, and points to the Built-in Agent, LangGraph (Python) and LangGraph (TypeScript) versions (all three links resolve, 200). Yet the body still reads as a how-to, and the banner refers to \"the code on this page\", which no longer exists.",
  },
  {
    title: "Sections that describe code that is not there",
    tone: "warn",
    body: [
      "\"Setting up sub-agents\" says to define one agent per role and then goes straight to prose — no definition follows. \"Exposing sub-agents as tools\" refers to \"the tool code below\" and to an \"excerpt\" that may use `forwardingFetch` / `HeaderForwardingMiddleware`; there is no code below and no excerpt.",
      "The reducer callout warns that \"the LangGraph excerpt above\" uses `operator.add` and doubles the log — that excerpt was removed, so the warning points at nothing on this page.",
      "\"Rendering a live delegation log\" — the page's headline feature — has a heading, two sentences and no code. A Vue reader gets no frontend at all.",
    ],
  },
  {
    title: "The harness backend still reproduces the reducer problem the callout describes",
    body: "Measured on the earlier route version (2026-11-13): after 3 delegations, a follow-up with no new delegation showed **6** entries — the concatenating reducer re-adds the state the client echoes back. Re-verified 2026-11-23 that the first turn still works: \"Write a short paragraph about why tide pools matter.\" → probe shows 3 entries (research_agent, writing_agent, critique_agent) and the final paragraph with a critique summary appears in the chat. This is harness behaviour, not page behaviour.",
  },
  {
    title: "Links resolve",
    body: "\"shared agent state\" (`/vue/deepagents/shared-state`) and \"State streaming\" (`/vue/deepagents/shared-state/streaming`) both return 200, as do the three banner links.",
  },
];

const sources: SourceRef[] = [
  { title: "Delegations state — harness (the page prints no code)", file: "backend/src/subagents.ts", region: "subagents-state" },
  { title: "Sub-agents — harness", file: "backend/src/subagents.ts", region: "subagents-definitions" },
  { title: "Delegation tools — harness", file: "backend/src/subagents.ts", region: "subagents-tools" },
  { title: "Supervisor — harness", file: "backend/src/subagents.ts", region: "subagents-supervisor" },
  { title: "App.vue — harness probe, not doc code", file: "frontend/src/routes/multi-agent/subagents/App.vue", region: "app" },
  { title: "HarnessDelegations.vue — raw state dump, harness", file: "frontend/src/routes/multi-agent/subagents/HarnessDelegations.vue" },
  { title: "Runtime (harness)", file: "frontend/server/runtimes/multi-agent-subagents.ts" },
];
</script>

<template>
  <RouteNotes
    path="/multi-agent/subagents"
    :what="[
      'The page describes a supervisor that delegates to specialised sub-agents exposed as tools, logging each delegation in shared state for a live UI log — but it prints no code and opens by saying the feature is not available for Deep Agents.',
      'What runs here is entirely harness code: a TypeScript Deep Agent supervisor with research, writing and critique sub-agents, and a raw dump of `agent.state.delegations` above the chat.',
    ]"
    :try-it="{
      prompts: ['Write a short paragraph about why tide pools matter.', 'Now make it more playful.'],
      expect: 'The probe lists research → writing → critique entries and the final draft appears in the chat. After the follow-up the probe count doubles (the reducer problem the page\'s callout describes). None of this exercises page code.',
      fail: 'Probe stays at 0: `delegations` is not on the agent\'s output schema, or the reducer was dropped and only the last entry survives.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>

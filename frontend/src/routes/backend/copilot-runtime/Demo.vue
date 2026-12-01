<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import HarnessChat from "../../built-in-agent/_harness/HarnessChat.vue";
import ProbePanel, { type Probe } from "../_harness/ProbePanel.vue";
import App from "./App.vue";

// Left, top: the page's App.vue, verbatim (runtime-url aside). It renders
// <YourApp />, which the page never defines — so it renders nothing.
// Left, bottom: the page's route.ts runtime and snippet load status, probed.
// Right (harness): the runtime a reader assembles from the page's setup +
// "default agent" snippets, with the Quickstart's provider + chat.
const P = "/api/pages/backend-copilot-runtime";
const probes: Probe[] = [
  { label: `${P}/info (page route.ts)`, method: "GET", path: `${P}/info`, expect: "the agents the runtime advertises" },
  { label: "snippet load status", method: "GET", path: `${P}/_harness/status` },
  { label: `${P}/agent/default/connect`, method: "POST", path: `${P}/agent/default/connect`, body: (c: Record<string, string>) => ({ threadId: c.threadId }), expect: "no agent registered" },
];
</script>

<template>
  <DemoFrame parent-path="/backend/copilot-runtime" subtitle="page route.ts (empty agents) · harness: + default BuiltInAgent">
    <div class="grid h-full grid-cols-1 md:grid-cols-2">
      <div class="flex min-h-0 flex-col border-r border-slate-200 dark:border-slate-800">
        <div class="border-b border-slate-200 px-3 py-2 text-xs dark:border-slate-800">
          <div class="mb-1 font-semibold text-slate-700 dark:text-slate-200">The page's src/App.vue renders:</div>
          <div class="min-h-10 rounded border border-dashed border-slate-300 p-2 dark:border-slate-700"><App /></div>
          <div class="mt-1 text-slate-500">(empty — <code>&lt;YourApp /&gt;</code> is not defined anywhere on the page)</div>
        </div>
        <div class="min-h-0 flex-1"><ProbePanel :probes="probes" autorun title="The page's route.ts, probed (harness)" /></div>
      </div>
      <div class="min-h-0">
        <HarnessChat runtime-url="/api/pages/backend-copilot-runtime-default-agent" />
      </div>
    </div>
  </DemoFrame>
</template>

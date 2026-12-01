<!--
  harness: hosts the page's "The primitives" ApprovalPanel.vue. That panel
  only renders once an interrupt is pending and has no way to start a run,
  and the page gives it none, so a CopilotChat on `interrupt-headless` sits
  underneath purely to start one.
-->
<script setup lang="ts">
import { CopilotChat } from "@copilotkit/vue/v2";

import RunStatePanel from "./RunStatePanel.vue";
import ApprovalPanel from "./src/components/ApprovalPanel.vue";
</script>

<template>
  <div class="flex h-full flex-col">
    <div data-harness="approval-host" class="m-2 shrink-0 rounded border border-dashed border-slate-400 p-2 text-sm">
      <ApprovalPanel />
    </div>
    <RunStatePanel />
    <div class="min-h-0 flex-1"><CopilotChat agent-id="interrupt-headless" /></div>
  </div>
</template>

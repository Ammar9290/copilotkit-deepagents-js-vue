<!--
  harness: hosts the page's ApprovalPanel.vue. The panel has no way to start
  a run, and the page shows none, so a CopilotChat on the implicit `default`
  agent sits under it (ApprovalPanel passes no agentId).
-->
<script setup lang="ts">
import { CopilotChat } from "@copilotkit/vue/v2";

import ApprovalPanel from "./src/components/ApprovalPanel.vue";
</script>

<template>
  <div class="flex h-full flex-col">
    <div data-harness="approval-host" class="m-2 shrink-0 rounded border border-dashed border-slate-400 p-2 text-sm">
      <ApprovalPanel />
    </div>
    <div class="min-h-0 flex-1"><CopilotChat /></div>
  </div>
</template>

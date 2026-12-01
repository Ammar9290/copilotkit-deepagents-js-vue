<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import App from "./App.vue";
</script>

<template>
  <DemoFrame parent-path="/human-in-the-loop/governed-actions" subtitle="agent: default → governed_actions_agent · interrupt: send_email · HITL: approve_governed_action">
    <!-- harness: the page's markup has no layout; this wrapper only gives the chat a height. -->
    <div class="demo-stack h-full overflow-auto p-3">
      <App />
    </div>
  </DemoFrame>
</template>

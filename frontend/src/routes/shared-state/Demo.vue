<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import App from "./App.vue";
</script>

<template>
  <DemoFrame parent-path="/shared-state" subtitle="agent: workspace → shared_state_agent · state: notes, preferences.tone">
    <!-- harness: the page's markup has no layout; this wrapper only gives the chat a height. -->
    <div class="demo-stack h-full overflow-auto p-3">
      <App />
    </div>
  </DemoFrame>
</template>

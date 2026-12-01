<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import App from "./App.vue";
</script>

<template>
  <DemoFrame parent-path="/programmatic-control" subtitle="agent: sales → sample_agent · /api/pages/programmatic-control">
    <!-- The page's buttons are unstyled; this wrapper only adds spacing and scroll. -->
    <div class="harness-pc h-full space-y-4 overflow-auto p-6 text-sm">
      <App />
    </div>
  </DemoFrame>
</template>

<style scoped>
.harness-pc :deep(button) {
  margin-right: 0.5rem;
  border: 1px solid #94a3b8;
  border-radius: 0.375rem;
  padding: 0.25rem 0.75rem;
}
.harness-pc :deep(button:disabled) {
  opacity: 0.4;
}
.harness-pc :deep(ol) {
  list-style: decimal;
  padding-left: 1.5rem;
}
</style>

<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import After from "./src/After.vue";
</script>

<template>
  <DemoFrame
    parent-path="/generative-ui/components/from-a2ui"
    subtitle="agent: default → genui_agent (Deep Agent) · ui: appUI (acme/flights@1, extends standardUI)"
  >
    <After />
  </DemoFrame>
</template>

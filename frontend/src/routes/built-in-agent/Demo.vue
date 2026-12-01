<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import HarnessChat from "./_harness/HarnessChat.vue";

// harness: the page is a placeholder and prints no code. This is the Vue
// Quickstart's provider + chat against a harness BuiltInAgent({ model, tools,
// prompt }) — see frontend/server/runtimes/built-in-agent.ts.
</script>

<template>
  <DemoFrame parent-path="/built-in-agent" subtitle="harness BuiltInAgent({ model, tools, prompt }) · /api/pages/built-in-agent">
    <HarnessChat runtime-url="/api/pages/built-in-agent" />
  </DemoFrame>
</template>

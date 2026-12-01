<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import HarnessChat from "../../_harness/HarnessChat.vue";

// harness: the page prints no frontend code. `default` is the page's
// `model: "anthropic:claude-sonnet-4-6"` snippet.
</script>

<template>
  <DemoFrame parent-path="/built-in-agent/model-selection/anthropic" subtitle="BuiltInAgent({ model: &quot;anthropic:claude-sonnet-4-6&quot; }) · /api/pages/built-in-agent-model-selection-anthropic">
    <HarnessChat runtime-url="/api/pages/built-in-agent-model-selection-anthropic" />
  </DemoFrame>
</template>

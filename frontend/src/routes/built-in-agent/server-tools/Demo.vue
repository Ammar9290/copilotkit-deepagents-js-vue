<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import HarnessChat from "../_harness/HarnessChat.vue";
import SnippetStatus from "../_harness/SnippetStatus.vue";

// harness: the page prints no frontend code. The chat is the Vue Quickstart's
// provider + chat, pointed at this page's runtime.
const runtimeUrl = "/api/pages/built-in-agent-server-tools";
</script>

<template>
  <DemoFrame parent-path="/built-in-agent/server-tools" subtitle="BuiltInAgent + defineTool(getWeather) · /api/pages/built-in-agent-server-tools">
    <HarnessChat
      :runtime-url="runtimeUrl"
      :agents="[
        { id: 'default', label: 'default — page snippet (getWeather)' },
        { id: 'harness-error-probe', label: 'harness: throwing getUser' },
      ]"
    >
      <SnippetStatus :url="`${runtimeUrl}/_harness/status`" />
    </HarnessChat>
  </DemoFrame>
</template>

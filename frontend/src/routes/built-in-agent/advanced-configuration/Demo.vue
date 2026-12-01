<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import HarnessChat from "../_harness/HarnessChat.vue";
import SnippetStatus from "../_harness/SnippetStatus.vue";

// harness: the page prints no frontend code. One agent per snippet.
const runtimeUrl = "/api/pages/built-in-agent-advanced-configuration";
</script>

<template>
  <DemoFrame parent-path="/built-in-agent/advanced-configuration" subtitle="one BuiltInAgent per snippet · /api/pages/built-in-agent-advanced-configuration">
    <HarnessChat
      :runtime-url="runtimeUrl"
      :agents="[
        { id: 'default', label: 'default — system prompt (Acme)' },
        { id: 'tool-choice', label: 'toolChoice' },
        { id: 'generation-parameters', label: 'generation params' },
        { id: 'openai-reasoning', label: 'openai reasoningEffort' },
        { id: 'anthropic-thinking', label: 'anthropic thinking' },
        { id: 'overridable', label: 'overridableProperties' },
        { id: 'message-forwarding', label: 'message forwarding' },
        { id: 'url-download', label: 'urlDownload' },
      ]"
    >
      <SnippetStatus :url="`${runtimeUrl}/_harness/status`" />
    </HarnessChat>
  </DemoFrame>
</template>

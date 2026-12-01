<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import HarnessChat from "../_harness/HarnessChat.vue";
import SnippetStatus from "../_harness/SnippetStatus.vue";

// harness: the page prints no frontend code. One agent per snippet; the
// provider strings also have their own routes (OpenAI / Anthropic / Google).
const runtimeUrl = "/api/pages/built-in-agent-model-selection";
</script>

<template>
  <DemoFrame parent-path="/built-in-agent/model-selection" subtitle="one BuiltInAgent per snippet · /api/pages/built-in-agent-model-selection">
    <HarnessChat
      :runtime-url="runtimeUrl"
      :agents="[
        { id: 'default', label: 'default — createOpenAI(my-fine-tuned-model)' },
        { id: 'api-key', label: 'apiKey: MY_OPENAI_KEY' },
        { id: 'openai-compatible', label: 'provider.chat()' },
        { id: 'openrouter', label: 'OpenRouter' },
        { id: 'minimax', label: 'minimax:MiniMax-M3' },
      ]"
    >
      <SnippetStatus :url="`${runtimeUrl}/_harness/status`" />
    </HarnessChat>
  </DemoFrame>
</template>

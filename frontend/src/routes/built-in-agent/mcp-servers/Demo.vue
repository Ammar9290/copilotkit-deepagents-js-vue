<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import HarnessChat from "../_harness/HarnessChat.vue";
import SnippetStatus from "../_harness/SnippetStatus.vue";

// harness: the page prints no frontend code. One agent per snippet; every
// MCP URL on the page is an example.com placeholder.
const runtimeUrl = "/api/pages/built-in-agent-mcp-servers";
</script>

<template>
  <DemoFrame parent-path="/built-in-agent/mcp-servers" subtitle="BuiltInAgent + mcpServers (example.com placeholders) · /api/pages/built-in-agent-mcp-servers">
    <HarnessChat
      :runtime-url="runtimeUrl"
      :agents="[
        { id: 'default', label: 'default — SSE snippet' },
        { id: 'http', label: 'HTTP' },
        { id: 'multiple', label: 'multiple servers' },
        { id: 'collisions', label: 'name collisions' },
        { id: 'with-server-tools', label: '+ defineTool(getUser)' },
        { id: 'dynamic-auth', label: 'mcpClients: dynamic auth' },
      ]"
    >
      <SnippetStatus :url="`${runtimeUrl}/_harness/status`" />
    </HarnessChat>
  </DemoFrame>
</template>

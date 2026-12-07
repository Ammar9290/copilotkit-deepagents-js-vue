<!-- WebMCP — "Expose every tool", App.vue (live doc 2026-12-07): the provider line is verbatim
     apart from runtime-url. ADDED: harness glue around it. The page says OrderSearch.vue "must run
     inside your existing CopilotKitProvider"; the doc's <RouterView /> child is replaced by
     OrderSearch + a CopilotChat so the CopilotKit agent can call the same tool.
     "Keep one tool private" (DeleteOrder.tsx) is React code on the Vue page: not mounted. -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import OrderSearch from "./components/OrderSearch.vue";
</script>

<template>
  <!-- CHANGED: runtime-url → the Frontend Tools runtime (frontend_tools_agent, copilotkitMiddleware) -->
  <CopilotKitProvider runtime-url="/api/pages/frontend-tools" :defaultWebMCPTools="true">
    <OrderSearch />
    <CopilotChat />
  </CopilotKitProvider>
</template>

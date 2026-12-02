<!-- ADDED: harness glue. The page says OrderSearch.vue "must run inside your existing
     CopilotKitProvider" and shows none; this is the Frontend Tools page's provider and agent,
     with a CopilotChat so the CopilotKit agent can call the same tool. -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import OrderSearch from "./components/OrderSearch.vue";
</script>

<template>
  <!-- CHANGED: runtime-url → the Frontend Tools runtime (frontend_tools_agent, copilotkitMiddleware) -->
  <CopilotKitProvider runtime-url="/api/pages/frontend-tools">
    <OrderSearch />
    <CopilotChat />
  </CopilotKitProvider>
</template>

<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "searchOrders() is never defined",
    tone: "warn",
    body: "Both snippets call `searchOrders(status)` without defining or importing it. A stand-in with sample orders is in `search-orders.ts` (marked ADDED).",
  },
  {
    title: "No provider or agent shown",
    body: "OrderSearch.vue must run inside an existing CopilotKitProvider; the demo reuses the Frontend Tools runtime (harness) and adds a CopilotChat so the CopilotKit agent can call the tool. Browser-agent (WebMCP) calls need Chrome 149+ with the WebMCP flag and are not filmed.",
  },
];

const sources: SourceRef[] = [
  { title: "OrderSearch.vue — verbatim", file: "frontend/src/routes/webmcp/components/OrderSearch.vue", region: "order-search" },
  { title: "webmcp.ts — verbatim", file: "frontend/src/routes/webmcp/webmcp.ts", region: "webmcp-core" },
  { title: "searchOrders stand-in (harness)", file: "frontend/src/routes/webmcp/search-orders.ts" },
];
</script>

<template>
  <RouteNotes
    path="/webmcp"
    :what="[
      'A frontend tool opted into WebMCP: `useFrontendTool({ ..., webmcp: { annotations } })` mirrors `searchOrders` onto `document.modelContext` for browser agents, while the CopilotKit agent can still call it.',
    ]"
    :try-it="{
      prompts: ['Search my open orders'],
      expect: 'The agent calls searchOrders({ status: \'open\' }) and lists A-1001 and A-1004.',
      fail: 'The agent answers without calling the tool.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>

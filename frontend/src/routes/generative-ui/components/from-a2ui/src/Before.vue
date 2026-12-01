<!--
  Adopt from A2UI — "Before and after", Vue tab, "Before". Opening tag verbatim
  (runtime URL → this route's runtime); imports, closing tag and chat are harness.
  Not mounted by the demo: the "Runtime, before" block needs an a2ui runtime
  option this route's runtime does not set (the page's point is to remove it).
-->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider, vueBasicCatalog } from "@copilotkit/vue/v2"; // harness
</script>

<template>
  <!-- #region before -->
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-components-from-a2ui" :a2ui="{ catalog: vueBasicCatalog }">
  <!-- #endregion -->
    <div style="height: 100%"><CopilotChat /></div>
  </CopilotKitProvider>
</template>

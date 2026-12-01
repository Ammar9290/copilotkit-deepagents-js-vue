<!--
  harness: the JSON Render page's frontend is React only (@json-render/react). Without its renderer a Vue chat shows the agent's raw JSON spec — which is what this mount demonstrates.
  This file is the harness's, not the page's: the smallest Vue mount the
  page's prose implies — a provider pointed at this route's runtime and a plain
  CopilotChat. CopilotKitProvider (@copilotkit/vue 1.87.0) reads the runtime's
  /info and mounts the built-in renderer itself, so nothing else is wired.
-->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
</script>

<template>
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-json-render">
    <div style="height: 100%"><CopilotChat /></div>
  </CopilotKitProvider>
</template>

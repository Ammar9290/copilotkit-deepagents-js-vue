<!--
  harness: the Dynamic Schema page's only frontend code is a React <CopilotKit a2ui={{ catalog: myCatalog }}> line (myCatalog undefined); no catalog is registered here, so the A2UI basic catalog is used.
  This file is the harness's, not the page's: the smallest Vue mount the
  page's prose implies — a provider pointed at this route's runtime and a plain
  CopilotChat. CopilotKitProvider (@copilotkit/vue 1.87.0) reads the runtime's
  /info and mounts the built-in renderer itself, so nothing else is wired.
-->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
</script>

<template>
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-a2ui-dynamic-schema">
    <div style="height: 100%"><CopilotChat /></div>
  </CopilotKitProvider>
</template>

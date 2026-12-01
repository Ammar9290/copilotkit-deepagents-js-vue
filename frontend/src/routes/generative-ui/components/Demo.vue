<script setup lang="ts">
import { getCurrentInstance } from "vue";
import { GenerativeUIChart } from "@copilotkit/vue/v2/generative-ui/chart";
import { GenerativeUIMap } from "@copilotkit/vue/v2/generative-ui/map";

import DemoFrame from "@/components/DemoFrame.vue";

import App from "./App.vue";

// harness: the page installs these in its own src/main.ts (see ./main.ts). The
// harness entry is shared, so install them on the running app here.
const app = getCurrentInstance()!.appContext.app;
app.use(GenerativeUIChart).use(GenerativeUIMap);
</script>

<template>
  <DemoFrame
    parent-path="/generative-ui/components"
    subtitle="agent: default (BuiltInAgent, TanStack factory, gpt-6-luna) · standardUI · /api/pages/generative-ui-components"
  >
    <App />
  </DemoFrame>
</template>

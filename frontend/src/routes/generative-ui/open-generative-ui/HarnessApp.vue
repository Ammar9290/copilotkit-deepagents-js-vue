<!--
  harness: the Open Generative UI page prints its frontend in React only
  (`<CopilotKit runtimeUrl agent openGenerativeUI>`). This is the Vue
  equivalent of its "advanced" page.tsx, using the page's own (framework-neutral)
  sandbox-functions.ts verbatim on the Vue provider's `openGenerativeUI` prop —
  bound in camelCase: the kebab `:open-generative-ui` normalises to
  `openGenerativeUi` and is silently dropped as a stray attribute.
  The React `agent="open-gen-ui-advanced"` provider prop becomes CopilotChat's
  `agent-id` (Vue's provider has no `agent` prop).
-->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";

import { openGenUiSandboxFunctions } from "./sandbox-functions";
</script>

<template>
  <CopilotKitProvider
    runtime-url="/api/pages/generative-ui-open-generative-ui"
    :openGenerativeUI="{ sandboxFunctions: openGenUiSandboxFunctions }"
  >
    <div style="height: 100%"><CopilotChat agent-id="open-gen-ui-advanced" /></div>
  </CopilotKitProvider>
</template>

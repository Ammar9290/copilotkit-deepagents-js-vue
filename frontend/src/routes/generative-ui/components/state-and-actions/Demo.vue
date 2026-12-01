<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import App from "./src/App.vue";
</script>

<template>
  <DemoFrame
    parent-path="/generative-ui/components/state-and-actions"
    subtitle="agent: default → genui_agent (Deep Agent) · state: cart · function: addToCart · writable: CheckoutForm.email"
  >
    <App />
  </DemoFrame>
</template>

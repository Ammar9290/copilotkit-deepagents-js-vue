<script setup lang="ts">
import { CopilotChat } from "@copilotkit/vue/v2";
import { onBeforeUnmount, ref, watchEffect } from "vue";

import DemoFrame from "@/components/DemoFrame.vue";

import ThemedProvider from "./src/ThemedProvider.vue";

// harness: a light/dark switch. The page's dark-mode rule is "an ancestor has
// the `dark` class"; its index.html script (src/color-scheme.html) sets it on
// <html> from the OS setting. This toggles the same class.
const dark = ref(new URLSearchParams(location.search).has("dark"));
const initial = document.documentElement.classList.contains("dark");
watchEffect(() => document.documentElement.classList.toggle("dark", dark.value));
onBeforeUnmount(() => document.documentElement.classList.toggle("dark", initial));
</script>

<template>
  <DemoFrame
    parent-path="/generative-ui/components/theming"
    subtitle="agent: default → genui_agent (Deep Agent) · standardUI · theme: accent #d97706, radius 10px"
  >
    <div class="relative h-full">
      <button
        class="absolute top-2 left-2 z-10 rounded border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900"
        @click="dark = !dark"
      >
        {{ dark ? "Light" : "Dark" }} mode
      </button>
      <!-- harness: the page's provider renders <slot />; the chat goes in it. -->
      <ThemedProvider>
        <div style="height: 100%"><CopilotChat /></div>
      </ThemedProvider>
    </div>
  </DemoFrame>
</template>

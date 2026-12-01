<script setup lang="ts">
import { computed } from "vue";
import { RouterView, useRoute } from "vue-router";

import NavSidebar from "./components/NavSidebar.vue";

/**
 * The harness shell — NOT the doc's App.vue. Each doc page's own App.vue
 * (with its own <CopilotKitProvider>) lives inside that route's folder and is
 * mounted by its Demo.vue, so every demo runs the provider the page prints.
 *
 * `/…/demo-chat` routes render full-bleed with no sidebar, so they can be
 * screen-recorded without harness chrome in frame.
 */
const route = useRoute();
const isDemo = computed(() => route.meta.demo === true);
</script>

<template>
  <div v-if="isDemo" class="h-dvh overflow-hidden">
    <RouterView />
  </div>
  <template v-else>
    <NavSidebar />
    <main class="lg:pl-72">
      <div class="mx-auto max-w-5xl space-y-6 px-5 py-10 lg:px-8">
        <RouterView />
      </div>
    </main>
  </template>
</template>

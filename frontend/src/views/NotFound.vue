<script setup lang="ts">
import { RouterLink, useRoute } from "vue-router";

import Callout from "@/components/Callout.vue";

const route = useRoute();
</script>

<template>
  <Callout tone="warn" title="No route here">
    <p>
      Nothing is registered for <code>{{ route.fullPath }}</code>. If this is a doc page, its
      <code>src/routes{{ route.path }}/Notes.vue</code> has not been written yet.
    </p>
    <p><RouterLink to="/status" class="underline underline-offset-4">Status overview</RouterLink></p>
  </Callout>
</template>

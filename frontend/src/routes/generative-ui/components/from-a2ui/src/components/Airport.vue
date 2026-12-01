<!-- harness: the page never shows Airport (it says "your renderers stay as they are"). -->
<script setup lang="ts">
defineProps<{ code: string; city: string }>();
</script>

<template>
  <div class="inline-flex flex-col items-center rounded-lg border border-slate-300 px-4 py-2">
    <strong class="text-2xl tracking-wider">{{ code }}</strong>
    <span class="text-xs text-slate-500">{{ city }}</span>
  </div>
</template>

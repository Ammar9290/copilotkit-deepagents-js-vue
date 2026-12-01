<script setup lang="ts">
/**
 * harness: lists which of the page's verbatim snippet modules loaded on the
 * runtime, and the exact error for each that did not. Reads
 * `<basePath>/_harness/status` (server/lib/doc-glue.ts). Not doc code.
 */
import { onMounted, ref } from "vue";

const props = defineProps<{ url: string; title?: string }>();
interface Row { file: string; ok: boolean; error?: string; note?: string }
const rows = ref<Row[] | null>(null);
const err = ref("");
onMounted(async () => {
  try {
    const r = await fetch(props.url);
    rows.value = (await r.json()) as Row[];
  } catch (e) {
    err.value = String(e);
  }
});
</script>

<template>
  <div class="border-t border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900">
    <div class="mb-1 font-semibold text-slate-600 dark:text-slate-300">{{ title ?? "Page snippets loaded on the runtime (harness)" }}</div>
    <div v-if="err" class="text-red-600">{{ err }}</div>
    <ul v-else-if="rows" class="space-y-0.5 font-mono">
      <li v-for="r in rows" :key="r.file">
        <span :class="r.ok ? 'text-emerald-600' : 'text-red-600'">{{ r.ok ? "✓" : "✗" }}</span>
        {{ r.file }}
        <span v-if="r.note" class="text-slate-500">— {{ r.note }}</span>
        <span v-if="r.error" class="text-red-600">— {{ r.error }}</span>
      </li>
    </ul>
  </div>
</template>

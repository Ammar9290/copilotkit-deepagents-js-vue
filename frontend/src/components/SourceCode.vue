<script setup lang="ts">
import { ref, watchEffect } from "vue";

import { languageFor } from "@/lib/highlight";
import { readSource, type SourceFile } from "@/lib/source";

import CodeFigure from "./CodeFigure.vue";

/**
 * A file from this repository, read off disk on every render via the dev
 * server — so what you see is what runs. Compare it against the doc page.
 */
const props = defineProps<{
  /** Repo-relative path, e.g. "backend/src/sample.ts". */
  file: string;
  /** Optional `#region <name>` to slice out. */
  region?: string;
}>();

const source = ref<SourceFile | null>(null);
watchEffect(async () => {
  source.value = await readSource(props.file, props.region);
});

function caption(s: SourceFile): string {
  return s.lineRange ? `${s.path}  ·  lines ${s.lineRange.start}–${s.lineRange.end}` : s.path;
}
</script>

<template>
  <CodeFigure
    v-if="source"
    :code="source.code"
    :caption="caption(source)"
    :language="languageFor(file)"
    :note="source.error"
  />
  <div v-else class="h-24 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
</template>

<script setup lang="ts">
import { computed } from "vue";

import { findRoute } from "@/lib/nav-config";

import Callout from "./Callout.vue";
import Md from "./Md.vue";
import Panel from "./Panel.vue";
import RouteHeader from "./RouteHeader.vue";
import SourceCode from "./SourceCode.vue";
import TryIt from "./TryIt.vue";

/**
 * The notes page every doc route shares: header, what it shows, how to drive
 * it, every place the doc page and the installed packages disagree, and the
 * repo's own source read off disk.
 *
 * Text props accept inline `code`, **bold** and [links](url).
 * A finding's `tone`: `warn` = breaks or misleads a reader who follows the
 * page; `info` = an ambiguity the route had to resolve by inference.
 */
export interface Finding {
  title: string;
  tone?: "info" | "warn";
  body: string | string[];
}

export interface SourceRef {
  title: string;
  file: string;
  region?: string;
  description?: string;
}

const props = withDefaults(
  defineProps<{
    path: string;
    what: string | string[];
    tryIt?: { prompts: string[]; expect: string; fail?: string };
    sources?: SourceRef[];
    findings?: Finding[];
  }>(),
  { sources: () => [], findings: () => [] },
);

const route = computed(() => findRoute(props.path));
const whatParas = computed(() => (Array.isArray(props.what) ? props.what : [props.what]));
const paras = (b: string | string[]) => (Array.isArray(b) ? b : [b]);
</script>

<template>
  <RouteHeader :path="path" />

  <Panel title="What it demonstrates">
    <div class="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
      <Md v-for="(p, i) in whatParas" :key="i" :text="p" />
    </div>
    <div v-if="tryIt" class="mt-4">
      <TryIt v-bind="tryIt" />
    </div>
  </Panel>

  <Callout v-if="route?.noVueCode" tone="warn" title="The page prints no Vue code">
    <p>
      This is a Vue doc page, but every frontend snippet on it is React (or another framework). There is
      nothing for a Vue reader to copy, so the route shows what the page prints and records that as the
      finding rather than inventing a Vue port.
    </p>
  </Callout>

  <Callout v-if="route?.noTsBackend" tone="warn" title="The page prints no TypeScript backend">
    <p>
      Every backend snippet on this page is Python (or there is none). The Deep Agent below was written by this
      repo in TypeScript to the shape the page describes — not copied from it.
    </p>
  </Callout>

  <Panel
    v-if="findings.length"
    title="Doc vs. implementation"
    :description="`${findings.length} finding${findings.length === 1 ? '' : 's'} — checked against the installed packages.`"
  >
    <div class="space-y-3">
      <Callout v-for="f in findings" :key="f.title" :tone="f.tone ?? 'info'" :title="f.title">
        <Md v-for="(p, i) in paras(f.body)" :key="i" :text="p" />
      </Callout>
    </div>
  </Panel>

  <slot />

  <Panel v-for="s in sources" :key="`${s.file}#${s.region ?? ''}`" :title="s.title" :description="s.description">
    <SourceCode :file="s.file" :region="s.region" />
  </Panel>
</template>

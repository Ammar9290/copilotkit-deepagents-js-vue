<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";

import Panel from "@/components/Panel.vue";
import StatusBadge from "@/components/StatusBadge.vue";
import { NAV, ALL_ROUTES, docUrl, type RouteStatus } from "@/lib/nav-config";

const ORDER: RouteStatus[] = ["working", "partial", "broken", "reference", "not-started"];
const counts = computed(() =>
  ORDER.map((s) => [s, ALL_ROUTES.filter((r) => r.status === s).length] as const),
);
</script>

<template>
  <header class="border-b border-slate-200 pb-5 dark:border-slate-800">
    <h1 class="text-2xl font-semibold tracking-tight">Status overview</h1>
    <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
      Every doc page this repo tracks, its route and its current QA status. Same data as README §8.
    </p>
    <div class="mt-4 flex flex-wrap gap-2">
      <span v-for="[s, n] in counts" :key="s" class="inline-flex items-center gap-1.5 text-sm">
        <StatusBadge :status="s" /> <span class="text-slate-600 dark:text-slate-400">{{ n }}</span>
      </span>
    </div>
  </header>

  <Panel v-for="group in NAV" :key="group.title" :title="group.title">
    <div class="overflow-x-auto">
      <table class="w-full min-w-[40rem] text-left text-sm">
        <thead>
          <tr class="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800">
            <th class="pb-2 pr-4 font-medium">Doc page</th>
            <th class="pb-2 pr-4 font-medium">Route</th>
            <th class="pb-2 pr-4 font-medium">Status</th>
            <th class="pb-2 font-medium">Notes</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
          <tr v-for="r in group.routes" :key="r.path" class="align-top">
            <td class="py-2.5 pr-4">
              <a :href="docUrl(r)" target="_blank" rel="noreferrer" class="text-[var(--accent)] underline underline-offset-4">
                {{ r.title }}
              </a>
            </td>
            <td class="py-2.5 pr-4 font-mono text-xs">
              <RouterLink :to="r.path" class="underline underline-offset-4">{{ r.path }}</RouterLink>
            </td>
            <td class="py-2.5 pr-4"><StatusBadge :status="r.status" /></td>
            <td class="py-2.5 text-slate-600 dark:text-slate-400">{{ r.statusNote ?? "" }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </Panel>
</template>

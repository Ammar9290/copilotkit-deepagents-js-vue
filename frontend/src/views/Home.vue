<script setup lang="ts">
import { onMounted, ref } from "vue";
import { RouterLink } from "vue-router";

import Callout from "@/components/Callout.vue";
import KeyValue from "@/components/KeyValue.vue";
import Panel from "@/components/Panel.vue";
import RouteHeader from "@/components/RouteHeader.vue";
import StatusBadge from "@/components/StatusBadge.vue";
import { ALL_ROUTES, DOCS_ROOT } from "@/lib/nav-config";

const ROUTES_WITH_DEMOS = ALL_ROUTES.filter((r) => r.hasDemo);
const count = (s: string) => ALL_ROUTES.filter((r) => r.status === s).length;

/** Live probe of the runtime: which page runtimes are mounted on :8611. */
const runtimes = ref<string[] | null>(null);
const runtimeError = ref<string | null>(null);
onMounted(async () => {
  try {
    const res = await fetch("/api/pages/sample/info");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const info = await res.json();
    runtimes.value = Object.keys(info.agents ?? {});
  } catch (e) {
    runtimeError.value = String(e);
  }
});
</script>

<template>
  <RouteHeader path="/" />

  <Panel title="What this is">
    <div class="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
      <p>
        A working implementation of every page in the Vue + Deep Agents docs this repo tracks, one route each.
        Each route pairs notes with the repo's own source — read off disk on render, so what you see is what
        runs — and links a chrome-free <code>/demo-chat</code> that the autorecorder films.
      </p>
      <p>
        Three processes: the <strong>Vue app</strong> (Vite, :5210), the <strong>Copilot Runtime</strong>
        (Node, :8611 — the Quickstart's <code>server.ts</code>, extended to mount one runtime per page), and the
        <strong>Deep Agents</strong> (<code>createDeepAgent</code> graphs on the LangGraph JS dev server, :8612).
      </p>
      <p>
        Snippets are used <strong>verbatim</strong>. Where a page's code is broken, it stays broken and the route
        says why. Nothing is fixed.
      </p>
    </div>
    <div class="mt-4">
      <KeyValue
        :rows="[
          ['Doc root', DOCS_ROOT],
          ['Frontend', 'Vue 3 + @copilotkit/vue/v2'],
          ['Runtime', 'http://localhost:8611 (proxied at /api)'],
          ['Agent server', 'http://localhost:8612 (LangGraph JS dev)'],
          ['Status', `${count('working')} working · ${count('partial')} partial · ${count('broken')} broken · ${count('reference')} reference · ${count('not-started')} not started`],
        ]"
      />
    </div>
  </Panel>

  <Callout v-if="runtimeError" tone="warn" title="Runtime not reachable">
    <p>
      <code>/api/pages/sample/info</code> failed ({{ runtimeError }}). Start it with
      <code>cd frontend &amp;&amp; npm run dev:runtime</code>.
    </p>
  </Callout>
  <Callout v-else-if="runtimes" tone="success" title="Runtime reachable">
    <p>The shared Deep Agent runtime answers <code>/info</code> with agents: {{ runtimes.join(", ") }}.</p>
  </Callout>

  <Panel title="Routes with a live demo">
    <div class="overflow-x-auto">
      <table class="w-full min-w-[34rem] text-left text-sm">
        <thead>
          <tr class="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800">
            <th class="pb-2 pr-4 font-medium">Route</th>
            <th class="pb-2 pr-4 font-medium">Path</th>
            <th class="pb-2 font-medium">Status</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
          <tr v-for="r in ROUTES_WITH_DEMOS" :key="r.path">
            <td class="py-2 pr-4">
              <RouterLink :to="r.path" class="text-[var(--accent)] underline underline-offset-4">{{ r.title }}</RouterLink>
            </td>
            <td class="py-2 pr-4 font-mono text-xs text-slate-600 dark:text-slate-400">{{ r.path }}</td>
            <td class="py-2"><StatusBadge :status="r.status" /></td>
          </tr>
        </tbody>
      </table>
    </div>
  </Panel>

  <Callout title="Where to start">
    <p>
      <RouterLink to="/quickstart" class="underline underline-offset-4">Quickstart</RouterLink> proves the runtime
      is connected in one message. The
      <RouterLink to="/status" class="underline underline-offset-4">Status overview</RouterLink> is the QA table.
    </p>
  </Callout>
</template>

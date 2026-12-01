<!-- harness: runs exportA2UICatalog on this route's two catalogs in the browser, to check the page's export and Valibot claims at runtime. -->
<script setup lang="ts">
import { exportA2UICatalog } from "@copilotkit/vue/v2/generative-ui";

import { shopUI } from "./src/shop-ui";
import { valibotExport } from "./src/snippets/valibot-catalog";

function run(f: () => unknown): string {
  try {
    return JSON.stringify(f(), null, 2);
  } catch (e) {
    return `threw: ${String(e)}`;
  }
}
// @ts-expect-error — 1.87.0 types reject a Vue SFC catalog here (see the finding); runtime is what is checked.
const shop = run(() => exportA2UICatalog(shopUI, { title: "Acme shop" }));
const valibot = run(valibotExport);
</script>

<template>
  <div class="grid gap-4 md:grid-cols-2">
    <div>
      <h3 class="mb-1 text-sm font-semibold">exportA2UICatalog(shopUI) — zod</h3>
      <pre class="max-h-96 overflow-auto rounded bg-slate-100 p-3 text-xs dark:bg-slate-900">{{ shop }}</pre>
    </div>
    <div>
      <h3 class="mb-1 text-sm font-semibold">exportA2UICatalog(valibotUI) — Valibot</h3>
      <pre class="max-h-96 overflow-auto rounded bg-slate-100 p-3 text-xs dark:bg-slate-900">{{ valibot }}</pre>
    </div>
  </div>
</template>

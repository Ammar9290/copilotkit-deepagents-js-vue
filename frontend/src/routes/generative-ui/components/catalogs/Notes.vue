<script setup lang="ts">
import Panel from "@/components/Panel.vue";
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

import ExportCheck from "./ExportCheck.vue";

const findings: Finding[] = [
  {
    title: "`exportA2UICatalog` does not type-check with a Vue catalog",
    tone: "warn",
    body: [
      "In `@copilotkit/vue` 1.87.0, `exportA2UICatalog` is re-exported from `@copilotkit/shared/generative-ui`, whose parameter type wants `GenerativeUIAnyComponent`. A catalog built by the Vue `createGenerativeUI` from SFCs is rejected: `TS2345 … Type 'Component' is not assignable to type 'GenerativeUIAnyComponent'` — for this page's own zod `shopUI` and for the Valibot one alike.",
      "At runtime it works: the panel below calls it on both catalogs in the browser and prints the A2UI catalog JSON. So a TypeScript reader following the page hits a compile error on a call that would have run.",
    ],
  },
  {
    title: "The Vue export snippet uses `fs` in a browser app",
    tone: "warn",
    body: "`fs.writeFileSync(\"acme-catalog.json\", …)` with no import, in a Vue (Vite, browser) project. The catalog imports `.vue` files, so it cannot simply be run from a Node script either. Only the React Native tab adapts this (`console.log`). It also uses `appUI`, which on this page is the Combine example with undefined `cartUI`, `Hero` and `z` (vue-tsc: TS2304 ×4).",
  },
  {
    title: "\"Type your components\" uses an undefined `shopUI`",
    body: "The Vue function-component example has no import of `shopUI` (TS2304), so the point it makes (`props.color` is a type error) is not demonstrable as printed — with `shopUI` unresolved the whole type is `any` and `props.color` passes.",
  },
  {
    title: "Provider snippet is an unclosed opening tag",
    body: "\"Then give it to the provider\" prints only `<CopilotKitProvider runtime-url=\"/api/copilotkit\" :generativeUI=\"{ ui: shopUI }\">` — no import, no closing tag, no chat. `src/App.vue` here closes it and adds a chat (marked harness).",
  },
  {
    title: "The catalog presumes a product tool the page never shows",
    body: "`ProductCard`'s description says \"Copy every value from a product of a tool result\". No backend appears on the page. `genui_agent` (this repo's Deep Agent) has a `search_products` tool so the description has something to point at.",
  },
  {
    title: "What works as printed",
    body: [
      "`ProductGrid.vue`, `ProductCard.vue` and `src/shop-ui.ts` are verbatim and render: \"Show me cheap running shoes\" → `search_products` → a `render_ui` call that builds a ProductGrid of ProductCards in the chat. The named slot `children` receives the child cards.",
      "Valibot via `toStandardJsonSchema` is accepted by `createGenerativeUI` and exports (panel below).",
      "Model reliability: with `gpt-4o` (this repo's default Deep Agent model) one run in two was rejected by the runtime (`component \"root\": unknown prop \"props\"` — the model nested the props). The run ends after `render_ui`, so the agent cannot retry in the same turn; ask again.",
    ],
  },
  {
    title: "Links that leave the Vue section",
    body: "\"use overrides\" and \"Next: start from the standard catalog\" go to `/generative-ui/components/standard-catalog…` without the `/vue/deepagents` prefix.",
  },
];

const sources: SourceRef[] = [
  { title: "src/shop-ui.ts — verbatim", file: "frontend/src/routes/generative-ui/components/catalogs/src/shop-ui.ts" },
  { title: "src/components/ProductGrid.vue — verbatim", file: "frontend/src/routes/generative-ui/components/catalogs/src/components/ProductGrid.vue" },
  { title: "src/components/ProductCard.vue — verbatim", file: "frontend/src/routes/generative-ui/components/catalogs/src/components/ProductCard.vue" },
  { title: "src/App.vue — the provider line, closed by the harness", file: "frontend/src/routes/generative-ui/components/catalogs/src/App.vue" },
  { title: "Type your components — verbatim (not executed)", file: "frontend/src/routes/generative-ui/components/catalogs/src/snippets/type-your-components.ts" },
  { title: "Combine + export — verbatim (not executed)", file: "frontend/src/routes/generative-ui/components/catalogs/src/snippets/combine-and-export.ts" },
  { title: "Valibot props line, wrapped by the harness", file: "frontend/src/routes/generative-ui/components/catalogs/src/snippets/valibot-catalog.ts" },
  { title: "functions: fragment (2026-12-08 page), wrapped by the harness", file: "frontend/src/routes/generative-ui/components/catalogs/src/snippets/functions-fragment.ts", region: "functions" },
  { title: "Runtime — genui_agent as default", file: "frontend/server/runtimes/generative-ui-components-catalogs.ts", region: "runtime" },
  { title: "genui_agent — the Deep Agent (repo-authored)", file: "backend/src/genui.ts", region: "genui-agent" },
];
</script>

<template>
  <RouteNotes
    path="/generative-ui/components/catalogs"
    :what="[
      'A catalog of your own Vue components: `createGenerativeUI({ id, components })`, where each entry has the SFC, a description for the model, a zod props schema and optional slots. The provider sends it on every run; the agent can only render what is in it.',
      'The demo gives the provider `shopUI` (ProductGrid + ProductCard) and talks to the Deep Agent `genui_agent`, which has a product search tool.',
    ]"
    :try-it="{
      prompts: ['Show me cheap running shoes'],
      expect: 'A ProductGrid with a ProductCard (image, name, price) per cheap shoe appears in the chat.',
      fail: 'Nothing renders: the model sent a malformed operation (gpt-4o does this sometimes; the rejected reason is in the run response). Ask again.',
    }"
    :findings="findings"
    :sources="sources"
  >
    <Panel title="Live check: exportA2UICatalog in the browser" description="Runs the page's export call (minus fs) on this route's zod and Valibot catalogs.">
      <ExportCheck />
    </Panel>
  </RouteNotes>
</template>

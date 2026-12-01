<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const B = "frontend/src/routes/generative-ui/components/standard-catalog/src";

const findings: Finding[] = [
  {
    title: "\"`Chart` works out of the box\" — not in Vue",
    tone: "warn",
    body: [
      "The bullet opens with \"It uses `recharts`, which comes with CopilotKit\" (React), then says that in Vue `Chart` needs `chart.js` and `app.use(GenerativeUIChart)`. The page's Vue provider snippet installs neither.",
      "Running that snippet as printed, \"Show a card titled Q3 sales with a bar chart…\" renders the Card with the chart's data as a plain month/sales **table** — the documented fallback, not a chart.",
    ],
  },
  {
    title: "All 69 component links leave the Vue section; none has a Vue-scoped page",
    tone: "warn",
    body: "Every link in \"What is in it\" goes to `/generative-ui/components/standard-catalog/<name>` with no `/vue/deepagents` prefix. The `/vue/deepagents/…/standard-catalog/<name>` equivalents are 404 (checked `box`, `table`). The unscoped pages load as HTML, but their `.md` returns \"Not found\". The page also embeds a `<StandardCatalog />` widget that the markdown cannot show.",
  },
  {
    title: "\"Add your own components\" uses undefined names",
    body: "`ProductCard` and `productSchema` appear nowhere on the page (TS2304 ×2). `snippets/add-your-own.ts` keeps it verbatim and is not executed.",
  },
  {
    title: "\"Drop components\" has no imports; the typed `omit` holds",
    body: "The block (shared by every framework) uses `createGenerativeUI` and `standardUI` without imports. With the one import added, `standardUI.omit([\"Map\", \"Video\", \"HtmlView\"])` compiles and `omit([\"Mapp\"])` is a type error, as claimed (checked with `@ts-expect-error` under vue-tsc).",
  },
  {
    title: "Replace a component: works",
    body: "`MyCard.vue` (two named slots `child`/`children`) with `overrides: { Card: { component: MyCard } }` compiles, and the agent's `Card` renders with MyCard's `rounded-2xl border p-6 shadow-sm` box. The page shows no provider for `appUI`; `OverrideProvider.vue` is the harness's copy of the printed one with `ui: appUI`.",
  },
  {
    title: "Small things",
    body: [
      "The Vue \"Use it as it is\" block has no file name and renders `<slot />` — the reader must supply the chat.",
      "The React Native callout links to `/vue/deepagents/react-native…` (404).",
    ],
  },
];

const sources: SourceRef[] = [
  { title: "src/StandardProvider.vue — \"Use it as it is\", verbatim (runtime URL)", file: `${B}/StandardProvider.vue` },
  { title: "src/components/MyCard.vue — verbatim", file: `${B}/components/MyCard.vue` },
  { title: "src/app-ui.ts — overrides, verbatim", file: `${B}/app-ui.ts` },
  { title: "src/OverrideProvider.vue — harness", file: `${B}/OverrideProvider.vue` },
  { title: "snippets/add-your-own.ts — verbatim (not executed)", file: `${B}/snippets/add-your-own.ts` },
  { title: "snippets/drop-components.ts — verbatim + one import", file: `${B}/snippets/drop-components.ts` },
  { title: "Demo.vue — tabs (harness)", file: "frontend/src/routes/generative-ui/components/standard-catalog/Demo.vue" },
  { title: "Runtime — genui_agent as default", file: "frontend/server/runtimes/generative-ui-components-standard-catalog.ts", region: "runtime" },
];

const what = [
  "`standardUI`: 69 ready-made components (layout, text, inputs, tables, charts, maps…) the agent already knows. Extend it with your own components, drop entries with `omit`, or swap a component's implementation with `overrides` while the agent sees the same props.",
  "The demo has two tabs: the provider exactly as the page prints it, and the `overrides` catalog (Card → MyCard). Neither installs the chart plugin, because the page's Vue snippets do not.",
];
const tryIt = {
  prompts: [
    "Show a card titled Q3 sales with a bar chart of July 120, August 150, September 90",
    "Show a card titled Hello with one line of text",
  ],
  expect: "Tab 1: a Card whose chart shows as a data table (no chart plugin). Tab 2 (?tab=override): the Card renders as MyCard — rounded, bordered, shadowed.",
  fail: "Nothing renders: a rejected operation (see the run response); ask again.",
};
</script>

<template>
  <RouteNotes
    path="/generative-ui/components/standard-catalog"
    :what="what"
    :try-it="tryIt"
    :findings="findings"
    :sources="sources"
  />
</template>

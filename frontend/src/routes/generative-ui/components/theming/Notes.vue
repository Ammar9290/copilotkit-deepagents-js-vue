<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const B = "frontend/src/routes/generative-ui/components/theming/src";

const findings: Finding[] = [
  {
    title: "Works as printed",
    body: [
      "With the page's provider (`theme` = accent `#d97706`, radius `10px`), a generated Button renders amber and the Card/slider use the theme. Setting the `dark` class on `<html>` switches the same surface to dark colors with the accent kept — the page's \"ancestor has the `dark` class\" rule.",
      "Typed keys hold: `\"--a2ui-color-acent\"` is a type error, and the `dark: {…}` and `mapStyle` fragments type-check as `GenerativeUITheme` (`theme-checks.ts`, vue-tsc, 1.87.0).",
    ],
  },
  {
    title: "Inter is named but never loaded",
    body: "`\"--a2ui-font-family\": \"Inter, sans-serif\"` — the page never says to load Inter, so without it installed the font silently falls back to sans-serif (as in this demo).",
  },
  {
    title: "\"Keep `theme` in a `ref`\" has no code",
    body: "The Vue tab says the binding is reactive if `theme` is a ref, but its snippet uses a plain `const`. Not exercised here.",
  },
  {
    title: "The dark-mode script goes in `index.html`",
    body: "The Vue `index.html` `<head>` script could not be applied (the harness's index.html is shared); it is kept verbatim in `src/color-scheme.html`, and the demo's toggle sets the same class. `?dark` opens the demo in dark mode.",
  },
  {
    title: "Fragments shared by every framework",
    body: "\"Colors for each mode\" and \"The map\" are ```tsx blocks of bare object properties (`theme: { … }`) used under the Vue tab as well. The `dark` per-mode values and the map style were type-checked but not rendered; the CSS `.a2ui-surface` alternative was not checked.",
  },
  {
    title: "Link",
    body: "The React Native callout links to `/vue/deepagents/react-native…` (404).",
  },
];

const sources: SourceRef[] = [
  { title: "src/ThemedProvider.vue — verbatim (runtime URL)", file: `${B}/ThemedProvider.vue` },
  { title: "src/theme.ts — verbatim", file: `${B}/theme.ts` },
  { title: "src/theme-checks.ts — harness type checks of the fragments", file: `${B}/theme-checks.ts` },
  { title: "src/color-scheme.html — the index.html script, verbatim (not applied)", file: `${B}/color-scheme.html` },
  { title: "Demo.vue — dark toggle (harness)", file: "frontend/src/routes/generative-ui/components/theming/Demo.vue" },
  { title: "Runtime — genui_agent as default", file: "frontend/server/runtimes/generative-ui-components-theming.ts", region: "runtime" },
];

const what = [
  "Every color, radius, shadow and font of the standard components is an `--a2ui-*` CSS variable. The provider's `theme` sets them on each surface; a `dark` sub-object overrides them when an ancestor has the `dark` class.",
  "The demo uses the page's provider verbatim with a chat in its slot, plus a light/dark toggle.",
];
const tryIt = {
  prompts: ["Show a card with a Subscribe button and a seats slider"],
  expect: "A Card with a slider and an amber (#d97706) Subscribe button. Press “Dark mode”: the card turns dark, the button stays amber.",
  fail: "A neutral button: the theme did not reach the surface (check `:generativeUI` is camelCase).",
};
</script>

<template>
  <RouteNotes path="/generative-ui/components/theming" :what="what" :try-it="tryIt" :findings="findings" :sources="sources" />
</template>

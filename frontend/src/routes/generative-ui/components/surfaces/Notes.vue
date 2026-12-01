<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "FeaturedProducts.vue imports three files the page never shows",
    tone: "warn",
    body: [
      "`../product` (the `Product` type), `../shop-ui` and `./ProductRow.vue`. `shop-ui` is the Catalogs page's file (copied here verbatim, with its two components); `product.ts` and `ProductRow.vue` appear on no page and are harness-written.",
      "The recommendations snippet reads `product.id` and `product.name`, so the harness `Product` has an `id` — while the catalog's ProductCard uses `name/price/imageUrl` and the State-and-actions page uses `productId`. The page never says which.",
    ],
  },
  {
    title: "Two Vue blocks have no file name",
    body: "The provider with `errorBoundary` (imports `./components/RetryFallback.vue` and `./shop-ui`, renders `<slot />`) and the per-item recommendations component. Here they are `src/ShopProvider.vue` and `src/components/ProductRecommendations.vue`, named from their relative imports.",
  },
  {
    title: "What works as printed (Deep Agent, 2026-11-13)",
    body: [
      "\"Show me cheap running shoes in the featured row\" → `search_products` → `render_ui` with target `featured`: the harness `ProductRow` (the default-slot fallback) is replaced by a ProductGrid of the cheap shoes. \"Show the featured products again\" → a `deleteSurface`, and the fallback row is back. Exactly what the page promises.",
      "The run's envelope lists every mounted target with its description and component limit (`featured` → `[\"ProductGrid\",\"ProductCard\"]`, `recommendations-p-104`, `sidebar-notes`, `chat`), as \"What the agent knows about surfaces\" says.",
      "`RetryFallback.vue` and the `errorBoundary` config type-check against 1.87.0 (`GenerativeUIErrorFallbackProps`, `GenerativeUIErrorInfo`). The fallback itself was not triggered — no component threw.",
    ],
  },
  {
    title: "Nothing comes back in the chat",
    body: "With a Deep Agent, `render_ui` is a frontend tool, so the LangGraph run stops after the call: the page changes but the chat shows only the user message. The page does not say whether the agent should follow up in text.",
  },
  {
    title: "Model reliability",
    body: "gpt-4o (this repo's Deep Agent default) sometimes nests props (`unknown prop \"props\"`) and the runtime rejects the operation; the reason goes into the tool result, but the run has already ended. Ask again.",
  },
  {
    title: "Links",
    body: "\"Errors on the device\", \"Compose a screen with no chat\" and the other React Native guide links point to `/vue/deepagents/react-native…`, which is a 404.",
  },
];

const sources: SourceRef[] = [
  { title: "src/components/FeaturedProducts.vue — verbatim", file: "frontend/src/routes/generative-ui/components/surfaces/src/components/FeaturedProducts.vue" },
  { title: "src/ShopProvider.vue — errorBoundary provider, verbatim (runtime URL)", file: "frontend/src/routes/generative-ui/components/surfaces/src/ShopProvider.vue" },
  { title: "src/components/RetryFallback.vue — verbatim", file: "frontend/src/routes/generative-ui/components/surfaces/src/components/RetryFallback.vue" },
  { title: "src/components/ProductRecommendations.vue — one target per item, verbatim", file: "frontend/src/routes/generative-ui/components/surfaces/src/components/ProductRecommendations.vue" },
  { title: "src/App.vue — harness page (includes the autoScroll one-liner)", file: "frontend/src/routes/generative-ui/components/surfaces/src/App.vue" },
  { title: "src/product.ts — harness", file: "frontend/src/routes/generative-ui/components/surfaces/src/product.ts" },
  { title: "src/components/ProductRow.vue — harness", file: "frontend/src/routes/generative-ui/components/surfaces/src/components/ProductRow.vue" },
  { title: "src/shop-ui.ts — from the Catalogs page", file: "frontend/src/routes/generative-ui/components/surfaces/src/shop-ui.ts" },
  { title: "Runtime — genui_agent as default", file: "frontend/server/runtimes/generative-ui-components-surfaces.ts", region: "runtime" },
];
</script>

<template>
  <RouteNotes
    path="/generative-ui/components/surfaces"
    :what="[
      'Named areas of the page the agent can render into. `<GenerativeUISurface id description :components>` registers a target while it is mounted; its default slot is the fallback until the agent renders there, and again after the agent deletes its surface.',
      'The demo is a small shop page: a Featured row (`featured`, limited to ProductGrid/ProductCard), a per-product recommendations target, a notes target with `:auto-scroll=&quot;false&quot;`, and a chat. The provider has the page\'s `errorBoundary`.',
    ]"
    :try-it="{
      prompts: ['Show me cheap running shoes in the featured row', 'Show the featured products again'],
      expect: 'The Featured row swaps from the three default products to a grid of cheap shoes; the second prompt deletes the surface and the default row returns.',
      fail: 'Row unchanged: check the run response for a rejected operation (gpt-4o sometimes sends malformed props) and ask again.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>

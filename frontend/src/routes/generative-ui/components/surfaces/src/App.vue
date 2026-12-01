<!--
  harness: the Surfaces page has no App. This composes its pieces into one
  shop page: the provider (ShopProvider.vue), the featured row
  (FeaturedProducts.vue), a notes target with the page's `:auto-scroll="false"`
  one-liner, the per-product recommendations target, and a chat.
-->
<script setup lang="ts">
import { CopilotChat } from "@copilotkit/vue/v2";
import { GenerativeUISurface } from "@copilotkit/vue/v2/generative-ui";

import FeaturedProducts from "./components/FeaturedProducts.vue";
import ProductRecommendations from "./components/ProductRecommendations.vue";
import type { Product } from "./product";
import ShopProvider from "./ShopProvider.vue";

const img = (name: string) => `https://placehold.co/240x160/png?text=${encodeURIComponent(name)}`;
const featured: Product[] = [
  { id: "p-202", name: "Down Puffer", price: 199, imageUrl: img("Down Puffer") },
  { id: "p-104", name: "Marathon Pro", price: 149, imageUrl: img("Marathon Pro") },
  { id: "p-201", name: "Rain Shell", price: 89, imageUrl: img("Rain Shell") },
];
const current = featured[1];
</script>

<template>
  <ShopProvider>
    <div class="grid h-full grid-cols-[1fr_420px]">
      <main class="space-y-6 overflow-y-auto p-6">
        <section>
          <h2 class="mb-2 text-lg font-semibold">Featured products</h2>
          <FeaturedProducts :products="featured" />
        </section>
        <section>
          <h2 class="mb-2 text-lg font-semibold">You might also like ({{ current.name }})</h2>
          <ProductRecommendations :product="current" />
        </section>
        <section>
          <h2 class="mb-2 text-lg font-semibold">Notes</h2>
          <GenerativeUISurface id="sidebar-notes" :auto-scroll="false" />
        </section>
      </main>
      <aside class="min-h-0 border-l border-slate-200">
        <CopilotChat />
      </aside>
    </div>
  </ShopProvider>
</template>

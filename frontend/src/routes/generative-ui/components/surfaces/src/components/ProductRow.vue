<!-- harness: FeaturedProducts.vue renders <ProductRow :products>, which no page shows. -->
<script setup lang="ts">
import type { Product } from "../product";

defineProps<{ products: Product[] }>();
</script>

<template>
  <div class="flex gap-3 overflow-x-auto">
    <article v-for="p in products" :key="p.id" class="w-40 shrink-0 rounded-lg border border-slate-200 p-2 text-sm">
      <img :src="p.imageUrl" :alt="p.name" class="rounded" />
      <h4 class="mt-1 font-medium">{{ p.name }}</h4>
      <p>${{ p.price }}</p>
    </article>
  </div>
</template>

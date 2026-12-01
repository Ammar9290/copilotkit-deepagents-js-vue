<!--
  harness: the page has no App. Provider (runtime URL → this route's runtime)
  with the merged catalog, the page's CartState and CartActions mounted inside
  it, a cart readout so the click is visible, and a chat.
-->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";

import CartActions from "./CartActions.vue";
import CartState from "./CartState.vue";
import { useCartStore } from "./cart-store";
import { shopUI } from "./shop-ui";

const cart = useCartStore();
</script>

<template>
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-components-state-and-actions" :generativeUI="{ ui: shopUI }">
    <CartState />
    <CartActions />
    <div class="grid h-full grid-cols-[1fr_280px]">
      <div class="min-h-0"><CopilotChat /></div>
      <aside class="border-l border-slate-200 p-4 text-sm" data-testid="cart">
        <h2 class="mb-2 font-semibold">Cart (app state)</h2>
        <p v-if="!cart.items.length" class="text-slate-500">Empty</p>
        <ul>
          <li v-for="i in cart.items" :key="i.productId">{{ i.productId }} × {{ i.quantity }}</li>
        </ul>
      </aside>
    </div>
  </CopilotKitProvider>
</template>

<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const B = "frontend/src/routes/generative-ui/components/state-and-actions/src";

const findings: Finding[] = [
  {
    title: "`src/shop-ui.ts` is printed twice, differently, and without imports",
    tone: "warn",
    body: [
      "\"Show live app state\" gives `src/shop-ui.ts` with `state` + `bind` (ProductCard props `productId, name, inCart`); \"Run your code on a click\" gives `src/shop-ui.ts` with `functions` + `events` (props `productId, name`, no state). Neither has an import (`z`, `createGenerativeUI`, `ProductCard` → TS2304), and the `bind` callback's parameters fall to implicit `any` (TS7006/TS7031) once the imports are missing.",
      "A reader must merge them by hand. `src/shop-ui.ts` here is that merge — the page's lines unchanged plus the imports and the `writable` CheckoutForm entry, each harness line marked. The two printed versions are kept in `snippets/` for comparison.",
    ],
  },
  {
    title: "The Vue ProductCard never reads `inCart`",
    tone: "warn",
    body: "The state section says the SFC reads the bound prop as `defineProps<{ productId; name; inCart }>`, but the only ProductCard.vue the page prints (in the click section) declares `productId, name, onAddToCart` — no `inCart`. Running it verbatim, the cart count is bound and kept current (the cart panel shows it) but never shown on the card.",
  },
  {
    title: "`./cart-store` / `useCartStore` is never shown",
    body: "Both composable snippets import `useCartStore` from `./cart-store`. It reads like Pinia, which is never installed or mentioned. `src/cart-store.ts` here is a minimal reactive store with `items` and `addItem` (harness).",
  },
  {
    title: "The script-only snippets log a Vue warning",
    body: "The `useGenerativeUIState` and `useGenerativeUIFunction` blocks are SFCs with only `<script setup>`. Mounted as components (the page says \"call it in a component inside `CopilotKitProvider`\"), each logs `[Vue warn]: Component is missing template or render function`. They still work.",
  },
  {
    title: "What works (Deep Agent, 2026-11-13)",
    body: [
      "A ProductCard rendered by the agent shows its **Add to cart** button (`v-if=\"onAddToCart\"`: the event is bound); each click runs `useGenerativeUIFunction`'s handler with `quantity` defaulted to 1, with no agent run. Two clicks → cart `p-103 × 2`.",
      "The cart state reaches the catalog through `useGenerativeUIState` with a getter, as printed.",
    ],
  },
  {
    title: "Not verified",
    body: "The CheckoutForm `v-model` write-back (`writable: [\"email\"]`) is wired and type-checks but was not driven in a recorded run. \"Send a click to the agent\", \"Who may call a function\" and \"Compute values in the browser\" print only shared ```ts fragments — no Vue code to run.",
  },
  {
    title: "Model reliability",
    body: "This catalog has no container component, and gpt-4o often tries one (`unknown component \"FlexBox\"`, `unknown prop \"children\"`) and is rejected. \"…render one ProductCard as the root component, no container\" rendered reliably.",
  },
];

const sources: SourceRef[] = [
  { title: "src/shop-ui.ts — the two printed versions merged (harness lines marked)", file: `${B}/shop-ui.ts` },
  { title: "snippets/shop-ui.state.ts — first printed version", file: `${B}/snippets/shop-ui.state.ts` },
  { title: "snippets/shop-ui.functions.ts — second printed version", file: `${B}/snippets/shop-ui.functions.ts` },
  { title: "src/components/ProductCard.vue — verbatim", file: `${B}/components/ProductCard.vue` },
  { title: "src/components/CheckoutForm.vue — verbatim", file: `${B}/components/CheckoutForm.vue` },
  { title: "src/CartState.vue — useGenerativeUIState, verbatim", file: `${B}/CartState.vue` },
  { title: "src/CartActions.vue — useGenerativeUIFunction, verbatim", file: `${B}/CartActions.vue` },
  { title: "src/cart-store.ts — harness", file: `${B}/cart-store.ts` },
  { title: "src/App.vue — harness page", file: `${B}/App.vue` },
  { title: "Runtime — genui_agent as default", file: "frontend/server/runtimes/generative-ui-components-state-and-actions.ts", region: "runtime" },
];
</script>

<template>
  <RouteNotes
    path="/generative-ui/components/state-and-actions"
    :what="[
      'Generated components wired to the app: `state` + `bind` fill a prop from app state the model never sees (`useGenerativeUIState`), `functions` + a matching `events` entry run your code on a click (`useGenerativeUIFunction`), and `writable` props keep what the user types (`defineModel`).',
      'The demo mounts the page’s two composable components inside the provider and shows the cart beside the chat, so a click on a generated card visibly changes app state.',
    ]"
    :try-it="{
      prompts: ['Find the cheapest running shoe and render one ProductCard as the root component, no container'],
      expect: 'A card with the shoe name and an Add to cart button. Each click adds 1 to the cart panel on the right, with no new agent run.',
      fail: 'No card: the model used a component this catalog lacks — the reason is in the render_ui result. Ask again.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>

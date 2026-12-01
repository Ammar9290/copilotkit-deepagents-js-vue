// harness: CartState.vue and CartActions.vue import `useCartStore` from
// "./cart-store", which the page never shows (it reads like Pinia, which the
// page never installs). A minimal reactive singleton with the two members the
// snippets use: `items` and `addItem(productId, quantity)`.
import { reactive } from "vue";

const store = reactive({
  items: [] as { productId: string; quantity: number }[],
  addItem(productId: string, quantity: number) {
    const hit = store.items.find((i) => i.productId === productId);
    if (hit) hit.quantity += quantity;
    else store.items.push({ productId, quantity });
  },
});

export function useCartStore() {
  return store;
}

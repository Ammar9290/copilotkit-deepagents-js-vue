// harness: the page prints `src/shop-ui.ts` twice with different contents and
// no imports (see snippets/). This file is the two merged — the doc's lines
// unchanged, plus the imports and the `writable` CheckoutForm entry from
// "Keep what the user types" (a shared ```tsx block). Every line the page
// does not print is marked harness.
import { z } from "zod"; // harness
import { createGenerativeUI } from "@copilotkit/vue/v2/generative-ui"; // harness
import CheckoutForm from "./components/CheckoutForm.vue"; // harness
import ProductCard from "./components/ProductCard.vue"; // harness

const cartSchema = z.object({
  items: z.array(z.object({ productId: z.string(), quantity: z.number() })),
});

export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  state: { cart: cartSchema },
  functions: {
    addToCart: {
      description: "Add a product to the cart",
      parameters: z.object({ productId: z.string(), quantity: z.number().default(1) }),
    },
  },
  components: {
    ProductCard: {
      component: ProductCard,
      props: z.object({ productId: z.string(), name: z.string(), inCart: z.number() }),
      bind: {
        inCart: (state, { productId }) =>
          state.cart.items.find((item) => item.productId === productId)?.quantity ?? 0,
      },
      events: { onAddToCart: {} },
    },
    CheckoutForm: {
      component: CheckoutForm,
      props: z.object({ email: z.string().optional() }),
      writable: ["email"],
    },
  },
});

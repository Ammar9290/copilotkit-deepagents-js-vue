// State and actions — "Run your code on a click", Vue tab, `src/shop-ui.ts`, verbatim.
// Not executed: no imports, and it is the page's second `src/shop-ui.ts`
// (it drops the `state`/`bind` of the first). The running catalog is ../shop-ui.ts.
export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  functions: {
    addToCart: {
      description: "Add a product to the cart",
      parameters: z.object({ productId: z.string(), quantity: z.number().default(1) }),
    },
  },
  components: {
    ProductCard: {
      component: ProductCard,
      props: z.object({ productId: z.string(), name: z.string() }),
      events: { onAddToCart: {} },
    },
  },
});

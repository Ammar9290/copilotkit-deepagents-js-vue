// State and actions — "Show live app state", Vue tab, `src/shop-ui.ts`, verbatim.
// Not executed: the block has no imports (`z`, `createGenerativeUI`,
// `ProductCard` are undefined), and the page prints a second, different
// `src/shop-ui.ts` further down. The running catalog is ../shop-ui.ts.
const cartSchema = z.object({
  items: z.array(z.object({ productId: z.string(), quantity: z.number() })),
});

export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  state: { cart: cartSchema },
  components: {
    ProductCard: {
      component: ProductCard,
      props: z.object({ productId: z.string(), name: z.string(), inCart: z.number() }),
      bind: {
        inCart: (state, { productId }) =>
          state.cart.items.find((item) => item.productId === productId)?.quantity ?? 0,
      },
    },
  },
});

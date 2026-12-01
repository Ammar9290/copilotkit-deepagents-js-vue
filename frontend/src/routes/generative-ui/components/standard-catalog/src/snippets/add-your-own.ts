// Standard catalog — "Add your own components", Vue tab, verbatim. Not executed:
// `ProductCard` and `productSchema` are never defined on the page.
import { createGenerativeUI, standardUI } from "@copilotkit/vue/v2/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI],
  components: {
    ProductCard: { component: ProductCard, props: productSchema },
  },
});

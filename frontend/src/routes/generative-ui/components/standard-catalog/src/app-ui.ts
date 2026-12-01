// Standard catalog — "Replace a component", Vue tab, second block, verbatim.
// The page gives no file name; it imports ./components/MyCard.vue, so it sits in src/.
import { createGenerativeUI, standardUI } from "@copilotkit/vue/v2/generative-ui";
import MyCard from "./components/MyCard.vue";

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI],
  overrides: { Card: { component: MyCard } },
  components: {},
});

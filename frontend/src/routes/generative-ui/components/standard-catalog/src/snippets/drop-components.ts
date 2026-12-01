// Standard catalog — "Drop components" (one ```ts block for every framework), verbatim.
// Not executed: no imports. The harness import below is the only addition, so
// the `omit` typing claim ("the names are typed") is still checked.
import { createGenerativeUI, standardUI } from "@copilotkit/vue/v2/generative-ui"; // harness

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI.omit(["Map", "Video", "HtmlView"])],
  components: {},
});

// harness: the typo claim.
// @ts-expect-error — "The names are typed, so a typo is a type error."
standardUI.omit(["Mapp"]);

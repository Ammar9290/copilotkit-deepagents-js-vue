// Adopt from A2UI — "Convert a custom catalog", Vue tab, "After", verbatim.
// Mounted by the demo as printed (2026-12-08): `z`, `Airport` and `Arrow` are never imported or defined.
// ./app-ui.ts adds the imports (harness evidence, not mounted).
import {
  createGenerativeUI,
  standardUI,
} from "@copilotkit/vue/v2/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      props: z.object({ code: z.string(), city: z.string() }),
    },
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});

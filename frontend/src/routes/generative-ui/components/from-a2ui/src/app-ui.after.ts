// Adopt from A2UI — "Convert a custom catalog", Vue tab, "After", verbatim apart from the three ADDED imports.
// Owner decision 2026-12-08: a migration page ("Your renderers stay as they are"), so Airport / Arrow are the
// reader's own renderers (minimal stand-ins in ./components) and `z` is a missing import: a minor note.
import { z } from "zod"; // ADDED: the page uses `z` with no import
import Airport from "./components/Airport.vue"; // ADDED: the reader's own renderer, never printed
import Arrow from "./components/Arrow.vue"; // ADDED: the reader's own renderer, never printed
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

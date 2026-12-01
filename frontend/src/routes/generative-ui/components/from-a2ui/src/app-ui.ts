// The "After" catalog with the three imports it needs (marked harness). Every
// other line is the page's.
import { z } from "zod"; // harness
import Airport from "./components/Airport.vue"; // harness
import Arrow from "./components/Arrow.vue"; // harness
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

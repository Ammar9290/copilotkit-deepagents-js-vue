// Catalogs — "Pick a schema library", Valibot tab. The page prints only the
// `props:` line; the createGenerativeUI around it is harness, so the claim
// ("Valibot with @valibot/to-json-schema works") can be checked. Used by
// the notes page, which exports it live.
import * as v from "valibot";
import { toStandardJsonSchema } from "@valibot/to-json-schema";
import { createGenerativeUI, exportA2UICatalog } from "@copilotkit/vue/v2/generative-ui";
import ProductCard from "../components/ProductCard.vue";

export const valibotUI = createGenerativeUI({ // harness
  id: "acme/valibot@1", // harness
  components: { // harness
    ProductCard: { // harness
      component: ProductCard, // harness
      //#region valibot
      props: toStandardJsonSchema(v.object({ name: v.string(), price: v.number() })),
      //#endregion
    }, // harness
  }, // harness
}); // harness

export const valibotExport = () => exportA2UICatalog(valibotUI, { title: "Valibot check" }); // harness

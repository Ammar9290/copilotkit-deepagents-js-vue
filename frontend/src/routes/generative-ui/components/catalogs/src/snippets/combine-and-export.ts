// Catalogs — "Combine catalogs" and "Export the catalog", Vue tabs, verbatim.
// Not executed: `cartUI`, `Hero` and `z` are never defined or imported in the
// snippet, and `fs` is a Node module used from a page whose code runs in the
// browser.
//#region combine
import { createGenerativeUI, standardUI } from "@copilotkit/vue/v2/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI, cartUI],
  components: { Hero: { component: Hero, props: z.object({ title: z.string() }) } },
});
//#endregion

//#region export
import { exportA2UICatalog } from "@copilotkit/vue/v2/generative-ui";

const catalog = exportA2UICatalog(appUI, { title: "Acme app" });
fs.writeFileSync("acme-catalog.json", JSON.stringify(catalog, null, 2));
//#endregion

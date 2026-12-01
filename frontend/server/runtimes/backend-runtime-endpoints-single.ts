/**
 * Runtime HTTP endpoints — the page's single-route Express snippet, mounted
 * as printed (plus the `app` it never creates). harness: requests are rebased
 * onto the snippet's own basePath `/api/copilotkit`.
 */
import { rebase, type AnyListener } from "../lib/doc-glue";
import { definePageRuntime } from "../lib/page-runtime";
import { app } from "../pages/backend-runtime-endpoints/route.single-route";

const basePath = "/api/pages/backend-runtime-endpoints-single";
export default definePageRuntime({
  basePath,
  listener: rebase(basePath, "/api/copilotkit", app as unknown as AnyListener),
  description: "Runtime endpoints — single-route (createCopilotExpressHandler)",
});

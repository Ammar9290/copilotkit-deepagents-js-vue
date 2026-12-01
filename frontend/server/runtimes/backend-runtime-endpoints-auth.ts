/**
 * Runtime HTTP endpoints — the page's `onRequest` hook snippet on an Express
 * app (multi-route). harness: rebased onto `/api/copilotkit`.
 */
import { rebase, type AnyListener } from "../lib/doc-glue";
import { definePageRuntime } from "../lib/page-runtime";
import { app } from "../pages/backend-runtime-endpoints/auth-hooks";

const basePath = "/api/pages/backend-runtime-endpoints-auth";
export default definePageRuntime({
  basePath,
  listener: rebase(basePath, "/api/copilotkit", app as unknown as AnyListener),
  description: "Runtime endpoints — onRequest 401 hook (Express)",
});

/**
 * Agent behind the Frontend Tools route.
 *
 * https://docs.copilotkit.ai/vue/deepagents/frontend-tools
 *
 * The page prints no backend at all — only the Vue side (`useFrontendTool`
 * registering `filter_incidents`). It says the agent "discovers the name,
 * description, and parameter schema through the runtime connection", which in
 * a Deep Agent is `copilotkitMiddleware`'s job: it injects the browser's
 * registered tools into every model call.
 *
 * So this file defines NO tools. The only tool the model can call is
 * `filter_incidents`, which lives in the browser
 * (frontend/src/routes/frontend-tools/components/DashboardAgent.vue).
 */

//#region agent
import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";

import { MODEL } from "./shared.js";

export const agent = createDeepAgent({
  model: MODEL,
  tools: [],
  middleware: [copilotkitMiddleware],
  systemPrompt:
    "You are an incident-dashboard assistant. Some of your tools run in the " +
    "user's browser and change what they see; when the user asks to filter " +
    "or show incidents by severity, call the matching tool instead of " +
    "describing what you would do.",
});
//#endregion

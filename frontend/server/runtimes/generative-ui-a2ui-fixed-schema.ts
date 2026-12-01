/**
 * Fixed Schema A2UI — https://docs.copilotkit.ai/vue/deepagents/generative-ui/a2ui/fixed-schema
 *
 * Step 4 ("Configure the runtime"), `app/api/copilotkit/route.ts`, verbatim.
 * The snippet has no imports and never defines `myAgent` — harness glue binds
 * it to a2ui_fixed_agent (backend/src/a2uiFixed.ts).
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2"; // harness: the snippet has no imports

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

const myAgent = deepAgent("a2ui_fixed_agent"); // harness: the page never defines `myAgent`

//#region fixed-schema-runtime
const runtime = new CopilotRuntime({
  agents: { default: myAgent },
  a2ui: {
    injectA2UITool: false,
  },
});
//#endregion

export default definePageRuntime({
  basePath: "/api/pages/generative-ui-a2ui-fixed-schema",
  runtime,
  description: "Fixed Schema A2UI — a2ui_fixed_agent, a2ui.injectA2UITool false",
});

/**
 * A2UI overview — https://docs.copilotkit.ai/vue/deepagents/generative-ui/a2ui
 *
 * The page's Setup snippet, "Or customise" form, verbatim. The page prints two
 * `const runtime` declarations in one block (see _generative-ui-a2ui.doc.ts);
 * only the second is kept so the module loads. `myAgent` is never defined on
 * the page — harness glue binds it to the Dynamic Schema Deep Agent, because
 * `injectA2UITool: true` is the dynamic approach.
 */
import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

const myAgent = deepAgent("a2ui_dynamic_agent"); // harness: the page never defines `myAgent`

//#region a2ui-overview-runtime
import { CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";

// Or customise — e.g. inject a render tool into the agent
const runtime = new CopilotRuntime({
  agents: { default: myAgent },
  a2ui: {
    injectA2UITool: true,
  },
  runner: new InMemoryAgentRunner(),
});
//#endregion

export default definePageRuntime({
  basePath: "/api/pages/generative-ui-a2ui",
  runtime,
  description: "A2UI overview — a2ui_dynamic_agent, a2ui.injectA2UITool true",
});

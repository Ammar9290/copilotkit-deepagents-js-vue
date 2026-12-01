/**
 * /generative-ui/components/from-a2ui — https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/from-a2ui
 *
 * The page's "Runtime, after" block, verbatim: no a2ui option, so a run that
 * carries a catalog gets the render_ui tool and the guide. `agents` is never
 * defined on the page; here it is the Deep Agent genui_agent as `default`
 * (harness).
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

const agents = { default: deepAgent("genui_agent") }; // harness: the page's undefined `agents`

//#region runtime-after
// Nothing: a run that carries a catalog gets the render_ui tool and the guide.
// To force or limit it: generativeUI: true, or generativeUI: { agents: ["shop"] }.
const runtime = new CopilotRuntime({ agents });
//#endregion

export default definePageRuntime({
  basePath: "/api/pages/generative-ui-components-from-a2ui",
  runtime,
  description: "from-a2ui — genui_agent (Deep Agent) as default, 'Runtime, after' verbatim",
});

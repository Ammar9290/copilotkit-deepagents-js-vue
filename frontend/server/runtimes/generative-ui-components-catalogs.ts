/**
 * /generative-ui/components/catalogs — https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/catalogs
 *
 * The page prints no runtime. The family's Try it says an existing runtime
 * "needs no change": a run whose provider sends a catalog gets the render_ui
 * tool and the guide. So this runtime is the plain Deep Agents wiring — the
 * page's Deep Agent (genui_agent) as `default`, through LangGraphAgent.
 */
//#region runtime
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/generative-ui-components-catalogs",
  runtime: new CopilotRuntime({ agents: { default: deepAgent("genui_agent") } }),
  description: "catalogs — genui_agent (Deep Agent) as default",
});
//#endregion

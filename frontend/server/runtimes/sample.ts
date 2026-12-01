/**
 * A shared runtime whose `default` is the general-purpose Deep Agent
 * (`sample_agent`, backend/src/sample.ts). Used by the Introduction page's
 * roster check and as the reference shape for every per-page runtime:
 *
 *   export default definePageRuntime({
 *     basePath: "/api/pages/<route-slug>",
 *     runtime: new CopilotRuntime({ agents: { default: deepAgent("<graph_id>") } }),
 *   });
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/sample",
  runtime: new CopilotRuntime({
    agents: { default: deepAgent("sample_agent") },
  }),
  description: "sample_agent (Deep Agent) as default",
});

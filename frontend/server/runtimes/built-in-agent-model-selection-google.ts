/**
 * Model Selection → google — https://docs.copilotkit.ai/model-selection#google
 * `default` is the page's google snippet, verbatim in
 * server/pages/built-in-agent-model-selection/google.ts (import + export glue).
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { definePageRuntime } from "../lib/page-runtime";
import { agent } from "../pages/built-in-agent-model-selection/google";

export default definePageRuntime({
  basePath: "/api/pages/built-in-agent-model-selection-google",
  runtime: new CopilotRuntime({ agents: { default: agent } }),
  description: "Model Selection — google model string",
});

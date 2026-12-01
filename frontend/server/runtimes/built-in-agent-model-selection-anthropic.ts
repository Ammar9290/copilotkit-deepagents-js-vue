/**
 * Model Selection → anthropic — https://docs.copilotkit.ai/model-selection#anthropic
 * `default` is the page's anthropic snippet, verbatim in
 * server/pages/built-in-agent-model-selection/anthropic.ts (import + export glue).
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { definePageRuntime } from "../lib/page-runtime";
import { agent } from "../pages/built-in-agent-model-selection/anthropic";

export default definePageRuntime({
  basePath: "/api/pages/built-in-agent-model-selection-anthropic",
  runtime: new CopilotRuntime({ agents: { default: agent } }),
  description: "Model Selection — anthropic model string",
});

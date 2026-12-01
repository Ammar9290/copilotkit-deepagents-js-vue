/**
 * Model Selection → openai — https://docs.copilotkit.ai/model-selection#openai
 * `default` is the page's openai snippet, verbatim in
 * server/pages/built-in-agent-model-selection/openai.ts (import + export glue).
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { definePageRuntime } from "../lib/page-runtime";
import { agent } from "../pages/built-in-agent-model-selection/openai";

export default definePageRuntime({
  basePath: "/api/pages/built-in-agent-model-selection-openai",
  runtime: new CopilotRuntime({ agents: { default: agent } }),
  description: "Model Selection — openai model string",
});

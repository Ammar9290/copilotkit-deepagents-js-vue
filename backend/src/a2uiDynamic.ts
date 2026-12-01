/**
 * Agent backing the Dynamic Schema A2UI route (and the A2UI overview's demo).
 *
 * https://docs.copilotkit.ai/vue/deepagents/generative-ui/a2ui/dynamic-schema
 *
 * The page's backend is Python only (`agent/a2ui_dynamic.py`). This is its
 * TypeScript reading:
 *
 *   CopilotKitMiddleware()  →  copilotkitMiddleware (@copilotkit/sdk-js/langgraph 1.87.0),
 *                              which auto-injects and executes `generate_a2ui`
 *                              when the runtime forwards `injectA2UITool`
 *   ChatOpenAI(model="gpt-6-luna", reasoning_effort="none")
 *                           →  MODEL (shared.ts), as every graph in this backend
 *   system_prompt           →  verbatim
 */

//#region dynamic-agent
import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";

import { MODEL } from "./shared.js";

export const agent = createDeepAgent({
  model: MODEL,
  tools: [],
  middleware: [copilotkitMiddleware],
  systemPrompt:
    "Whenever a response would benefit from a rich visual — a dashboard, " +
    "KPI summary, card layout, or chart — call `generate_a2ui` to draw it. " +
    "Keep chat replies to one short sentence and let the UI do the talking.",
});
//#endregion

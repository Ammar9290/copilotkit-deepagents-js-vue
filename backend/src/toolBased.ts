/**
 * Agent backing the Components as Tools route.
 *
 * https://docs.copilotkit.ai/vue/deepagents/generative-ui/tool-based
 *
 * The page prints no backend at all — only the Vue side (`useComponent` for
 * `show_weather`). The tool lives in the browser; for a Deep Agent to see it,
 * the run's frontend tools must reach the model, which is what
 * `copilotkitMiddleware` does. That requirement is not on this page.
 *
 * No tool is defined here; the prompt is the harness's own.
 */

//#region tool-based-agent
import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";

import { MODEL } from "./shared.js";

export const agent = createDeepAgent({
  model: MODEL,
  tools: [],
  middleware: [copilotkitMiddleware],
  // harness: the page prints no agent or prompt.
  systemPrompt:
    "You are a weather assistant. When the user asks about the weather in a city, call " +
    "`show_weather` with the city, a plausible temperature and a condition. Keep chat replies brief.",
});
//#endregion

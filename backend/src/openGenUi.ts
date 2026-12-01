/**
 * Agent backing the Open Generative UI route.
 *
 * https://docs.copilotkit.ai/vue/deepagents/generative-ui/open-generative-ui
 *
 * The page prints no agent. Its whole backend contract is the warning that
 * `generateSandboxedUi` arrives as a *frontend* tool, so the agent must give
 * the run's frontend tools to its model — for a TypeScript `createAgent`, by
 * adding `copilotkitMiddleware` from `@copilotkit/sdk-js/langgraph`. The
 * warning never names `createDeepAgent` (on a Deep Agents page); it takes the
 * same `middleware` array, so the same remedy is applied here.
 *
 * No tool is defined. The runtime's `openGenerativeUI` option adds
 * `generateSandboxedUi` to the run, and `OpenGenerativeUIMiddleware` turns
 * the streamed call into `open-generative-ui` activity events.
 */

//#region open-gen-ui-agent
import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";

import { MODEL } from "./shared.js";

export const agent = createDeepAgent({
  model: MODEL,
  tools: [],
  middleware: [copilotkitMiddleware],
  // harness: the page prints no prompt.
  systemPrompt:
    "You build small interactive UIs. When the user asks for something " +
    "visual or interactive, call `generateSandboxedUi` to draw it. Keep " +
    "your chat reply to one short sentence.",
});
//#endregion

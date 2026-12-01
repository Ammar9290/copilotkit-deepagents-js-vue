/**
 * Agent behind the Agent Read-Only Context route.
 *
 * https://docs.copilotkit.ai/vue/deepagents/shared-state/agent-readonly
 *
 * The page prints no backend; it says values reach the agent "through the
 * backend's CopilotKit middleware on every turn". In a Deep Agent that is
 * `copilotkitMiddleware`, which turns the run's `context` entries
 * (`useAgentContext({ description, value })`) into prompt text. Nothing else
 * is needed — and deliberately no tool that could write the value back.
 */

//#region agent
import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";

import { MODEL } from "./shared.js";

export const agent = createDeepAgent({
  model: MODEL,
  tools: [],
  middleware: [copilotkitMiddleware],
  systemPrompt:
    "You are a workspace assistant. The app tells you which workspace the " +
    "user is in through read-only context; use it when answering.",
});
//#endregion

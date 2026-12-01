/**
 * Agent behind the HITL Overview route.
 *
 * https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop
 *
 * The Overview prints no backend ("setup skipped: human-in-the-loop-setup is
 * not bundled for deepagents"). Pattern 1 (`useHumanInTheLoop`) needs none:
 * `schedule_meeting` is registered in the browser and forwarded to the model
 * by `copilotkitMiddleware`. This agent only adds a prompt telling the model
 * to use it. Pattern 2 (`useInterrupt`) is deferred by the page to the
 * useInterrupt deep dive and is not implemented on this route.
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
    "You are a scheduling assistant. Whenever the user asks to schedule or " +
    "book a meeting, call the `schedule_meeting` tool with a short `topic` " +
    "and the `attendee`, so the user can pick a time. After it returns, " +
    "confirm the time they chose, or that they declined.",
});
//#endregion

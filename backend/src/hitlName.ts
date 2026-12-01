/**
 * HITL Overview — "Call `interrupt` from a middleware hook", TypeScript tab
 * (agent.ts), verbatim.
 *
 * https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop
 *
 * harness: nothing changed — including the page's model id "openai:gpt-6-luna"
 * (the other graphs in this backend use OPENAI_MODEL from ./shared.ts).
 * The page's frontend for this pattern is React (app/page.tsx, useInterrupt
 * from @copilotkit/react-core/v2); the Vue route drives this graph with a
 * plain <CopilotChat> only.
 */

//#region agent
import {
  createCopilotkitMiddleware,
  zodState,
} from "@copilotkit/sdk-js/langgraph";
import { createMiddleware } from "langchain";
import { createDeepAgent } from "deepagents";
import { interrupt } from "@langchain/langgraph";
import { z } from "zod";

const agentNameMiddleware = createMiddleware({
  name: "AgentState",
  stateSchema: z.object({
    // zodState keeps this custom field in AG-UI state snapshots.
    agentName: zodState(z.string().optional()),
  }),
  beforeModel: (state) => {
    if (!state.agentName) {
      // Interrupt and wait for the user to respond with a name
      const name: string = interrupt("Before we start, what would you like to call me?");
      return { agentName: name };
    }
  },
});

const stateAwareCopilotKitMiddleware = createCopilotkitMiddleware({
  exposeState: ["agentName"],
});

export const agent = createDeepAgent({
  model: "openai:gpt-6-luna",
  middleware: [
    agentNameMiddleware,
    stateAwareCopilotKitMiddleware,
  ],
  systemPrompt:
    "You are a helpful assistant. After the user chooses a name, " +
    "Current agent state contains agentName. Use that value as your own name.",
});
//#endregion

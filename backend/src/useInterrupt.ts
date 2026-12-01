/**
 * Agent behind the useInterrupt route.
 *
 * https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop/useInterrupt
 * (TypeScript tab of "Call `interrupt` from a middleware hook")
 *
 * The page's agent.ts VERBATIM, model string included. It pauses before the
 * first model call with a plain-string interrupt asking for the agent's name,
 * and stores whatever the client resolves with in `agentName`.
 *
 * Note what it does NOT have: the `schedule_meeting` tool (payload
 * `{ topic, attendee }`) that the page's Vue MeetingChat.vue is written for,
 * and no `type` field for the "Multiple interrupts" `enabled` gates. The page
 * describes that tool in prose but prints no code for it in either language.
 * Nothing here adds it.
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

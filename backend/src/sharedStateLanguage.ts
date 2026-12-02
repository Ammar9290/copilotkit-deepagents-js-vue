/**
 * Shared State — "Declare the shared state on your Deep Agent", TypeScript
 * tab (agent.ts), verbatim.
 *
 * https://docs.copilotkit.ai/vue/deepagents/shared-state
 *
 * Not registered in langgraph.json: the page's UI for this `language` agent is
 * React (`ui/app/page.tsx`, `@copilotkit/react-core/v2`), so the Vue route has
 * no frontend for it. Kept so it is type-checked.
 */

//#region agent
import { createMiddleware } from "langchain";
import {
  createCopilotkitMiddleware,
  zodState,
} from "@copilotkit/sdk-js/langgraph";
import { createDeepAgent } from "deepagents";
import { z } from "zod";

// Define the state as a middleware. The default flows through automatically.
export const languageStateMiddleware = createMiddleware({
  name: "AgentState",
  stateSchema: z.object({
    language: zodState(z.enum(["english", "spanish"]).default("english")),
  }),
});

export const agent = createDeepAgent({
  model: "openai:gpt-6-luna",
  middleware: [
    languageStateMiddleware,
    createCopilotkitMiddleware({ exposeState: ["language"] }),
  ],
  systemPrompt:
    "You are a helpful assistant. Current agent state contains " +
    "language. Always answer in that language.",
});
//#endregion

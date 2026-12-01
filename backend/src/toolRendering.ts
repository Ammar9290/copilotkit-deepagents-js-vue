/**
 * Agent backing the Tool Call Rendering route.
 *
 * https://docs.copilotkit.ai/vue/deepagents/generative-ui/tool-rendering
 *
 * The page's backend is Python only (`src/agents/tool_rendering_agent.py`) and
 * is truncated: it ends after `get_weather` — no `create_agent(...)` call, no
 * flights / stock / d20 tools although SYSTEM_PROMPT names them, and its
 * `CopilotKitMiddleware`, `before_model`, `ChatOpenAI`, … imports are unused.
 * It also builds with `create_agent`, not `create_deep_agent`.
 *
 * This is the TypeScript reading of what *is* printed: `get_weather(location)`
 * returning the same dict, SYSTEM_PROMPT verbatim, on a Deep Agent with the
 * imported-but-unused CopilotKit middleware applied.
 *
 * Note the argument is `location`. The page's Vue renderer declares
 * `parameters: z.object({ city: z.string() })` and reads `parameters.city`.
 */

//#region tool-rendering-agent
import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";
import { tool } from "langchain";
import { z } from "zod";

import { MODEL } from "./shared.js";

const SYSTEM_PROMPT =
  "You are a travel & lifestyle concierge. Use the mock tools for " +
  "weather, flights, stock prices, or d20 rolls when the user asks; " +
  "otherwise reply in plain text. For flights, default origin to 'SFO' " +
  "if the user only names a destination. Call multiple tools in one " +
  "turn if asked. After tools return, summarize in one short sentence. " +
  "Never fabricate data a tool could provide.";

const getWeather = tool(
  async ({ location }) => ({
    city: location,
    temperature: 68,
    humidity: 55,
    wind_speed: 10,
    conditions: "Sunny",
  }),
  {
    name: "get_weather",
    description: "Get the current weather for a given location.",
    schema: z.object({ location: z.string() }),
  },
);

// harness: the page never builds the agent; this is the minimal Deep Agent.
export const agent = createDeepAgent({
  model: MODEL,
  tools: [getWeather],
  middleware: [copilotkitMiddleware],
  systemPrompt: SYSTEM_PROMPT,
});
//#endregion

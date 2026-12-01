/**
 * Agent behind the State Rendering route.
 *
 * https://docs.copilotkit.ai/vue/deepagents/generative-ui/state-rendering
 * (TypeScript tab of "Build an agent that streams a tool argument into state")
 *
 * The page's agent.ts VERBATIM, model string included. It streams the
 * `searches` argument of `report_research_progress` into state.searches.
 *
 * Note what it does NOT write: the page's Vue component (ResearchProgress.vue)
 * renders `status`, `draft`, `completed` and `total` — none of which this agent,
 * or any other agent on the page, ever sets. That mismatch is the route's
 * main finding; nothing here papers over it.
 */

//#region agent
import { ToolMessage } from "@langchain/core/messages";
import { tool, type ToolRuntime } from "@langchain/core/tools";
import { Command } from "@langchain/langgraph";
import {
  copilotkitMiddleware,
  zodState,
} from "@copilotkit/sdk-js/langgraph";
import {
  stateItem,
  stateStreamingMiddleware,
} from "@copilotkit/sdk-js/langgraph-middlewares";
import { createDeepAgent } from "deepagents";
import { createMiddleware } from "langchain";
import { z } from "zod";

const SearchSchema = z.object({
  query: z.string(),
  done: z.boolean(),
});
type Search = z.infer<typeof SearchSchema>;

const SearchesStateSchema = z.object({
  searches: z.array(SearchSchema),
});

const searchesStateMiddleware = createMiddleware({
  name: "SearchesState",
  stateSchema: z.object({
    searches: zodState(z.array(SearchSchema).default(() => [])),
  }),
});

const reportResearchProgress = tool(
  (
    input: { searches: Search[] },
    runtime: ToolRuntime<typeof SearchesStateSchema>,
  ) =>
    new Command({
      update: {
        searches: input.searches,
        messages: [
          new ToolMessage({
            content: "Research progress saved.",
            tool_call_id: runtime.toolCallId,
          }),
        ],
      },
    }),
  {
    name: "report_research_progress",
    description:
      "Report the current research tasks and completion status.",
    schema: z.object({ searches: z.array(SearchSchema) }),
  },
);

export const agent = createDeepAgent({
  model: "openai:gpt-6-luna",
  tools: [reportResearchProgress],
  middleware: [
    searchesStateMiddleware,
    copilotkitMiddleware,
    stateStreamingMiddleware(
      stateItem({
        stateKey: "searches",
        tool: "report_research_progress",
        toolArgument: "searches",
      }),
    ),
  ],
  systemPrompt:
    "You are a research assistant. Use report_research_progress " +
    "to show each task and mark it done when complete.",
});
//#endregion

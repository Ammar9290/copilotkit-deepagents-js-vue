import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

/**
 * The runtime-to-agent hop for this repo's Deep Agents.
 *
 * Every graph in `backend/langgraph.json` is served by the LangGraph JS dev
 * server. This repo defaults to **:8612** — not the 8123 the Deep Agents docs
 * use — so it can run beside the React TypeScript harness (8125) and the
 * Python sibling (8123), which publish overlapping graph ids. Override with
 * LANGGRAPH_DEPLOYMENT_URL, and change the `--port` in backend/package.json
 * with it.
 *
 * None of the Vue doc pages show this wiring — their runtimes register
 * BuiltInAgent only. This is the shape the Deep Agents (React) Quickstart uses.
 */
export const LANGGRAPH_DEPLOYMENT_URL = process.env.LANGGRAPH_DEPLOYMENT_URL ?? "http://localhost:8612";

/** Sent as `langsmithApiKey`. A local dev server does not check it. */
export const LANGSMITH_API_KEY = process.env.LANGSMITH_API_KEY ?? "";

/** The graph ids `backend/langgraph.json` publishes. Keep in sync with it. */
export const GRAPH_IDS = [
  "sample_agent",
  "frontend_tools_agent",
  "tool_rendering_agent",
  "tool_based_agent",
  "shared_state_agent",
  "rendering_in_app_agent",
  "agent_readonly_agent",
  "hitl_agent",
  "governed_actions_agent",
  "subagents_agent",
  "a2ui_fixed_agent",
  "a2ui_dynamic_agent",
  "genui_agent",
  "markdown_mode_agent",
  "open_gen_ui_agent",
  "json_render_agent",
  "hashbrown_agent",
  "state_rendering_agent",
  "state_streaming_agent",
  "use_interrupt_agent",
  "headless_interrupt_agent",
  "hitl_name_agent",
] as const;

export type GraphId = (typeof GRAPH_IDS)[number];

//#region deep-agent
export function deepAgent(graphId: GraphId): LangGraphAgent {
  return new LangGraphAgent({
    deploymentUrl: LANGGRAPH_DEPLOYMENT_URL,
    graphId,
    langsmithApiKey: LANGSMITH_API_KEY,
  });
}
//#endregion

/**
 * markdown_mode_agent — the Deep Agent behind /generative-ui/components/markdown-mode.
 *
 * The Markdown mode page prints no agent. It says the built-in agent puts the
 * run's context entries into its system prompt, names Python's
 * `CopilotKitMiddleware` for LangGraph, and says any other agent must "put the
 * run's context entries into its system prompt". The TypeScript
 * `copilotkitMiddleware` does exactly that (it appends the app context to the
 * system prompt), so the agent needs nothing else: the provider's markdown
 * guide and compact schema arrive as those context entries.
 */

//#region markdown-mode-agent
import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";

import { MODEL } from "./shared.js";

export const agent = createDeepAgent({
  model: MODEL,
  tools: [],
  middleware: [copilotkitMiddleware],
  systemPrompt:
    "You are a helpful assistant. When a visual answer helps, follow the app's instructions " +
    "for writing UI in your reply.",
});
//#endregion

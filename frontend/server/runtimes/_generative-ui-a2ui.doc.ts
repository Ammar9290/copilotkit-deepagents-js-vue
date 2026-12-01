/**
 * A2UI overview — https://docs.copilotkit.ai/vue/deepagents/generative-ui/a2ui
 *
 * The page's Setup snippet (`app/api/copilotkit/[[...slug]]/route.ts`), copied
 * verbatim and NOT loaded (the leading `_` keeps server.ts from importing it).
 * As printed it cannot compile or run:
 *   - `const runtime` is declared twice in one scope → TS2451 "Cannot redeclare
 *     block-scoped variable 'runtime'"; as JavaScript, a SyntaxError.
 *   - `myAgent` is never defined → TS2304.
 * The runnable copy is generative-ui-a2ui.ts (second form only, plus glue).
 */
//#region a2ui-overview-doc
import { CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";

// Simple — enable with defaults
const runtime = new CopilotRuntime({
  agents: { default: myAgent },
  a2ui: true,
  runner: new InMemoryAgentRunner(),
});

// Or customise — e.g. inject a render tool into the agent
const runtime = new CopilotRuntime({
  agents: { default: myAgent },
  a2ui: {
    injectA2UITool: true,
  },
  runner: new InMemoryAgentRunner(),
});
//#endregion

/**
 * Copilot Runtime — harness composition, NOT a page snippet.
 *
 * The page's "The default agent" snippet cannot load (it never imports
 * CopilotRuntime) and its "Setting up the runtime" snippet registers no
 * agent. This runtime is what a reader would assemble from the two: the
 * setup snippet's handler + runner, with the default-agent snippet's
 * `default: new BuiltInAgent({ model: "openai:gpt-6-luna" })`.
 */
import { BuiltInAgent, CopilotRuntime, createCopilotRuntimeHandler, InMemoryAgentRunner } from "@copilotkit/runtime/v2";
import { createCopilotNodeHandler } from "@copilotkit/runtime/v2/node";

import { rebase } from "../lib/doc-glue";
import { definePageRuntime } from "../lib/page-runtime";

const runtime = new CopilotRuntime({
  agents: {
    default: new BuiltInAgent({ model: "openai:gpt-6-luna" }),
  },
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({ runtime, basePath: "/api/copilotkit" });

const basePath = "/api/pages/backend-copilot-runtime-default-agent";
export default definePageRuntime({
  basePath,
  listener: rebase(basePath, "/api/copilotkit", createCopilotNodeHandler(handler)),
  description: "Copilot Runtime — harness: setup snippet + default-agent snippet",
});

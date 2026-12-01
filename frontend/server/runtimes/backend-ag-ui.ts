/**
 * Connect AG-UI agents — https://docs.copilotkit.ai/vue/deepagents/backend/ag-ui
 * + Write your own AG-UI agent — …/backend/custom-ag-ui-agent
 *
 * The AG-UI page prints no code; the custom-agent page's classes are used
 * verbatim. Its route.ts cannot load here (it imports the Next.js alias
 * "@/lib/echo-agent"), so this harness runtime registers the same classes:
 *   default          EchoAgent (verbatim)
 *   support          SupportAgent (verbatim) with a harness SupportClient
 *   support-no-clone harness subclass that skips SupportAgent.clone — the
 *                    page's "symptom when clone is missing"
 *   remote           the page's HttpAgent({ url: process.env.AGENT_URL! }), if it loads
 */
import { AbstractAgent } from "@ag-ui/client";
import { CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

import { tryImport, withStatus, type SnippetStatus } from "../lib/doc-glue";
import { definePageRuntime } from "../lib/page-runtime";
import { EchoAgent } from "../pages/backend-ag-ui/echo-agent";
import { SupportAgent, type SupportClient } from "../pages/backend-ag-ui/support-agent";

const basePath = "/api/pages/backend-ag-ui";
const status: SnippetStatus[] = [
  { file: "echo-agent.ts", ok: true, note: "registered as `default`" },
  { file: "support-agent.ts", ok: true, note: "registered as `support` (harness client)" },
];
await tryImport(() => import("../pages/backend-ag-ui/route"), "route.ts", status);
const remote = await tryImport<{ runtime: CopilotRuntime }>(() => import("../pages/backend-ag-ui/route.remote"), "route.remote.ts", status);

// harness: a SupportClient the page leaves to the reader.
const client: SupportClient = {
  answer: async (q) => {
    await new Promise((r) => setTimeout(r, 300));
    return `Support desk (harness client) received: "${q}". A human will follow up.`;
  },
};

// harness: reproduces the page's "clone is missing" case by skipping
// SupportAgent's clone override and using AbstractAgent's.
class SupportAgentWithoutClone extends SupportAgent {
  override clone(): SupportAgent {
    return AbstractAgent.prototype.clone.call(this) as SupportAgent;
  }
}

const agents: Record<string, AbstractAgent> = {
  default: new EchoAgent(),
  support: new SupportAgent(client),
  "support-no-clone": new SupportAgentWithoutClone(client),
};
if (remote) {
  const remoteAgents = (remote.runtime as unknown as { agents?: Record<string, AbstractAgent> }).agents;
  if (remoteAgents?.default) agents.remote = remoteAgents.default;
}

// harness: `as never` — these classes extend the app's @ag-ui/client 1.0.4,
// the runtime types its map with its own nested 1.0.2 (see Notes).
const runtime = new CopilotRuntime({ agents: agents as never, runner: new InMemoryAgentRunner() });

export default definePageRuntime({
  basePath,
  listener: withStatus(basePath, () => status, createCopilotNodeListener({ runtime, basePath, cors: true })),
  description: "AG-UI — EchoAgent / SupportAgent (custom AbstractAgent)",
});

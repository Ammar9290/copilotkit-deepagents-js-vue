/**
 * AgentRunner and persistence — https://docs.copilotkit.ai/vue/deepagents/backend/agent-runner
 *
 * The page's bounded InMemoryAgentRunner runtime (route.bounded.ts) mounted
 * through createCopilotNodeListener (harness: the page prints no handler).
 * NOTE: the page itself warns the limits are process-global — loading this
 * file re-configures in-memory limits for every runtime in this process.
 * `<basePath>/_harness/status` reports the SQLite variant's load result and
 * this process's start time (to show what a restart wipes).
 */
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

import { tryImport, withStatus, type SnippetStatus } from "../lib/doc-glue";
import { definePageRuntime } from "../lib/page-runtime";
import { runtime } from "../pages/backend-agent-runner/route.bounded";

const basePath = "/api/pages/backend-agent-runner";
const startedAt = new Date().toISOString();
const status: SnippetStatus[] = [{ file: "route.bounded.ts", ok: true, note: `InMemoryAgentRunner(200 threads / 50 runs / 128 MiB) at ${basePath}` }];
await tryImport(() => import("../pages/backend-agent-runner/route.sqlite"), "route.sqlite.ts", status);
await tryImport(() => import("../pages/backend-agent-runner/my-runner"), "my-runner.ts", status);
await tryImport(() => import("../pages/backend-agent-runner/supersede"), "supersede.ts", status);

export default definePageRuntime({
  basePath,
  listener: withStatus(
    basePath,
    () => ({ processStartedAt: startedAt, snippets: status }),
    createCopilotNodeListener({ runtime, basePath, cors: true }),
  ),
  description: "AgentRunner — bounded InMemoryAgentRunner",
});

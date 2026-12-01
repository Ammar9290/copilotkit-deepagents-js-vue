/**
 * AgentRunner and persistence — harness compositions of the page's runner
 * snippets (the page shows each runner alone, never registered):
 *   agent `my-runner`  … the page's MyRunner subclass  (/my-runner/…)
 *   agent `supersede`  … the page's onConcurrentRun: "supersede" runner (/supersede/…)
 *   `sqlite`            … the page's SqliteAgentRunner runtime, if it loads (/sqlite/…)
 * Each is a separate CopilotRuntime (a runner applies to a whole runtime).
 */
import type { IncomingMessage, ServerResponse } from "node:http";

import { BuiltInAgent, CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

import { definePageRuntime } from "../lib/page-runtime";
import { MyRunner } from "../pages/backend-agent-runner/my-runner";
import { runner as supersedeRunner } from "../pages/backend-agent-runner/supersede";

const basePath = "/api/pages/backend-agent-runner-variants";
const agent = () => new BuiltInAgent({ model: "openai/gpt-6-luna" });

const mounts: Record<string, (req: IncomingMessage, res: ServerResponse) => unknown> = {
  "my-runner": createCopilotNodeListener({
    runtime: new CopilotRuntime({ agents: { default: agent() }, runner: new MyRunner() }),
    basePath: `${basePath}/my-runner`,
    cors: true,
  }),
  supersede: createCopilotNodeListener({
    runtime: new CopilotRuntime({ agents: { default: agent() }, runner: supersedeRunner }),
    basePath: `${basePath}/supersede`,
    cors: true,
  }),
};

let sqliteError = "";
try {
  const { runtime } = await import("../pages/backend-agent-runner/route.sqlite");
  mounts.sqlite = createCopilotNodeListener({ runtime, basePath: `${basePath}/sqlite`, cors: true });
} catch (err) {
  sqliteError = `${(err as Error).name}: ${(err as Error).message}`;
}

export default definePageRuntime({
  basePath,
  listener: async (req, res) => {
    const seg = (req.url ?? "").slice(basePath.length + 1).split(/[/?]/)[0];
    const m = mounts[seg];
    if (m) {
      await m(req, res);
      return;
    }
    res.writeHead(seg === "sqlite" ? 503 : 404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: seg === "sqlite" ? "sqlite runtime failed to load" : "no such variant", detail: sqliteError }));
  },
  description: "AgentRunner — MyRunner / supersede / sqlite variants",
});

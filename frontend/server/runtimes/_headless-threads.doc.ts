/**
 * Headless Threads — the page's `server.ts`, VERBATIM. Not mounted: the
 * loader skips files starting with `_`. It cannot run here — `agent` and
 * `verifyAppSession` are never defined or imported on the page, and this
 * repo has no CPK_INTELLIGENCE_API_KEY. Kept so `tsc -p tsconfig.node.json`
 * reports exactly what a reader pasting it gets.
 */
//#region headless-threads-doc-server
import {
  CopilotKitIntelligence,
  CopilotRuntime,
} from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: { default: agent },
  intelligence: new CopilotKitIntelligence({
    apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  }),
  identifyUser: async (request) => {
    const session = await verifyAppSession(request);
    if (!session?.user) throw new Error("Unauthorized");
    return { id: session.user.id, name: session.user.name };
  },
  // Each new thread is named from its first user message.
  // For a short title from a model, pass { model: "openai/gpt-5-mini" }.
  // Set to false to disable:
  // generateThreadNames: false,
  // lockTtlSeconds: 20,
  // lockHeartbeatIntervalSeconds: 15,
  // lockKeyPrefix: "my-app",
});
//#endregion

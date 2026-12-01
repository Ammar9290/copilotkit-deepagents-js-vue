/**
 * Thread History Lifecycle — the page's "Scope Rich Threads to the signed-in
 * user" `server.ts`, VERBATIM. Not mounted (leading underscore). `agent` and
 * `verifyAppSession` are never defined on the page; no Intelligence key here.
 */
//#region threads-lifecycle-doc-server
import { CopilotKitIntelligence, CopilotRuntime } from "@copilotkit/runtime/v2";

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
});
//#endregion

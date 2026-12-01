// Authentication — https://docs.copilotkit.ai/vue/deepagents/auth
// "Enforce it in onBeforeHandler": the page's handler, verbatim between the
// region markers. Everything outside them is harness glue: the page never
// defines `runtime`, `verifyRequest` or `userOwnsThread`.
import { createCopilotRuntimeHandler, CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2"; // harness
import { WhoAmIAgent } from "./whoami-agent"; // harness

// harness: the agent the page leaves to LangGraph/FastAPI (Python only on the
// page; `as never` bridges @ag-ui/client 1.0.4 vs the runtime's 1.0.2 types).
// page). It reports the Authorization header the runtime forwarded to it.
const runtime = new CopilotRuntime({ agents: { default: new WhoAmIAgent() as never }, runner: new InMemoryAgentRunner() });

// harness: a toy token check — "Bearer <name>" is user <name>. A real app
// verifies a session or JWT here.
async function verifyRequest(request: Request): Promise<{ id: string } | null> {
  const auth = request.headers.get("authorization") ?? "";
  const m = /^Bearer\s+([a-z]+)$/i.exec(auth);
  return m ? { id: m[1].toLowerCase() } : null;
}

// harness: the page's `thread_owners` table, in memory. A thread is claimed
// by the first user who runs it (the page says to write the row when the
// conversation is created).
export const threadOwners = new Map<string, string>();
async function userOwnsThread(userId: string, threadId: string): Promise<boolean> {
  const owner = threadOwners.get(threadId);
  if (!owner) {
    threadOwners.set(threadId, userId);
    return true;
  }
  return owner === userId;
}

//#region on-before-handler
const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
  hooks: {
    onRequest: async ({ request }) => {
      // Authenticate first: reject anonymous callers outright.
      const user = await verifyRequest(request);
      if (!user) throw new Response("Unauthorized", { status: 401 });
    },

    onBeforeHandler: async ({ request, route }) => {
      const user = await verifyRequest(request);

      // Routes that name a thread directly.
      if ("threadId" in route) {
        if (!(await userOwnsThread(user.id, route.threadId))) {
          throw new Response("Forbidden", { status: 403 });
        }
        return;
      }

      // agent/run and agent/connect carry the thread in the body instead.
      if (route.method === "agent/run" || route.method === "agent/connect") {
        // Clone: the handler still needs to read the original body.
        const { threadId } = await request.clone().json();
        if (threadId && !(await userOwnsThread(user.id, threadId))) {
          throw new Response("Forbidden", { status: 403 });
        }
      }
    },
  },
});
//#endregion

export { handler }; // harness

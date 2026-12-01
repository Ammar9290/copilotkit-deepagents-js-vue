// harness — NOT doc code. The auth page's agent side is Python only
// (LangGraph Platform @auth.authenticate / FastAPI dependency). This tiny
// AG-UI agent stands in for it: it answers with the Authorization header the
// runtime forwarded onto the agent (runtime sets `agent.headers` on the
// per-request clone), so the demo can show the hop the page describes.
import { AbstractAgent, EventType, type BaseEvent, type RunAgentInput } from "@ag-ui/client";
import { Observable } from "rxjs";

export class WhoAmIAgent extends AbstractAgent {
  run(input: RunAgentInput): Observable<BaseEvent> {
    const headers = ((this as unknown as { headers?: Record<string, string> }).headers ?? {}) as Record<string, string>;
    const auth = headers.authorization ?? headers.Authorization;
    const user = auth?.replace(/^Bearer\s+/i, "");
    return new Observable<BaseEvent>((s) => {
      const { threadId, runId } = input;
      const messageId = crypto.randomUUID();
      s.next({ type: EventType.RUN_STARTED, threadId, runId } as BaseEvent);
      s.next({ type: EventType.TEXT_MESSAGE_START, messageId, role: "assistant" } as BaseEvent);
      s.next({
        type: EventType.TEXT_MESSAGE_CONTENT,
        messageId,
        delta: auth
          ? `The runtime forwarded \`authorization: ${auth}\` to me, so this run belongs to user **${user}** (thread ${threadId.slice(0, 8)}…). Forwarded header names: ${Object.keys(headers).join(", ") || "none"}.`
          : "No Authorization header reached the agent.",
      } as BaseEvent);
      s.next({ type: EventType.TEXT_MESSAGE_END, messageId } as BaseEvent);
      s.next({ type: EventType.RUN_FINISHED, threadId, runId } as BaseEvent);
      s.complete();
    });
  }
}

/**
 * Agent behind the Governed Action Approval UI route.
 *
 * https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop/governed-actions
 *
 * The page prints no agent — only the `GovernedAction` envelope, a Vue
 * interrupt card that reads it from `interrupt.metadata.action`, a Vue HITL
 * tool `approve_governed_action`, and a TypeScript `handleApproval` that calls
 * an undefined `executeSideEffect`. This file is the backend those pieces
 * imply, one tool per path:
 *
 * - `send_email` — the **interrupt** path. Builds the envelope with a
 *   server-side policy (the page's first guardrail), then `interrupt()`s with
 *   it and runs the page's `handleApproval` on the resume value.
 * - `apply_discount` — the **useHumanInTheLoop** path. The model must first
 *   call the browser tool `approve_governed_action` with an envelope; this
 *   tool then executes. Note the verdict on that path is whatever the LLM
 *   writes into the tool call — the page never says where it comes from.
 *
 * The interrupt value is `{ reason, message, action }`. There is no shape the
 * backend can send that lands in `interrupt.metadata.action`: the LangGraph
 * AG-UI adapter sets `metadata` to `{ langgraph: { raw: <value>, ns, ... } }`
 * and nothing else (see the route's findings).
 */

import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";
import { interrupt } from "@langchain/langgraph";
import { tool } from "langchain";
import { z } from "zod";
import { randomUUID } from "node:crypto";

import { MODEL } from "./shared.js";

//#region envelope
type GovernedAction = {
  id: string;
  summary: string;
  tool: string;
  reference: string;
  verdict: "allow" | "deny" | "require_approval";
  arguments: Record<string, unknown>;
};
//#endregion

// harness: the page leaves `executeSideEffect` undefined. A log line stands in
// for the real write API.
async function executeSideEffect(tool: string, args: Record<string, unknown>) {
  console.log(`[governed_actions_agent] EXECUTED ${tool}`, JSON.stringify(args));
  return { executed: true, tool, arguments: args };
}

//#region handle-approval
type ApprovalResponse = {
  approved: boolean;
  actionId: string;
  reference: string;
};

async function handleApproval(
  action: GovernedAction,
  response: ApprovalResponse,
) {
  if (
    response.approved &&
    response.actionId === action.id &&
    response.reference === action.reference
  ) {
    return executeSideEffect(action.tool, action.arguments);
  }

  return {
    skipped: true,
    reason: "The user did not approve this action.",
  };
}
//#endregion

// harness: a tiny server-side policy so all three verdicts are reachable.
function emailPolicy(to: string): Pick<GovernedAction, "verdict" | "reference"> {
  const domain = to.split("@")[1]?.toLowerCase() ?? "";
  if (domain === "acme.test") return { verdict: "allow", reference: "policy/email/internal-allow" };
  if (domain === "competitor.test") return { verdict: "deny", reference: "policy/email/competitor-block" };
  return { verdict: "require_approval", reference: "policy/email/external-review" };
}

//#region agent
const sendEmail = tool(
  async ({ to, subject, body }) => {
    const action: GovernedAction = {
      id: randomUUID(),
      summary: `Send "${subject}" to ${to}`,
      tool: "send_email",
      arguments: { to, subject, body },
      ...emailPolicy(to),
    };
    // Server-side guardrail: a denied action never executes, whatever the UI says.
    const response = interrupt({ reason: "governed_action", message: action.summary, action }) as
      | ApprovalResponse
      | undefined;
    if (action.verdict === "deny") {
      return JSON.stringify({ skipped: true, reason: `Blocked by ${action.reference}.` });
    }
    const result = await handleApproval(action, (response ?? {}) as ApprovalResponse);
    return JSON.stringify(result);
  },
  {
    name: "send_email",
    description: "Send an email. Governed: a policy check and possibly user approval run first.",
    schema: z.object({ to: z.string(), subject: z.string(), body: z.string() }),
  },
);

const applyDiscount = tool(
  async ({ customer, percent }) =>
    JSON.stringify(await executeSideEffect("apply_discount", { customer, percent })),
  {
    name: "apply_discount",
    description:
      "Apply a discount to a customer's account. Only call this after " +
      "`approve_governed_action` returned approved: true for the same action.",
    schema: z.object({ customer: z.string(), percent: z.number() }),
  },
);

export const agent = createDeepAgent({
  model: MODEL,
  tools: [sendEmail, applyDiscount],
  middleware: [copilotkitMiddleware],
  systemPrompt:
    "You are an operations assistant that performs governed actions.\n" +
    "- To send an email, call `send_email` directly; it runs its own policy " +
    "check and approval.\n" +
    "- To apply a discount, FIRST call `approve_governed_action` with an " +
    "envelope: a fresh `id`, a one-line `summary`, `tool: \"apply_discount\"`, " +
    "`reference: \"policy/discount/v1\"`, the `arguments` you will pass, and " +
    "`verdict`: \"allow\" for 10% or less, \"deny\" above 50%, otherwise " +
    "\"require_approval\". Call `apply_discount` only if the result says " +
    "approved: true for that id.\n" +
    "Report what happened in one sentence.",
});
//#endregion

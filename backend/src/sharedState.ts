/**
 * Agent behind the Shared State route.
 *
 * https://docs.copilotkit.ai/vue/deepagents/shared-state
 *
 * The page's frontend reads `notes?: string[]` and writes
 * `preferences?: { tone?: string }` on an agent registered as `workspace`.
 * Its only backend is a **Python** `create_agent` (not a Deep Agent) for a
 * different feature — state streaming of a `document` key. Its own comment
 * says the setup section "is not bundled for deepagents". Nothing on the page
 * shows how a Deep Agent declares `notes` / `preferences`, so this file is
 * written to the state contract the Vue code implies.
 *
 * Two things the page takes for granted that a Deep Agent does not do:
 *
 * 1. State keys must be declared on the agent's state schema. A key that is
 *    not declared is dropped from the graph's output schema and never reaches
 *    `agent.state` in the browser (STATE_SNAPSHOT filters it out). `zodState`
 *    marks the field so it survives. (Same pitfall the React TS harness hit.)
 *
 * 2. "The agent reads it back on its next turn" — only if something puts the
 *    state in front of the model. `copilotkitMiddleware` does not (its
 *    `exposeState` option only sees its OWN state schema fields). The
 *    `wrapModelCall` below, on the middleware that declares the fields, appends
 *    them to the system prompt. That is harness glue, not doc code.
 */

//#region agent
import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware, zodState } from "@copilotkit/sdk-js/langgraph";
import { Command } from "@langchain/langgraph";
import { createMiddleware, tool, ToolMessage } from "langchain";
import { z } from "zod";

import { MODEL } from "./shared.js";

const workspaceStateMiddleware = createMiddleware({
  name: "WorkspaceState",
  stateSchema: z.object({
    notes: zodState(z.array(z.string()).optional()),
    preferences: zodState(z.object({ tone: z.string().optional() }).optional()),
  }),
  // harness: lets the model see the UI-written preferences (and current notes).
  wrapModelCall: async (request, handler) => {
    const { notes, preferences } = request.state as {
      notes?: string[];
      preferences?: { tone?: string };
    };
    const note =
      `\n\nCurrent shared workspace state (written by the UI and by you):\n` +
      JSON.stringify({ notes: notes ?? [], preferences: preferences ?? {} }) +
      (preferences?.tone ? `\nThe user prefers a ${preferences.tone} tone — follow it.` : "");
    return handler({ ...request, systemPrompt: (request.systemPrompt ?? "") + note });
  },
});

const setNotes = tool(
  async ({ notes }, config) =>
    new Command({
      update: {
        notes,
        messages: [
          new ToolMessage({
            content: `Workspace notes updated (${notes.length}).`,
            name: "set_notes",
            tool_call_id: config.toolCall!.id!,
          }),
        ],
      },
    }),
  {
    name: "set_notes",
    description:
      "Replace the shared workspace notes with this full list. Include the " +
      "existing notes you want to keep — the list replaces the old one.",
    schema: z.object({ notes: z.array(z.string()) }),
  },
);

export const agent = createDeepAgent({
  model: MODEL,
  tools: [setNotes],
  middleware: [workspaceStateMiddleware, copilotkitMiddleware],
  systemPrompt:
    "You are a workspace assistant. The user's workspace has a list of short " +
    "notes that is shown in their app. Whenever they ask you to add, remove, " +
    "or change notes, call `set_notes` with the complete new list — never just " +
    "describe the notes in chat.",
});
//#endregion

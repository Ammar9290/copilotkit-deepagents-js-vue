/**
 * Agent behind the "Render agent state in your app" route.
 *
 * https://docs.copilotkit.ai/vue/deepagents/shared-state/rendering-in-app
 *
 * The page prints no backend. Its Canvas.vue reads
 * `{ title: string; items: { id, label, done }[] }` from the `default` agent
 * and seeds it from the UI if absent ("If the backend owns the initial state,
 * define it in the shared-state setup for that framework" — no such setup
 * exists for Deep Agents). This agent declares exactly those two keys and one
 * tool that writes them, so "every time the agent mutates its state" has
 * something to mutate it with.
 *
 * As on /shared-state: `zodState` keeps the keys in STATE_SNAPSHOT, and the
 * `wrapModelCall` (harness) shows the model the current canvas so it can edit
 * it, including the `done` flags the UI toggles.
 */

//#region agent
import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware, zodState } from "@copilotkit/sdk-js/langgraph";
import { Command } from "@langchain/langgraph";
import { createMiddleware, tool, ToolMessage } from "langchain";
import { z } from "zod";

import { MODEL } from "./shared.js";

const itemSchema = z.object({ id: z.string(), label: z.string(), done: z.boolean() });

const canvasStateMiddleware = createMiddleware({
  name: "CanvasState",
  stateSchema: z.object({
    title: zodState(z.string().optional()),
    items: zodState(z.array(itemSchema).optional()),
  }),
  // harness: put the current canvas in front of the model.
  wrapModelCall: async (request, handler) => {
    const { title, items } = request.state as { title?: string; items?: unknown[] };
    const note = `\n\nCurrent canvas state: ${JSON.stringify({ title, items: items ?? [] })}`;
    return handler({ ...request, systemPrompt: (request.systemPrompt ?? "") + note });
  },
});

const updateCanvas = tool(
  async ({ title, items }, config) =>
    new Command({
      update: {
        ...(title !== undefined ? { title } : {}),
        ...(items !== undefined ? { items } : {}),
        messages: [
          new ToolMessage({
            content: "Canvas updated.",
            name: "update_canvas",
            tool_call_id: config.toolCall!.id!,
          }),
        ],
      },
    }),
  {
    name: "update_canvas",
    description:
      "Update the project canvas shown in the user's app. Pass `title` to " +
      "rename it and/or `items` with the COMPLETE new checklist (existing " +
      "items you keep, with their ids and done flags, plus any new ones).",
    schema: z.object({
      title: z.string().optional(),
      items: z.array(itemSchema).optional(),
    }),
  },
);

export const agent = createDeepAgent({
  model: MODEL,
  tools: [updateCanvas],
  middleware: [canvasStateMiddleware, copilotkitMiddleware],
  systemPrompt:
    "You maintain a project canvas (a title and a checklist) displayed in the " +
    "user's app. When the user asks to change the title or add, remove, " +
    "complete or reopen items, call `update_canvas` — do not just describe " +
    "the change. Use short kebab-case ids for new items.",
});
//#endregion

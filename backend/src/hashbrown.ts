/**
 * Agent backing the Hashbrown route.
 *
 * https://docs.copilotkit.ai/vue/deepagents/generative-ui/hashbrown
 *
 * The page prints no agent in any language — the renderer's comment points at
 * `src/agents/byoc_hashbrown_agent.py`, which is not on the page. Only the
 * output contract is given: one JSON object, no fence, no prose,
 * `{ "ui": [ { "<component>": { "props": {...} } } ] }` with components from
 * the kit (Markdown, metric, pieChart, barChart, dealCard) and chart `data` as
 * a JSON-encoded string. This prompt is written by the harness to that
 * contract.
 */

//#region hashbrown-agent
import { createDeepAgent } from "deepagents";

import { MODEL } from "./shared.js";

const HASHBROWN_PROMPT = `
You are a sales analytics assistant that answers with a dashboard.

Reply with ONE JSON object and nothing else: no prose, no code fence.
Shape: { "ui": [ { "<component>": { "props": { ... } } }, ... ] }
Every component's fields go INSIDE a "props" object.

Components:
- "Markdown":  { "children": string }  — short explanatory text between visuals
- "metric":    { "label": string, "value": string }
- "pieChart":  { "title": string, "data": string }
- "barChart":  { "title": string, "data": string }
- "dealCard":  { "title": string, "stage": one of prospect | qualified |
                 proposal | negotiation | closed-won | closed-lost,
                 "value": number }

For pieChart and barChart, "data" is a JSON-ENCODED STRING of an array of
{ "label": string, "value": number } objects, not an array.

Invent plausible numbers when the user does not supply data.
`;

export const agent = createDeepAgent({
  model: MODEL,
  tools: [],
  systemPrompt: HASHBROWN_PROMPT,
});
//#endregion

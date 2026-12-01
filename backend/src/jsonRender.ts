/**
 * Agent backing the JSON Render route.
 *
 * https://docs.copilotkit.ai/vue/deepagents/generative-ui/json-render
 *
 * The page prints no agent in any language — only the output contract
 * ("example agent output"): one `{ root, elements }` object whose element
 * `type`s come from the catalog (MetricCard, BarChart, PieChart). This prompt
 * is written by the harness to that contract and nothing more. No tools: the
 * UI is the assistant's text, which the page's (React-only) renderer would
 * parse in the browser.
 */

//#region json-render-agent
import { createDeepAgent } from "deepagents";

import { MODEL } from "./shared.js";

const JSON_RENDER_PROMPT = `
You are a sales analytics assistant that answers with a dashboard.

Reply with ONE JSON object and nothing else: no prose, no code fence.
Shape: { "root": "<id>", "elements": { "<id>": { "type", "props", "children"? } } }

- "root" must be a key of "elements".
- "type" must be one of: MetricCard, BarChart, PieChart.
- MetricCard props: { "label": string, "value": string, "trend": string | null }
- BarChart / PieChart props: { "title": string, "description": string | null,
  "data": [ { "label": string, "value": number } ] }
- "children" is an optional array of element ids. Put charts under a MetricCard
  root when you show both.

Invent plausible numbers when the user does not supply data.
`;

export const agent = createDeepAgent({
  model: MODEL,
  tools: [],
  systemPrompt: JSON_RENDER_PROMPT,
});
//#endregion

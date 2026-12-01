/**
 * /generative-ui/components/transports — https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/transports
 *
 * The page's one runtime snippet, verbatim apart from `agent`: it is titled
 * `app/api/copilotkit/route.ts` (a Next.js path on the Vue page) and uses an
 * `agent` it never defines. `agent` here is the Deep Agent genui_agent
 * (harness). `generativeUI: true` gives every run the render_ui tool.
 *
 * Two more keys are registered for the page's "Only some agents" snippet,
 * which names `agentIds: ['shop']`:
 *   - `shop`  → genui_agent (gets the catalog)
 *   - `other` → sample_agent (no catalog from the provider)
 * And `markdown` → markdown_mode_agent, for the markdown-transport tab.
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

const agent = deepAgent("genui_agent"); // harness: the snippet's undefined `agent`

//#region transports-runtime
const runtime = new CopilotRuntime({
  agents: { default: agent },
  generativeUI: true,
});
//#endregion

// harness: the extra keys the demo's tabs talk to (see header).
const harnessRuntime = new CopilotRuntime({
  agents: {
    default: agent,
    shop: deepAgent("genui_agent"),
    other: deepAgent("sample_agent"),
    markdown: deepAgent("markdown_mode_agent"),
  },
  generativeUI: true,
});
void runtime; // the verbatim runtime above is type-checked; the mounted one adds the demo keys

export default definePageRuntime({
  basePath: "/api/pages/generative-ui-components-transports",
  runtime: harnessRuntime,
  description: "transports — genui_agent default (+ shop/other/markdown), generativeUI: true",
});

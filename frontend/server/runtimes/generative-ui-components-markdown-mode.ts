/**
 * /generative-ui/components/markdown-mode — https://docs.copilotkit.ai/vue/deepagents/generative-ui/components/markdown-mode
 *
 * The page prints no runtime and no TypeScript agent. With the markdown
 * transport "the runtime adds no render_ui tool"; the agent only needs the
 * run's context entries in its system prompt. markdown_mode_agent (Deep
 * Agent + copilotkitMiddleware) is registered as `default`.
 */
//#region runtime
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/generative-ui-components-markdown-mode",
  runtime: new CopilotRuntime({ agents: { default: deepAgent("markdown_mode_agent") } }),
  description: "markdown-mode — markdown_mode_agent (Deep Agent) as default",
});
//#endregion

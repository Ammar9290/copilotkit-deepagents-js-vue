/**
 * Open Generative UI — https://docs.copilotkit.ai/vue/deepagents/generative-ui/open-generative-ui
 *
 * "Enable it in the runtime", `src/app/api/copilotkit-ogui/route.ts`. The page
 * prints a fragment — `runtime: new CopilotRuntime({...}),` lifted out of an
 * enclosing object literal, with `agents` coming from code that is not shown
 * ("see main route.ts"). The fragment is kept verbatim (including its
 * `@ts-ignore`) inside a harness object; the harness supplies `agents`.
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2"; // harness: the fragment has no imports

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

// harness: `agents` is never shown. The keys are the two ids the fragment's
// `openGenerativeUI.agents` list names — the middleware is applied only to them.
const agents = {
  "open-gen-ui": deepAgent("open_gen_ui_agent"),
  "open-gen-ui-advanced": deepAgent("open_gen_ui_agent"),
};

const page = {
  //#region ogui-runtime
      runtime: new CopilotRuntime({
        // @ts-ignore -- see main route.ts
        agents,
        openGenerativeUI: {
          agents: ["open-gen-ui", "open-gen-ui-advanced"],
        },
      }),
  //#endregion
};

export default definePageRuntime({
  basePath: "/api/pages/generative-ui-open-generative-ui",
  runtime: page.runtime,
  description: "Open Generative UI — open_gen_ui_agent as open-gen-ui / open-gen-ui-advanced",
});

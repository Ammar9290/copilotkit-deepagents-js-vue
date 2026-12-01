import type { IncomingMessage, ServerResponse } from "node:http";

import type { CopilotRuntime } from "@copilotkit/runtime/v2";

/**
 * One doc page's runtime. Every file in `server/runtimes/` default-exports one
 * of these; `server.ts` mounts them all on the single :8200 server.
 *
 * Why one runtime per page: most Vue doc snippets render `<CopilotChat />`
 * with no agent id, i.e. they talk to the agent registered as `default`. Giving
 * each page its own runtime — whose `default` is that page's Deep Agent —
 * lets those snippets run verbatim. The only line a Demo changes is the
 * provider's `runtime-url`, and it says so where it does.
 *
 * Supply `runtime` for the normal case (mounted through
 * createCopilotNodeListener with `cors: true`, as the Quickstart does), or
 * `listener` when a page's doc wires the HTTP layer itself (Express, custom
 * auth, …). `listener` receives requests whose path starts with `basePath`.
 */
export interface PageRuntime {
  /** e.g. "/api/pages/frontend-tools". Must be unique. */
  basePath: string;
  runtime?: CopilotRuntime;
  listener?: (req: IncomingMessage, res: ServerResponse) => void | Promise<void>;
  /** One line shown in the startup log. */
  description?: string;
}

export function definePageRuntime(r: PageRuntime): PageRuntime {
  return r;
}

/**
 * harness: glue for the Built-in Agent / Runtime / Auth routes. Nothing in
 * here comes from a doc page.
 *
 * - `rebase` lets a page's own handler keep `basePath: "/api/copilotkit"`
 *   verbatim: requests arrive under `/api/pages/<slug>` and are rewritten to
 *   the page's basePath before the page's handler sees them.
 * - `tryImport` loads a verbatim snippet module that is expected to throw at
 *   load time (undefined identifiers, unreachable top-level awaits, missing
 *   peer packages) and records the error text instead of taking the whole
 *   runtime file down with it.
 * - `withStatus` serves `GET <basePath>/_harness/status` with that record so
 *   the demos can print what failed, live.
 */
import type { IncomingMessage, ServerResponse } from "node:http";

export type AnyListener = (req: IncomingMessage, res: ServerResponse) => unknown;
export type Listener = (req: IncomingMessage, res: ServerResponse) => Promise<void>;

export function rebase(from: string, to: string, listener: AnyListener): Listener {
  return async (req, res) => {
    const url = req.url ?? "/";
    if (url === from || url.startsWith(`${from}/`) || url.startsWith(`${from}?`)) {
      req.url = to + url.slice(from.length);
    }
    await listener(req, res);
  };
}

export interface SnippetStatus {
  file: string;
  ok: boolean;
  error?: string;
  note?: string;
}

export async function tryImport<T = Record<string, unknown>>(
  load: () => Promise<unknown>,
  file: string,
  status: SnippetStatus[],
): Promise<T | undefined> {
  try {
    // A snippet with a top-level await on an unreachable host must not stall
    // server start-up for every other page: give up after 8 s.
    const mod = (await Promise.race([
      load(),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("harness: module still loading after 8 s (top-level await pending)")), 8000).unref(),
      ),
    ])) as T;
    status.push({ file, ok: true });
    return mod;
  } catch (err) {
    const e = err as Error;
    status.push({ file, ok: false, error: `${e?.name ?? "Error"}: ${e?.message ?? String(err)}` });
    return undefined;
  }
}

export function withStatus(basePath: string, status: () => unknown, listener: AnyListener): Listener {
  return async (req, res) => {
    const url = req.url ?? "/";
    if (url.startsWith(`${basePath}/_harness/status`)) {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(status(), null, 2));
      return;
    }
    await listener(req, res);
  };
}

/**
 * The Copilot Runtime server — one Node process on :8200, as the Vue
 * Quickstart sets it up (`createServer(createCopilotNodeListener({ runtime,
 * basePath: "/api/copilotkit", cors: true }))`).
 *
 * The harness difference: instead of a single runtime it mounts every module
 * in `server/runtimes/`, each at its own basePath, on the same server. The
 * longest matching basePath wins, so `/api/pages/x/...` reaches page x and
 * everything else under `/api/copilotkit` reaches the Quickstart's runtime.
 *
 * Run: `npm run dev:runtime` (tsx, watching). Needs OPENAI_API_KEY in
 * frontend/.env — the Quickstart's "Model auth errors" troubleshooting entry.
 */
import { readdirSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

import { LANGGRAPH_DEPLOYMENT_URL } from "./server/lib/deep-agent";
import type { PageRuntime } from "./server/lib/page-runtime";

type Handler = (req: IncomingMessage, res: ServerResponse) => unknown;

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(here, "server", "runtimes");

async function loadRuntimes(): Promise<{ basePath: string; handle: Handler; description?: string }[]> {
  const files = readdirSync(dir).filter((f) => /\.(ts|mts|js)$/.test(f) && !f.startsWith("_"));
  const mounted: { basePath: string; handle: Handler; description?: string }[] = [];

  for (const file of files) {
    try {
      const mod = (await import(pathToFileURL(path.join(dir, file)).href)) as { default?: PageRuntime };
      const page = mod.default;
      if (!page?.basePath) {
        console.warn(`[runtime] ${file}: no default PageRuntime export — skipped`);
        continue;
      }
      const handle: Handler | undefined = page.listener
        ? page.listener
        : page.runtime
          ? (createCopilotNodeListener({ runtime: page.runtime, basePath: page.basePath, cors: true }) as Handler)
          : undefined;
      if (!handle) {
        console.warn(`[runtime] ${file}: neither runtime nor listener — skipped`);
        continue;
      }
      if (mounted.some((m) => m.basePath === page.basePath)) {
        console.warn(`[runtime] ${file}: duplicate basePath ${page.basePath} — skipped`);
        continue;
      }
      mounted.push({ basePath: page.basePath, handle, description: page.description });
    } catch (err) {
      // One page's broken runtime must not take the other forty down. The
      // failure is logged and the page's demo will show the error.
      console.error(`[runtime] ${file}: failed to load —`, err);
    }
  }

  // Longest prefix first, so /api/pages/x is matched before /api/copilotkit.
  return mounted.sort((a, b) => b.basePath.length - a.basePath.length);
}

const mounted = await loadRuntimes();

const port = Number(process.env.RUNTIME_PORT ?? 8611);

createServer(async (req, res) => {
  const url = req.url ?? "/";
  if (url === "/health") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: true, runtimes: mounted.map((m) => m.basePath) }));
    return;
  }
  const hit = mounted.find((m) => url === m.basePath || url.startsWith(`${m.basePath}/`) || url.startsWith(`${m.basePath}?`));
  if (!hit) {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end(`No runtime mounted for ${url}`);
    return;
  }
  try {
    await hit.handle(req, res);
  } catch (err) {
    console.error(`[runtime] ${hit.basePath}:`, err);
    if (!res.headersSent) res.writeHead(500);
    res.end(String(err));
  }
}).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
  for (const m of [...mounted].reverse()) {
    console.log(`  ${m.basePath.padEnd(48)} ${m.description ?? ""}`);
  }
  console.log(`  Deep Agents (LangGraph dev server): ${LANGGRAPH_DEPLOYMENT_URL}`);
});

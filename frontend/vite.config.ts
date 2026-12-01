import { readFile } from "node:fs/promises";
import path from "node:path";

import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig, type Plugin } from "vite";

/**
 * The repo root — one level above `frontend/`. Source panels on every notes
 * route read files relative to it, so `backend/src/x.ts` and
 * `frontend/src/routes/...` are addressed the same way the README names them.
 */
const REPO_ROOT = path.resolve(__dirname, "..");

/**
 * Dev-only endpoint behind <SourceCode>: `GET /__source?file=<repo-relative>`.
 *
 * Every notes route shows the code that is actually running, read off disk on
 * each request, so a panel can never drift from the file beside it. Paths are
 * resolved against the repo root and refused if they escape it or touch a
 * secret.
 */
function sourcePlugin(): Plugin {
  return {
    name: "harness-source",
    configureServer(server) {
      server.middlewares.use("/__source", async (req, res) => {
        const url = new URL(req.url ?? "", "http://x");
        const file = url.searchParams.get("file") ?? "";
        const abs = path.resolve(REPO_ROOT, file);
        const rel = path.relative(REPO_ROOT, abs);
        if (!file || rel.startsWith("..") || path.isAbsolute(rel) || /(^|[\/])\.env/.test(rel)) {
          res.statusCode = 400;
          res.end("refused");
          return;
        }
        try {
          const text = await readFile(abs, "utf8");
          res.setHeader("content-type", "text/plain; charset=utf-8");
          res.end(text);
        } catch {
          res.statusCode = 404;
          res.end(`not found: ${file}`);
        }
      });
    },
  };
}

// The Copilot Runtime is its own Node process (server.ts, :8200) exactly as the
// Vue Quickstart sets it up. Proxying /api lets doc snippets that use a
// relative `runtime-url="/api/copilotkit"` work unchanged beside the
// Quickstart's absolute http://localhost:8200 URL.
const RUNTIME_ORIGIN = process.env.RUNTIME_ORIGIN ?? "http://localhost:8611";

export default defineConfig({
  plugins: [vue(), tailwindcss(), sourcePlugin()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
  server: {
    port: 5210,
    proxy: {
      "/api": { target: RUNTIME_ORIGIN, changeOrigin: true },
    },
  },
});

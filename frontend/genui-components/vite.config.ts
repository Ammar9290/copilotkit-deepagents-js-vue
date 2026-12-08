// ADDED: own small Vite app for the Components and surfaces page (React docs page, Vue tab), so the
// page's own src/main.ts (with the chart and map plugins) runs as written without touching the shared
// harness entry. Shares frontend/node_modules. Port 5211 (doc: Vite default 5173), QA-RULES §4.
import path from "node:path";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
  root: __dirname,
  plugins: [vue()],
  server: { port: 5211, strictPort: true },
  cacheDir: path.resolve(__dirname, "../node_modules/.vite-genui-components"),
});

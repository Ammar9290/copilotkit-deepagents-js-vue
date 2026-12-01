<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Thread list/clear answer 403 on the default runner — the page says they are open",
    tone: "warn",
    body: [
      "The page (and its warning callout) says that on `InMemoryAgentRunner` \"`GET /threads` lists every thread in the process, and `POST /threads/clear` wipes them all\" and that clear \"always answers `204`\". With `@copilotkit/runtime` 1.87.0 both return `403 {\"error\":\"thread_access_not_configured\",\"message\":\"Listing and clearing threads need a caller identity. Pass identifyUser … or pass threads: { access: \\\"open\\\" } …\"}`.",
      "Neither `identifyUser` outside Intelligence nor the `threads: { access }` option appears on the page. `/threads/:id/messages`, `/events` and `/state` do answer 200 for any id, as the page warns. `/info` advertises `threadEndpoints.list: false`.",
    ],
  },
  {
    title: "Everything else matches, probed live",
    body: "Multi-route: `/info` 200; `/inspector-metadata` 204 (no Intelligence); `run` and `connect` stream SSE (`RUN_STARTED → TEXT_MESSAGE_* → RUN_FINISHED`, connect replays the thread); `stop` with `{\"foo\":1}` → `400 {\"error\":\"Invalid stop request\"}`, with `{}` → `200 {\"stopped\":false,…}`; unknown agent → `404 {\"error\":\"Agent not found\",…}` exactly as quoted; `/transcribe` → `503 service_not_configured`. Single-route: `POST {\"method\":\"info\"}` returns `singleRoute` info; `GET …/info` 404s. `onRequest` hook: 401 without Authorization, 200 with it.",
  },
  {
    title: "The Vue client does discover a single-route runtime",
    body: "The chat in the demo points at the single-route Express runtime with `use-single-endpoint` omitted and gets an answer — the page's claim holds for `@copilotkit/vue` 1.87.0.",
  },
  {
    title: "Snippets that cannot run as printed",
    tone: "warn",
    body: [
      "The single-route snippet is titled `app/api/copilotkit/route.ts (Express)` — a Next.js path for an Express mount — and calls `app.use(...)` on an `app` it never creates (two harness lines add `express()`). The `onRequest`/`onBeforeHandler`/`cors` examples are bare `createCopilotExpressHandler({...})` expressions on an undefined `runtime`; `onBeforeHandler` also needs `resolveUser`/`userOwnsThread`, which the page does not define (exercised on the Authentication route).",
      "The page's only Vue code is a bare `<CopilotKitProvider runtime-url=\"/api/copilotkit\"><YourApp /></CopilotKitProvider>` fragment — no script, no import, `YourApp` undefined.",
    ],
  },
  {
    title: "React wording on the Vue page",
    body: "The \"Other runtime languages\" callout tells the reader to use `useSingleEndpoint={false}` \"with the React provider\"; the framework-wrapper callout also uses the JSX form. The Vue equivalent (`:use-single-endpoint`) is given only further down.",
  },
  {
    title: "Not exercised",
    body: "Intelligence-only behaviour (JSON run/connect bodies, `runtimeEntitlements`, `InspectorMetadataV1`, thread PATCH/DELETE/archive/subscribe) needs a `CPK_INTELLIGENCE_API_KEY`, which this repo does not have.",
  },
];

const sources: SourceRef[] = [
  { title: "Single-route Express snippet (+ `app` glue)", file: "frontend/server/pages/backend-runtime-endpoints/route.single-route.ts" },
  { title: "onRequest hook snippet (+ glue)", file: "frontend/server/pages/backend-runtime-endpoints/auth-hooks.ts" },
  { title: "Multi-route mount (harness)", file: "frontend/server/runtimes/backend-runtime-endpoints.ts" },
  { title: "The page's Vue fragment (not mounted)", file: "frontend/src/routes/backend/runtime-endpoints/App.vue", region: "single-route-vue" },
  { title: "Demo — the probes", file: "frontend/src/routes/backend/runtime-endpoints/Demo.vue" },
];
</script>

<template>
  <RouteNotes
    path="/backend/runtime-endpoints"
    :what="[
      'The HTTP routes a TypeScript Copilot Runtime serves under its basePath — info, run/connect/stop, thread history, transcribe, inspector metadata — in multi-route mode, and the single `POST` envelope endpoint in single-route mode.',
      'The demo mounts the page\'s single-route Express runtime, the same runtime in multi-route mode, and the page\'s `onRequest` 401 hook, then requests every listed route from the browser and prints status and body next to what the page says.',
    ]"
    :try-it="{
      prompts: ['Reply with the single word: pong'],
      expect: 'The chat (single-route runtime) answers “pong”. The probe panel fills in on load: 200/204/SSE for info, inspector-metadata, run, connect and thread reads; 403 for /threads and /threads/clear; 400 for a bad stop body; 404 for an unknown agent; 401 then 200 for the onRequest hook.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>

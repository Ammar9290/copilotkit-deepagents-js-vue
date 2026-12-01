<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "SqliteAgentRunner cannot be constructed here — better-sqlite3 is not installed",
    tone: "warn",
    body: "`@copilotkit/sqlite-runner` 1.87.0 is installed, but its optional peer `better-sqlite3` is not; importing the page's SQLite route fails with `Error: Cannot find package 'better-sqlite3' imported from …/@copilotkit/sqlite-runner/dist/sqlite-runner.mjs`. The page does say to install the peer; it is not installed in this repo and was not added (harness rule). So the durable half of the persistence comparison is unverified.",
  },
  {
    title: "In-memory history is lost on restart — verified",
    body: "Raw run on thread `ea81911d…` (\"Remember the word KUMQUAT\"): `GET /threads/:id/messages` returned both messages. After `touch server.ts` (runtime restart, new `processStartedAt`), the same request returned `{\"messages\":[]}` and `connect` returned an empty SSE stream. The demo keeps its thread id in localStorage so the same check can be repeated in the browser.",
  },
  {
    title: "Concurrent runs: default throws, supersede replaces — verified",
    body: "Two runs on one thread, the second 3 s into the first: the bounded default runner answered the second with `RUN_ERROR {\"message\":\"Thread already running\",\"code\":\"THREAD_ALREADY_RUNNING\"}` (HTTP 200, inside the SSE stream) and let the first finish. With the page's `onConcurrentRun: \"supersede\"` runner the second ran to completion and the first stream ended `RUN_STARTED → RUN_FINISHED` with no text — superseded, but reported as finished, not as an error.",
  },
  {
    title: "`GET /threads` is 403, not \"every thread in the process\"",
    tone: "warn",
    body: "The page's warning says the in-memory runner's `GET /threads` lists every thread and `POST /threads/clear` wipes them. 1.87.0 answers both with `403 thread_access_not_configured` unless `identifyUser` or `threads: { access: \"open\" }` is set (see Runtime endpoints). Per-thread `messages` is still readable by any caller who knows the id.",
  },
  {
    title: "Route files without a handler; limits are process-global",
    body: [
      "Every snippet is titled `app/api/copilotkit/[[...slug]]/route.ts` (Next.js) but contains only `const runtime = …` — no handler, no exports. The harness mounts it with `createCopilotNodeListener`.",
      "As the page warns, the bounded runner's limits apply to every `InMemoryAgentRunner` in the process: loading this route re-configures in-memory limits for all runtimes in this harness (200 threads / 50 runs / 128 MiB).",
    ],
  },
  {
    title: "Custom runner subclass works as printed",
    body: "`MyRunner extends InMemoryAgentRunner` with `override run/connect` type-checks and serves `/backend-agent-runner-variants/my-runner/*` (harness composition: the page never registers it).",
  },
];

const sources: SourceRef[] = [
  { title: "Bounded InMemoryAgentRunner (mounted)", file: "frontend/server/pages/backend-agent-runner/route.bounded.ts", region: "bounded" },
  { title: "SqliteAgentRunner (fails: better-sqlite3)", file: "frontend/server/pages/backend-agent-runner/route.sqlite.ts", region: "sqlite" },
  { title: "MyRunner subclass", file: "frontend/server/pages/backend-agent-runner/my-runner.ts", region: "my-runner" },
  { title: "onConcurrentRun: supersede", file: "frontend/server/pages/backend-agent-runner/supersede.ts", region: "supersede" },
  { title: "Mount (harness)", file: "frontend/server/runtimes/backend-agent-runner.ts" },
  { title: "Variants (harness)", file: "frontend/server/runtimes/backend-agent-runner-variants.ts" },
];
</script>

<template>
  <RouteNotes
    path="/backend/agent-runner"
    :what="[
      'The `AgentRunner` behind `run`/`connect`/`stop`: the default `InMemoryAgentRunner` (bounded, lost on restart), the file-backed `SqliteAgentRunner`, how a busy thread handles a second run, and subclassing a runner.',
      'The demo chats on a fixed thread id against the page\'s bounded in-memory runner and reads that thread straight from the runtime. Restart the runtime (touch frontend/server.ts), reload, and the history probe comes back empty.',
    ]"
    :try-it="{
      prompts: ['Remember the word KUMQUAT and reply OK.'],
      expect: 'The agent replies; “re-run” on the messages probe shows both messages. After a runtime restart and reload, the same probe shows {&quot;messages&quot;:[]}. The SQLite probe shows the better-sqlite3 load error (503).',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>

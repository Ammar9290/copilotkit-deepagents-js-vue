<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import HarnessChat from "../../built-in-agent/_harness/HarnessChat.vue";
import ProbePanel, { type Probe } from "../_harness/ProbePanel.vue";

// harness: the page's only Vue code is a template fragment with no script
// (see Notes). Left: the Quickstart's provider + chat against the page's
// single-route Express runtime, with `use-single-endpoint` omitted — the
// page says the Vue client discovers the transport. Right: every route the
// page lists, requested live.
const M = "/api/pages/backend-runtime-endpoints"; // multi-route
const S = "/api/pages/backend-runtime-endpoints-single"; // single-route
const A = "/api/pages/backend-runtime-endpoints-auth"; // onRequest hook

const runBody = (c: Record<string, string>) => ({
  threadId: c.threadId,
  runId: crypto.randomUUID(),
  messages: [{ id: crypto.randomUUID(), role: "user", content: "Reply with the single word: pong" }],
  tools: [],
  context: [],
  state: {},
  forwardedProps: {},
});

const probes: Probe[] = [
  { label: `${M}/info`, method: "GET", path: `${M}/info`, expect: "JSON describing registered agents" },
  { label: `${M}/inspector-metadata`, method: "GET", path: `${M}/inspector-metadata`, expect: "204 when not backed by Intelligence" },
  { label: `${M}/agent/default/run`, method: "POST", path: `${M}/agent/default/run`, body: runBody, expect: "SSE stream of AG-UI events" },
  { label: `${M}/agent/default/connect`, method: "POST", path: `${M}/agent/default/connect`, body: (c: Record<string, string>) => ({ ...runBody(c), messages: [] }), expect: "SSE replay of the thread" },
  { label: `${M}/threads`, method: "GET", path: `${M}/threads`, expect: "in-memory runner: lists every thread in the process" },
  { label: `${M}/threads/:threadId/messages`, method: "GET", path: (c) => `${M}/threads/${c.threadId}/messages`, expect: "the thread's full message history" },
  { label: `${M}/threads/:threadId/events`, method: "GET", path: (c) => `${M}/threads/${c.threadId}/events`, expect: "{ events: [...] }" },
  { label: `${M}/threads/:threadId/state`, method: "GET", path: (c) => `${M}/threads/${c.threadId}/state`, expect: "last state snapshot" },
  { label: `${M}/agent/default/stop/:threadId {"foo":1}`, method: "POST", path: (c) => `${M}/agent/default/stop/${c.threadId}`, body: { foo: 1 }, expect: "400 — any other key is rejected" },
  { label: `${M}/agent/default/stop/:threadId {}`, method: "POST", path: (c) => `${M}/agent/default/stop/${c.threadId}`, body: {}, expect: "stops the in-progress run" },
  { label: `${M}/agent/nope/connect`, method: "POST", path: `${M}/agent/nope/connect`, body: (c: Record<string, string>) => ({ threadId: c.threadId }), expect: '404 {"error":"Agent not found",…}' },
  { label: `${M}/transcribe`, method: "POST", path: `${M}/transcribe`, expect: "transcribe audio" },
  { label: `${M}/threads/clear`, method: "POST", path: `${M}/threads/clear`, expect: "always 204" },
  { label: `${S} {"method":"info"}`, method: "POST", path: S, body: { method: "info" }, expect: "single-route info envelope" },
  { label: `${S}/info (multi-route URL on single-route)`, method: "GET", path: `${S}/info`, expect: "404 — mismatched pair" },
  { label: `${A}/info (no Authorization)`, method: "GET", path: `${A}/info`, expect: "401 from onRequest" },
  { label: `${A}/info (Authorization: Bearer demo)`, method: "GET", path: `${A}/info`, headers: { authorization: "Bearer demo" }, expect: "200" },
];
</script>

<template>
  <DemoFrame parent-path="/backend/runtime-endpoints" subtitle="multi-route · single-route · onRequest — probed live">
    <div class="grid h-full grid-cols-1 md:grid-cols-[2fr_3fr]">
      <div class="min-h-0 border-r border-slate-200 dark:border-slate-800">
        <HarnessChat :runtime-url="S" />
      </div>
      <div class="min-h-0">
        <ProbePanel :probes="probes" autorun />
      </div>
    </div>
  </DemoFrame>
</template>

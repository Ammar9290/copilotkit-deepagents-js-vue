<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "/vue/deepagents/threads is a 308 redirect to AG-UI Streams",
    body: "The sidebar's Threads entry lands on `/vue/deepagents/AG-UI-Streams`, a product page for CopilotKit Intelligence. This route covers that page.",
  },
  {
    title: "No code to run: the setup is a coding-agent prompt and a CLI",
    tone: "warn",
    body: "The only blocks are a prompt for your coding agent, `npx --yes copilotkit@latest onboard start --intent add-rich-threads`, `npx copilotkit@latest init` and `npm run dev`. Nothing is Vue- or Deep-Agents-specific, and the CLI path requires browser sign-in to an Intelligence project. Not run here (no Intelligence account in this harness).",
  },
  {
    title: "What a runtime gives you without Intelligence (probed live)",
    body: [
      "Plain runtime (`/api/pages/sample`): `GET /info` → `threadEndpoints.list: false`; `GET /threads` → **403** `thread_access_not_configured`, with a message that names `identifyUser` or `threads: { access: \"open\" }`.",
      "With `identifyUser` + `InMemoryAgentRunner` (`/api/pages/threads`): `list: true`, `mutations: false`. `GET /threads` → 200 and lists threads after a run (scoped to `createdById: demo-user`). `PATCH`/`DELETE /threads/:id` → **422** \"Missing CopilotKitIntelligence configuration. Thread operations require a CopilotKitIntelligence instance…\". In-memory threads vanish when the runtime process restarts.",
      "Neither of those runtime options appears on this page; they are documented only on the runtime type in `@copilotkit/runtime` 1.87.0.",
    ],
  },
  {
    title: "CTA links drop the framework prefix; one image is relative to the site root",
    body: "The Threads Drawer / Headless Threads cards link to `/prebuilt-components/copilot-threads-drawer` and `/headless-threads` (no `/vue/deepagents`). The support-desk screenshot is `/images/threads/support-desk-threads.png`, and the diagrams are MDX `<Image>` components that the `.md` export leaves unrendered.",
  },
];

const sources: SourceRef[] = [
  { title: "Demo.vue — harness runtime probe + chat (the page prints no code)", file: "frontend/src/routes/threads/Demo.vue" },
  { title: "Runtime — identifyUser + InMemoryAgentRunner (harness)", file: "frontend/server/runtimes/threads.ts", region: "threads-runtime" },
  { title: "Doc snapshot — AG-UI-Streams.md", file: "doc-snapshot/pages/AG-UI-Streams.md" },
];
</script>

<template>
  <RouteNotes
    path="/threads"
    :what="[
      'AG-UI Streams (formerly Rich Threads): CopilotKit Intelligence records the AG-UI events of each conversation under a stable `threadId` so a returning user gets the full interactive history back, reconnects to live runs, and sees threads synced across devices.',
      'The page prints nothing to run, so the demo shows what the runtime itself reports about threads with and without `identifyUser`, next to a chat that creates a thread when you send a message.',
    ]"
    :try-it="{
      prompts: ['hi'],
      expect: 'After the reply, Re-run probe: the /api/pages/threads list gains one thread owned by demo-user; the plain runtime stays 403.',
      fail: 'An empty list after a run means the runtime restarted (in-memory threads are gone).',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>

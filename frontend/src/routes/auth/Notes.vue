<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "The frontend snippet is React",
    tone: "warn",
    body: "`frontend/src/app/page.tsx` with `import { CopilotKit } from \"@copilotkit/react-core/v2\"` and `<CopilotKit runtimeUrl headers={{ Authorization: … }}>`. The Vue equivalent — `CopilotKitProvider`'s `headers` prop, which `@copilotkit/vue` 1.87.0 does have — is never shown. The demo uses it (harness), with a user switcher.",
  },
  {
    title: "The agent side is Python only",
    tone: "warn",
    body: "Both backend tabs are Python (LangGraph Platform `@auth.authenticate`, FastAPI dependency); the tool-gating example is Python too. Nothing shows how a TypeScript Deep Agent (`createDeepAgent` on `langgraph dev`) reads the forwarded identity. The demo's agent is a harness AG-UI agent that echoes the header the runtime forwarded to it.",
  },
  {
    title: "Forwarding and the page's hooks work — verified",
    body: "Raw run with `authorization: Bearer alice`, `x-tenant-id: acme`, `x-forwarded-for: 1.2.3.4`: the agent received `authorization` and `x-tenant-id`, and `x-forwarded-for` was stripped (default denylist). The page's `onRequest` returns 401 with no token; its `onBeforeHandler` returned 403 when bob ran or read alice's thread, and 200 for alice.",
  },
  {
    title: "The TypeScript handler does not type-check as printed",
    tone: "warn",
    body: "In `onBeforeHandler`, `const user = await verifyRequest(request)` is used as `user.id` twice → `TS18047: 'user' is possibly 'null'` (the page's own `onRequest` treats the same call as nullable). `verifyRequest`, `userOwnsThread` and `runtime` are never defined; the harness supplies a toy `Bearer <name>` check and an in-memory ownership map.",
  },
  {
    title: "Thread routes are already closed on 1.87.0",
    body: "The page says the in-memory runner's `GET /threads` lists every thread and `threads/clear` wipes all; in 1.87.0 both answer `403 thread_access_not_configured` without `identifyUser` (see Runtime endpoints). Per-thread reads are open, which is what the page's `onBeforeHandler` guards.",
  },
];

const sources: SourceRef[] = [
  { title: "The page's onRequest + onBeforeHandler handler (+ harness stubs)", file: "frontend/server/pages/auth/handler.ts" },
  { title: "Header-echo agent (harness)", file: "frontend/server/pages/auth/whoami-agent.ts" },
  { title: "Mount (harness)", file: "frontend/server/runtimes/auth.ts" },
  { title: "Demo — Vue headers prop (harness port of the React snippet)", file: "frontend/src/routes/auth/Demo.vue" },
];
</script>

<template>
  <RouteNotes
    path="/auth"
    :what="[
      'Getting the signed-in user from the frontend to the agent: the provider sends an `Authorization` header on every runtime request, the runtime authenticates it in `onRequest`, checks thread ownership in `onBeforeHandler`, and forwards the header to the agent.',
      'The demo switches between alice, bob and no token on one thread: no token is rejected, alice\'s run reaches the agent with her header, and bob is refused alice\'s thread.',
    ]"
    :try-it="{
      prompts: ['Who am I?'],
      expect: 'As alice: the agent quotes the forwarded `authorization: Bearer alice`. Switch to bob and send again on the same thread: 403 in the red strip. (no token): 401 on /info. The probe panel shows 401/200 on load; run the two manual probes after chatting to see 200 for alice and 403 for bob.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>

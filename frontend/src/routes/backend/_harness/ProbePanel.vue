<script setup lang="ts">
/**
 * harness: fires real HTTP requests at a runtime and prints status + body.
 * An SSE body is summarised as its AG-UI event types. Not doc code.
 */
import { onMounted, ref } from "vue";

export interface Probe {
  label: string;
  method: "GET" | "POST" | "PATCH" | "DELETE";
  /** Absolute path, or a function of the shared context (e.g. the threadId). */
  path: string | ((ctx: Record<string, string>) => string);
  body?: unknown | ((ctx: Record<string, string>) => unknown);
  headers?: Record<string, string>;
  /** What the doc page says should happen. */
  expect?: string;
  /** Called with the response text to stash values for later probes. */
  capture?: (text: string, ctx: Record<string, string>) => void;
  manual?: boolean;
}

const props = defineProps<{ probes: Probe[]; title?: string; autorun?: boolean; context?: Record<string, string> }>();
interface Result { status: string; body: string; ms: number; path: string }
const results = ref<Record<number, Result>>({});
const running = ref(false);
const ctx: Record<string, string> = { threadId: crypto.randomUUID(), ...(props.context ?? {}) };

function summarise(text: string, type: string | null): string {
  if (type?.includes("text/event-stream")) {
    const types = text
      .split("\n")
      .filter((l) => l.startsWith("data:"))
      .map((l) => {
        try {
          const e = JSON.parse(l.slice(5)) as { type: string; delta?: string; message?: string };
          return e.type === "RUN_ERROR" ? `RUN_ERROR(${e.message})` : e.type;
        } catch {
          return "?";
        }
      });
    const compact: string[] = [];
    for (const t of types) {
      const last = compact[compact.length - 1];
      const m = last?.match(/^(.*) ×(\d+)$/);
      if (last === t) compact[compact.length - 1] = `${t} ×2`;
      else if (m && m[1] === t) compact[compact.length - 1] = `${t} ×${Number(m[2]) + 1}`;
      else compact.push(t);
    }
    return `SSE: ${compact.join(" → ") || "(no events)"}`;
  }
  return text.length > 700 ? `${text.slice(0, 700)} …` : text || "(empty body)";
}

async function runOne(i: number) {
  const p = props.probes[i];
  const path = typeof p.path === "function" ? p.path(ctx) : p.path;
  const body = typeof p.body === "function" ? (p.body as (c: Record<string, string>) => unknown)(ctx) : p.body;
  const t0 = performance.now();
  try {
    const res = await fetch(path, {
      method: p.method,
      headers: { ...(body !== undefined ? { "content-type": "application/json" } : {}), ...(p.headers ?? {}) },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    p.capture?.(text, ctx);
    results.value[i] = { status: `${res.status}`, body: summarise(text, res.headers.get("content-type")), ms: Math.round(performance.now() - t0), path };
  } catch (e) {
    results.value[i] = { status: "ERR", body: String(e), ms: Math.round(performance.now() - t0), path };
  }
}

async function runAll() {
  running.value = true;
  for (let i = 0; i < props.probes.length; i++) if (!props.probes[i].manual) await runOne(i);
  running.value = false;
}
onMounted(() => {
  if (props.autorun) void runAll();
});
const tone = (s?: string) => (!s ? "text-slate-400" : s.startsWith("2") ? "text-emerald-600" : s.startsWith("4") || s.startsWith("5") || s === "ERR" ? "text-red-600" : "text-amber-600");
</script>

<template>
  <div class="flex h-full flex-col text-xs">
    <div class="flex items-center justify-between border-b border-slate-200 px-3 py-1.5 dark:border-slate-800">
      <span class="font-semibold text-slate-700 dark:text-slate-200">{{ title ?? "Live endpoint probes (harness)" }}</span>
      <button type="button" class="rounded border border-slate-300 px-2 py-0.5 dark:border-slate-700" :disabled="running" @click="runAll">
        {{ running ? "running…" : "Run all" }}
      </button>
    </div>
    <div class="min-h-0 flex-1 space-y-1.5 overflow-auto px-3 py-2">
      <div v-for="(p, i) in probes" :key="i" class="rounded border border-slate-200 p-1.5 dark:border-slate-800">
        <div class="flex items-center gap-2">
          <span class="w-9 font-mono font-semibold" :class="tone(results[i]?.status)">{{ results[i]?.status ?? "—" }}</span>
          <span class="font-mono text-slate-600 dark:text-slate-300">{{ p.method }}</span>
          <span class="min-w-0 flex-1 truncate font-mono text-slate-800 dark:text-slate-100" :title="results[i]?.path">{{ p.label }}</span>
          <button type="button" class="text-[var(--accent)] underline" @click="runOne(i)">{{ p.manual ? "run (manual)" : "re-run" }}</button>
        </div>
        <div v-if="p.expect" class="mt-0.5 text-slate-500">page: {{ p.expect }}</div>
        <pre v-if="results[i]" class="mt-0.5 whitespace-pre-wrap break-all font-mono text-[11px] text-slate-700 dark:text-slate-300">{{ results[i].body }}</pre>
      </div>
    </div>
  </div>
</template>

import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";

/**
 * File-based routes, so no page ever edits a shared router:
 *
 *   src/routes/<path>/Notes.vue  ->  /<path>            (notes + source, with app chrome)
 *   src/routes/<path>/Demo.vue   ->  /<path>/demo-chat  (chrome-free live demo, what gets recorded)
 *
 * Everything else inside a route folder (the doc's App.vue, components/, …) is
 * free-form and imported by that route's Demo.vue.
 */
const notes = import.meta.glob("./routes/**/Notes.vue");
const demos = import.meta.glob("./routes/**/Demo.vue");

function toPath(file: string, leaf: string): string {
  const p = file.replace(/^\.\/routes/, "").replace(new RegExp(`/${leaf}\\.vue$`), "");
  return p === "" ? "/" : p;
}

const routes: RouteRecordRaw[] = [
  { path: "/", component: () => import("./views/Home.vue") },
  { path: "/status", component: () => import("./views/Status.vue") },
];

for (const [file, load] of Object.entries(notes)) {
  routes.push({ path: toPath(file, "Notes"), component: load, meta: { chrome: true } });
}
for (const [file, load] of Object.entries(demos)) {
  const base = toPath(file, "Demo");
  routes.push({ path: base === "/" ? "/demo-chat" : `${base}/demo-chat`, component: load, meta: { demo: true } });
}

routes.push({ path: "/:pathMatch(.*)*", component: () => import("./views/NotFound.vue") });

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});

// Components and surfaces — Step 3, Vue tab, the second src/main.ts (with the
// chart and map plugins), verbatim. NOT executed: the harness has one shared
// entry (frontend/src/main.ts) that a route may not edit. Demo.vue installs the
// same two plugins on the running app instead (marked harness:).
//#region components-main
import { createApp } from "vue";
import { GenerativeUIChart } from "@copilotkit/vue/v2/generative-ui/chart";
import { GenerativeUIMap } from "@copilotkit/vue/v2/generative-ui/map";
import App from "./App.vue";
import "@copilotkit/vue/styles.css";

createApp(App).use(GenerativeUIChart).use(GenerativeUIMap).mount("#app");
//#endregion

import { createApp } from "vue";

import App from "./App.vue";
import { router } from "./router";

import "./styles.css";
// Straight from the Vue Quickstart's "Import the styles" step.
import "@copilotkit/vue/styles.css";

createApp(App).use(router).mount("#app");

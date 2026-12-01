// harness: checks of the page's claims, type-checked by vue-tsc.
// - "A name that the components do not read, such as "--a2ui-color-acent", is a type error."
// - "Colors for each mode" and "The map" (```tsx fragments shared by every tab):
//   `dark` and `mapStyle` keys.
import type { GenerativeUITheme } from "@copilotkit/vue/v2/generative-ui";

export const typo: GenerativeUITheme = {
  // @ts-expect-error — the page says a misspelt variable is a type error
  "--a2ui-color-acent": "#d97706",
};

export const perMode: GenerativeUITheme = {
  //#region dark
  "--a2ui-color-accent": "#d97706",
  dark: {
    "--a2ui-color-panel": "#1f2937",
    "--a2ui-color-surface": "#111827",
  },
  //#endregion
};

export const maps: GenerativeUITheme = {
  //#region map
  mapStyle: "https://tiles.example.com/light.json",
  dark: { mapStyle: "https://tiles.example.com/dark.json" },
  //#endregion
};

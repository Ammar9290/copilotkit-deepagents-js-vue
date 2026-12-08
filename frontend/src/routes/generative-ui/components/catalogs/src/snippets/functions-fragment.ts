// Catalogs — the `functions:` fragment (outside the framework tabs; no file name on the page), verbatim inside an
// ADDED object literal so it type-checks. Compile only.
import { z } from "zod"; // ADDED: the fragment uses `z`

export const catalogOptions = { // ADDED
//#region functions
functions: {
  addToCart: { parameters: z.object({ productId: z.string() }), allowedCallers: "rendererOrAgent", returnType: "object" },
  track: { parameters: z.object({ event: z.string() }), returnType: "void" },
  reload: { parameters: z.object({}), allowedCallers: "agentOnly" },
},
//#endregion
}; // ADDED

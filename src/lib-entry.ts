// Build entry for the npm package (vite.lib.config.ts).
// Pulls in the theme CSS so Tailwind compiles it into dist-lib/styles.css,
// then re-exports everything from index.ts (which is also the source of the types).
import "./index.css";

export * from "./index";

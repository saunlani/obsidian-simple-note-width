import { build } from "esbuild";

await build({
  entryPoints: ["src/main.js"],
  bundle: true,
  external: ["obsidian", "electron"],
  platform: "node",
  format: "cjs",
  target: "es2018",
  outfile: "main.js",
  minify: false,
  sourcemap: false,
  logLevel: "info"
});

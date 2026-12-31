import { copyFileSync } from "node:fs";

copyFileSync(
  new URL("../src/main.js", import.meta.url),
  new URL("../main.js", import.meta.url)
);

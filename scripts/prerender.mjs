// Writes the rendered page into dist/index.html, so text and pictures show
// (and can be indexed) before any script has run.
import { readFile, rm, writeFile } from "node:fs/promises";

const { render } = await import("../dist-ssr/entry-server.js");
const page = new URL("../dist/index.html", import.meta.url);
const html = await readFile(page, "utf8");
const empty = '<div id="root"></div>';
if (!html.includes(empty)) throw new Error("No empty #root to fill in dist/index.html");
await writeFile(page, html.replace(empty, () => `<div id="root">${render()}</div>`));
await rm(new URL("../dist-ssr", import.meta.url), { recursive: true, force: true });

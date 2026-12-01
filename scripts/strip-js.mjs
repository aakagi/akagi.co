// Removes every script from pages that have nothing interactive, so they ship as plain HTML + CSS.
// Run after `next build`. A page listed here is never hydrated: no React state, effects or handlers.
import { readFile, writeFile } from "node:fs/promises";

const STATIC_PAGES = ["out/index.html"];

const SCRIPT = /<script\b[^>]*>[\s\S]*?<\/script>/g;
const SCRIPT_PRELOAD = /<link\b(?=[^>]*\bas="script")[^>]*>/g;

for (const page of STATIC_PAGES) {
  const html = await readFile(page, "utf8");
  const stripped = html.replace(SCRIPT, "").replace(SCRIPT_PRELOAD, "");
  await writeFile(page, stripped);
  console.log(`${page}: ${html.length} -> ${stripped.length} bytes, scripts removed`);
}

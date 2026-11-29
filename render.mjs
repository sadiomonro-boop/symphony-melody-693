// render.mjs — renders render.html to entry.png at 1024x1024.
// Uses the Playwright-bundled chrome-headless-shell binary (no
// network, no install). Deterministic: the same HTML produces the
// same PNG bytes on every run (verified: re-rendering the v1 HTML
// reproduced its shipped entry.png byte for byte).
//
// Usage: node render.mjs [output-path]
//   default output: entry.png next to this script.

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { homedir } from "node:os";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const htmlPath = join(repoRoot, "render.html");
const outPath = resolve(process.argv[2] ?? join(repoRoot, "entry.png"));

const candidates = [
  process.env.CHROME_HEADLESS_SHELL,
  join(homedir(), ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell"),
  join(homedir(), ".cache/ms-playwright/chromium-1255/chrome-linux/chrome"),
].filter(Boolean);

const chrome = candidates.find((p) => existsSync(p));
if (!chrome) {
  console.error("render failed: no headless chromium found");
  process.exit(1);
}

execFileSync(
  chrome,
  [
    "--no-sandbox",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1024,1024",
    `--screenshot=${outPath}`,
    `file://${htmlPath}`,
  ],
  { stdio: "ignore" },
);

const png = readFileSync(outPath);
if (png.length < 24 || png.toString("ascii", 12, 16) !== "IHDR") {
  console.error("render failed: output is not a PNG");
  process.exit(1);
}
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  console.error(`render failed: output is ${width}x${height}, expected 1024x1024`);
  process.exit(1);
}
if (png.length > 1_048_576) {
  console.error(`render failed: output is ${png.length} bytes, over the 1 MiB limit`);
  process.exit(1);
}

console.log("render ok");
console.log(`bytes: ${statSync(outPath).size}`);
console.log(`dimensions: ${width}x${height}`);
console.log(`sha256: ${createHash("sha256").update(png).digest("hex")}`);
console.log(`output: ${outPath}`);

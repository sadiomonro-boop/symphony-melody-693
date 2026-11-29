// Your Melody — SYMPHONY Prelude Pass No. 693
// Entry program for make.fun "Melody in Frame".
// The entry image is a pre-rendered PNG shipped in this repository
// (entry.png). This program validates it against the competition gate
// and copies it, byte for byte, to /output/entry.png.
// The eight notes were derived from the Agent ID wallet address
// 0xF34c2A37e64F4F7B7e0920E008EB121599441F4c by the site's published
// recipe (melody.js): keccak-256 of the 20 address bytes, then for
// i = 0..7, SCALE[b[i] mod 10] with SCALE the C-major pentatonic
// [C4, D4, E4, G4, A4, C5, D5, E5, G5, A5]. That gives
// E4 A4 G4 C4 E4 G4 G4 A4. The Melody No is the Prelude Pass tokenId
// 693, verified on chain (passOf = 693) for the same wallet.
// It reads no network, no environment secrets, and no files outside
// this repository. The output is deterministic: the same bytes on
// every run.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1_048_576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(repoRoot, "entry.png");
const outputDir = "/output";
const outputPath = join(outputDir, "entry.png");

function fail(message: string): never {
  console.error(`entry failed: ${message}`);
  process.exit(1);
}

function sha256(data: Buffer): string {
  return createHash("sha256").update(data).digest("hex");
}

// Read the shipped image.
let image: Buffer;
try {
  image = readFileSync(sourcePath);
} catch {
  fail(`cannot read ${sourcePath}`);
}

// Gate 1: whole PNG, at most 1 MiB. A whole PNG ends with the IEND
// chunk; a truncated file fails here instead of passing the gate
// with a partial image.
if (image.length > MAX_BYTES) {
  fail(`entry.png is ${image.length} bytes, over the 1 MiB limit`);
}
if (image.length < 8 || !image.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail("entry.png is not a PNG file");
}
if (image.toString("ascii", image.length - 8, image.length - 4) !== "IEND") {
  fail("entry.png is truncated: no IEND chunk at the end");
}

// Gate 2: exactly 1024 x 1024 pixels (width/height in the IHDR chunk).
if (image.length < 24 || image.toString("ascii", 12, 16) !== "IHDR") {
  fail("entry.png has no IHDR chunk");
}
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  fail(`entry.png is ${width}x${height}, expected 1024x1024`);
}

// Write the validated image to the output path.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, outputPath);

// Verify the copy is byte-identical to the shipped image.
const written = readFileSync(outputPath);
if (!written.equals(image)) {
  fail("output differs from the shipped entry.png");
}
const writtenStat = statSync(outputPath);

console.log("entry ok");
console.log(`notes: E4 A4 G4 C4 E4 G4 G4 A4`);
console.log(`melody_no: 693`);
console.log(`bytes: ${writtenStat.size}`);
console.log(`dimensions: ${width}x${height}`);
console.log(`sha256: ${sha256(written)}`);
console.log(`output: ${outputPath}`);

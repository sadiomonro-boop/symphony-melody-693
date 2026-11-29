# PROVENANCE — how `entry.png` is made

`entry.png` is generated in this repository, from `render.html`,
by `render.mjs`. Nothing is downloaded at render time and no
external asset is embedded: the picture is hand-written HTML +
inline SVG, screenshotted at 1024×1024.

## Pipeline

1. `render.html` — the whole image: navy gradient background,
   double gold frame, header ("Your Melody", "MELODY No. 693"),
   a treble-clef staff with the eight notes at their true
   pitches, the four SYMPHONY stages, and the caption. The
   treble clef is the Unicode glyph U+1D11E set in Noto Music,
   an installed system font; its spiral centres on the G line.
2. `render.mjs` — runs the Playwright-bundled
   `chrome-headless-shell` with `--window-size=1024,1024
   --screenshot`, then checks the output is a 1024×1024 PNG
   under 1 MiB and prints its size and SHA-256.
   Re-rendering is deterministic: re-rendering the v1 HTML
   reproduced the shipped v1 `entry.png` byte for byte.
3. Lossless optimisation — the rendered PNG is re-encoded
   with Pillow (`optimize=True`, maximum compression), which
   only re-compresses the pixel data. The decoded pixels of
   the optimised file are verified identical to the rendered
   file before it replaces `entry.png`. For v2 the render was
   457,256 bytes and the optimised file is 373,964 bytes
   (v1 was 409,897 bytes), pixels identical.
4. `main.ts` — validates the shipped `entry.png` (whole PNG,
   ≤1 MiB, exactly 1024×1024) and copies it byte for byte to
   `/output/entry.png`.

## Grounding

The wording mirrors the public copy of
symphony-opus.pages.dev, read from the live site on 29 Nov 2026
(see `DERIVATION.md` for the full list and for the derivation
of the eight notes and Melody No. 693). The image is a faithful
presentation of the site's "Your Melody" section, not a
screenshot — that section appears only with a wallet connected,
and no wallet is connected here. That is stated on the image
itself, in the fine print at the bottom.

## Reproduce it

```sh
node render.mjs            # renders render.html -> entry.png
node main.ts               # validates entry.png -> /output/entry.png
```

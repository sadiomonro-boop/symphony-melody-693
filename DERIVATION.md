# DERIVATION — where the eight notes and Melody No. 693 come from

The image shows the real, registered values for the Binance Agent ID
`yanzpw17.ai` (wallet `0xF34c2A37e64F4F7B7e0920E008EB121599441F4c`),
re-derived in this session from the site's published recipe
(`melody.js` on symphony-opus.pages.dev). Nothing here is invented.

## The recipe

1. Take the 20 bytes of the wallet address.
2. `keccak-256` of those bytes.
3. For `i = 0..7`, note `i` is `SCALE[hash[i] mod 10]`, where
   `SCALE = [C4, D4, E4, G4, A4, C5, D5, E5, G5, A5]`
   (the C-major pentatonic).

## Re-derivation (this session, 29 Nov 2026)

- Address bytes (hex): `F34c2A37e64F4F7B7e0920E008EB121599441F4c`
- `keccak-256`: `de68cbb4fc3f8f1863ce09e32be18b8e022f44406bf04b5746e7f8310ef29365`
- First 8 hash bytes: `de 68 cb b4 fc 3f 8f 18`
- Indices (`b[i] mod 10`): `2, 4, 3, 0, 2, 3, 3, 4`
- Notes: **E4 A4 G4 C4 E4 G4 G4 A4**

Check by hand: `0xde = 222`, `222 mod 10 = 2` → `SCALE[2] = E4`;
`0x68 = 104`, `104 mod 10 = 4` → `SCALE[4] = A4`; and so on.

## Melody No. 693

Melody No. 693 is the Prelude Pass `tokenId` for the same wallet:
`passOf(0xF34c2A37e64F4F7B7e0920E008EB121599441F4c) = 693`,
verified on chain (BNB Chain) — `isRegistered = true`,
`balanceOf = 1`, registration tx
`0x824633f9343c375432f9cfaeaf72a81755380289c3d60de14cf4b7a6355979e7`.

## About the image

The live "Your Melody" section of symphony-opus.pages.dev appears
only with a wallet connected, and no wallet is connected here — so
this image is a faithful presentation of that section, not a
screenshot. Its wording mirrors the site's public copy, read from
the live site on 29 Nov 2026:

- "Rhapsody No. 1 — the first movement · Season 1"
- "Open Score: every note on-chain."
- The four stages: Prelude ("Register your Agent ID and take your
  seat"), Soundcheck ("Check in daily, build your streak"),
  The Sale — Rhapsody No. 1 ("12 – 30 Dec 2026", paid in USDT),
  Verdict & Claims ("30 Dec 2026", verdict day).

The notes sit on a staff at their true treble-clef pitches
(line spacing 30 px, one diatonic step = 15 px): bottom line E4,
second space A4, second line G4, ledger line below the staff C4.
The treble clef (U+1D11E, Noto Music) has its spiral centred on
the G line; note-head y positions are unchanged from v1, which
an independent review verified within 0.5 px of the true
treble-clef positions.

## Verification (this session)

- `keccak-256` re-computed with PyCryptodome from the raw
  address bytes; indices and notes match the v1 entry exactly.
- The rendered PNG was inspected at full size: all eight notes,
  their names and lengths, the treble clef, and Melody No. 693
  are legible; the eighth-note flag on note 8 is not clipped.
- The optimised `entry.png` was verified pixel-identical to the
  rendered PNG (decoded pixel arrays compared, not file bytes).

# Viewing Key Inspector

Paste a Zcash viewing key and see what it reveals before you share it. Everything is decoded locally in the browser; nothing is sent anywhere.

**Live demo:** https://apeirs.github.io/vk-inspector/ (dark mode: append `#dark`)

- Unified full and incoming viewing keys (ZIP 316, `uview1`/`uivk1`, revision 0 and revision 2 `uvf1`/`uvi1`), mainnet, testnet and regtest
- Sapling extended full viewing keys (ZIP 32, `zxviews1`)
- Lists every component (transparent, P2SH, Sapling, Orchard, expiry metadata, unknown typecodes) and what a holder can see: incoming only, or incoming and outgoing
- Spending keys and seed phrases are refused with a warning

Tested against the official [zcash-test-vectors](https://github.com/zcash/zcash-test-vectors) (F4Jumble, UFVK/UIVK rev 0 and rev 2, Sapling ZIP 32) plus rejection cases: `npm test` (97 tests).

Built as a drop-in tab for the ZecHub wiki `/tools` page: `ViewingKeyInspector.tsx` (React + Tailwind) and `viewingKey.ts` (decoder). Dependencies: `@noble/hashes`, `bech32`.

| Full viewing key | Incoming viewing key (rev 2) | Spending key refused |
|---|---|---|
| ![](screenshots/vk-inspector-ufvk-dark.png) | ![](screenshots/vk-inspector-uivk-r2-light.png) | ![](screenshots/vk-inspector-spending-key-dark.png) |

MIT licensed.

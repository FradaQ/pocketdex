# PocketDex · 口袋图鉴 Repository Guidelines

[简体中文](../../AGENTS.md)

PocketDex is a public Web project for identifying Pokémon with a camera. Read the [product specification](product-spec.md), [architecture](architecture.md), and [engineering plan](engineering-plan.md) before changing behavior. The current stage covers planning, design, and demos. Review implementation scope with the project owner.

## Communication and Documentation

- Use Simplified Chinese by default when communicating with the owner.
- Maintain complete Chinese and English documentation with links between the two editions. Preserve original API names, code identifiers, and file paths.
- Include both Chinese and English species names. The default app UI language is Simplified Chinese.

## Engineering Conventions

- Use Taro, React, and TypeScript for the Web client and Node.js with TypeScript for the API. Wrap platform APIs in adapters. Share TypeScript types and runtime validation.
- Keep camera capture, scan control, recognition, catalog, audio, and storage modules separate. Isolate provider SDKs on the server and provide a deterministic fake for local testing.
- Validate recognition results and species IDs. Support unknown and uncertain outcomes. Source every displayed or narrated fact from a validated, cached PokéAPI snapshot.
- Use reviewed Mandarin narration templates and verify each MP3 against its species ID.
- Limit the MVP to the ten specified species. Expand to Kanto after the corresponding review.

## Privacy and Lifecycle

- Keep provider credentials and AppSecret server-side. Keep tokens, private test images, and camera frames out of Git. Publish only distributable Web, demo, and design assets. The WeChat Mini Program uses a separate private codebase.
- Treat images as ephemeral from capture through upload and processing. Keep images and raw model output out of logs and persistent storage. Store only species ID and discovery time in the collection.
- Limit scans to one in-flight request with size bounds, deduplication, and timeouts. Stop frame listeners and narration when hidden or unmounted. Invalidate stale callbacks and clean up temporary files on success, failure, or cancellation.
- Use original UI graphics and sounds and a generic Mandarin synthesis voice.

## Verification

- Once scaffolding exists, run the applicable build, type checks, and tests. Fixture tests should work without provider credentials.
- Verify camera lifecycle, upload domains, scan overlays, and audio on real iOS and Android devices. Record device and software versions, and label mock and real-device results.
- Report milestone acceptance checks and unresolved issues. Keep changes within the approved milestone scope.

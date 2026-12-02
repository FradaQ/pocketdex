# PocketDex · 口袋图鉴 Repository Guidelines

[简体中文](../../AGENTS.md)

PocketDex is a public Web project for identifying Pokémon with a camera. Read the [product specification](product-spec.md), [architecture](architecture.md), and [engineering plan](engineering-plan.md) before changing behavior. The current stage covers planning, design, and demos. Review implementation scope with the project owner.

## Communication and Documentation

- Use Simplified Chinese by default when communicating with the owner.
- Maintain complete Chinese and English documentation with links between the two editions. Preserve original API names, code identifiers, and file paths.
- Include both Chinese and English species names. The default app UI language is Simplified Chinese.

## Tracking Requirements and Decisions

- When a discussion adds a feature, changes design, scope, or priority, update the [requirements and decision log](decision-log.md) in the same work session. Record whether it is proposed, decided, or open, and link the relevant documents and feature IDs.
- Use the [roadmap](roadmap.md) for the feature list, priorities, and status. Update the [feature specification](../FEATURE_SPEC.md) or the relevant product and design documents when behavior or acceptance criteria change.
- Keep both language versions of the roadmap and log in sync. Record verification and existing commit or pull request links after acceptance. Keep public notes focused on project decisions.

- Documentation-only updates, including their illustrative images, examples, and previews, can be committed and pushed to GitHub after verification without asking the owner each time.

## Engineering Conventions

- Use Taro, React, and TypeScript for the Web client and Node.js with TypeScript for the API. Wrap platform APIs in adapters. Share TypeScript types and runtime validation.
- Keep camera capture, scan control, recognition, catalog, audio, and storage modules separate. Isolate provider SDKs on the server and provide a deterministic fake for local testing.
- Validate recognition results and species IDs. Support unknown and uncertain outcomes. Source every displayed or narrated fact from a validated, cached PokéAPI snapshot.
- Use reviewed Mandarin narration templates and verify each MP3 against its species ID.
- Limit the MVP to the ten specified species. Expand to Kanto after the corresponding review.

## Commits and Pull Requests

- During solo development, the owner can push verified changes directly to the default branch, `main`, without opening a PR. Use the PR format below for outside contributions or when requesting review.

- Write each commit subject in concise English using `type(scope): short summary`. Choose `docs` for documentation, `fix` for fixes including small patches, `feat` for new functionality, `test` for tests, or `chore` for build, dependency, and repository maintenance. Example: `fix(camera): prevent duplicate scans`.
- Give each commit a clear purpose. Split independent documentation and feature fixes. Keep documentation that directly supports a feature or fix with that change.
- Use the same format for PR titles. Follow the [PR template](../../.github/pull_request_template.md) to describe what changed, why, related work, verification, and open items. Include a screenshot or preview for UI changes and a roadmap ID where relevant.
- Keep code changes focused and follow established naming, formatting, and module boundaries. Run applicable checks before committing and state what passed or remains unverified.

## Privacy and Lifecycle

- Keep provider credentials and AppSecret server-side. Keep tokens, private test images, and camera frames out of Git. Publish only distributable Web, demo, and design assets. The WeChat Mini Program uses a separate private codebase.
- Treat images as ephemeral from capture through upload and processing. Keep images and raw model output out of logs and persistent storage. Store only species ID and discovery time in the collection.
- Limit scans to one in-flight request with size bounds, deduplication, and timeouts. Stop frame listeners and narration when hidden or unmounted. Invalidate stale callbacks and clean up temporary files on success, failure, or cancellation.
- Use original UI graphics and sounds and a generic Mandarin synthesis voice.

## Verification

- Once scaffolding exists, run the applicable build, type checks, and tests. Fixture tests should work without provider credentials.
- Verify camera lifecycle, upload domains, scan overlays, and audio on real iOS and Android devices. Record device and software versions, and label mock and real-device results.
- Report milestone acceptance checks and unresolved issues. Keep changes within the approved milestone scope.

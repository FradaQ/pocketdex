# PocketDex Requirements and Decision Log

[简体中文](../zh-CN/decision-log.md) · [Feature roadmap](roadmap.md)

For each product discussion with a material outcome, record the date, request or feedback, decision or open point, and affected documents or feature IDs. Summarize relevant discussion and outcomes. Keep personal details, private configuration, and raw camera media in their private environments.

## 2026-12-08

### Public Design System Showcase

- **Decision.** Publish the palette, typography, interactive components, and icon libraries as a standalone GitHub Pages showcase from `main` and `docs/`. The public showcase includes the 50 prepared SVGs.
- **Related.** [Design guidelines](design-system.md) · [Showcase](../design/components-preview.html).

## 2026-12-04

### National Pokédex 001–050 Trial

- **Proposal.** The project owner has artwork for 001–050 and proposed a trial with these 50 species. First verify entries, artwork mapping, and discovery progress in simulated scans. Then use independent photos to assess live recognition and compare errors and latency with the expanded candidate set.
- **Open.** Review trial results before deciding whether to expand the official first release.
- **Related.** [PD-01, PD-02, PD-03, PD-08](roadmap.md).
- **Decision.** The project owner approved the trial. Simulated targets, result artwork, and discovery entries cover 001–050. Existing discoveries outside the trial range remain in local storage, and trial progress counts only the 50 trial species.
- **Verification.** Type checking and the production build passed. The compiled demo was checked for all 50 simulated result numbers, names, and artwork paths, repeat discovery, legacy-record preservation, and navigation across 13 pages. Physical phones and live recognition are pending.
- **Release.** The 001–050 simulated trial was deployed to the public [Web demo](https://pocketdex-scan-demo.frada-qin.chatgpt.site).

### Features After the Demo

- **Feedback.** The project owner considers the current demo mature.
- **Proposal.** Finish PD-01 checks on real iOS Safari and Android Chrome devices. For PD-02, use manual scans to verify live recognition for the initial ten species, unknown and uncertain results, and retry behavior before adding automatic scans for stable frames. Verify first discoveries, local favorites, and Mandarin narration through PD-03. Follow with PD-04 lookup and collection. Kanto expansion remains contingent on meeting MVP recognition quality and latency targets.
- **Related.** [PD-01 through PD-04 and PD-08](roadmap.md) · [Engineering plan](engineering-plan.md).

### Preserve Detailed Icons and Refine Coarse Icons

- **Decision.** Display detailed SVGs directly and use 2× pixel refinement for icons whose source grids are 23 pixels or smaller along the longest edge. Retain the source artwork.
- [Pokémon icon showcase](../design/components-preview.html#pokemon-icons)

### Pokémon Icon Pixel Grid

- **Decision.** Render the National Pokédex 001–050 previews on a 24 × 24 pixel grid and display them at 3× integer scale. Retain the source SVGs.
- [Pokémon icon showcase](../design/components-preview.html#pokemon-icons)

### Pokémon SVG Display Size

- **Decision.** Center each SVG by its artwork bounds and give narrower artwork a modest size increase while preserving aspect ratios.
- [Pokémon icon showcase](../design/components-preview.html#pokemon-icons)

### Design Showcase Typography

- **Decision.** Use Fusion Pixel across showcase headings, body text, controls, and icon cards. Keep Silkscreen in the English type specimen.
- [Type specimen](../design/components-preview.html#typography)

### National Pokédex Nos. 001–050 in the Design Showcase

- **Decision.** Display 50 SVGs by number with Chinese and English species names, and retain earlier candidates and references.
- **Related.** [Pokémon icon showcase](../design/components-preview.html#pokemon-icons).

### PD-01 Scan Result Artwork

- **Decision.** The project owner supplied SVG artwork for National Pokédex Nos. 001–050. The simulated scan result displays the six drawings that match the ten demo targets, with a Poké Ball for the other four.
- **Related.** [PD-01](roadmap.md).

## 2026-12-02

### PD-01 Demo Type and Discovery Icons

- **Feedback.** Add pixel icons to types and discovery states and reuse the library where an icon conveys meaning.
- **Decision.** Add icons for the nine types represented by the ten demo species. Use a badge for first discoveries, a check for known entries, and a lock for undiscovered entries. Draw icons for Poison, Normal, Fairy, and Psychic.
- **Related.** [PD-01](roadmap.md) · [Design guidelines](design-system.md).

### Local Preview of Submitted Artwork

- Ten submitted pixel images are shown in the local Pokémon icon showcase. The project owner identified the red character with the serrated silhouette as Charizard (No. 006).

### PD-01 Demo Pixel Graphics

- **Decision.** Use pixel-style SVG across the demo’s button icons, select indicator, result symbols, device lights, and scanning overlay. Keep the native select interaction and live camera video.
- **Related.** [PD-01](roadmap.md) · [Pixel icons and motifs](design-system.md#pixel-icons--motifs).

### First Pokémon Icon Set

- **Decision.** Add a bilingual shortlist to the design showcase covering the 10 MVP species and 10 additional candidates.
- **Pending.** Artwork for all 20 entries.
- **Updated.** [Design guidelines](design-system.md) · [Pokémon icon shortlist](../design/components-preview.html#pokemon-icons).

### PD-01 Demo Icons and Bottom Controls

- **Feedback.** The demo omitted original PocketDex icons and the left-hand up and down keys. The scan and secondary buttons also differed from the design.
- **Decision.** Reuse the original pixel icons. Place the stepped arrows on the left, the scan key in the center, and the camera and discovery buttons in a stack on the right. Show four discovery entries per page and disable each paging key when the collection is closed or its page boundary is reached.
- **Related.** [PD-01](roadmap.md) · [Design guidelines](design-system.md).

## 2026-12-01

### PD-01 Implementation and Stack

- **Decision.** Use Taro H5, React, TypeScript, and Webpack 5 for the mobile Web demo. Use a Node.js health check, browser camera preview, and local discovery storage. Simulated scans use ten sample targets without a recognition service or API key.
- **Verification.** Type checking, production build, local preview, font delivery, health endpoint, and compiled scan, first discovery, repeat scan, and collection flows passed. Real iOS Safari and Android Chrome checks are pending.
- **Related.** [PD-01](roadmap.md) · [Run instructions](README.md#run-the-scan-demo).

### Design System and Icon Showcase

- **Feedback.** Use a consistent icon color and bring the competition design system and icon library together.
- **Decision.** Combine the palette, interactive components, and 100 searchable pixel icons in one showcase. Use `ink.primary` across the icon library and credit each icon in text.
- **Updated.** [Design guidelines](design-system.md) · [Design showcase](../design/components-preview.html) · [Icon library](../design/components-preview.html#icon-library).

### Direct Push During Solo Development

- **Decision.** During solo development, push verified changes directly to the existing default branch, `main`. Keep typed commit subjects and use the PR template for outside contributions and requested reviews.

### Commit and PR Format

- **Decision.** Use `type(scope): short summary` for commit and PR titles, with `docs`, `fix`, `feat`, `test`, or `chore` as the primary type. Include small patches under `fix`.
- **Updated.** Both repository guidelines and the [GitHub PR template](../../.github/pull_request_template.md).

### Direct Push for Documentation

- **Decision.** The owner authorized committing and pushing verified documentation changes directly to GitHub, including accompanying illustrative assets and previews.
- **Updated.** [Repository guidelines](repository-guidelines.md).

### Requirement and Change Tracking

- **Request.** Maintain written records for feature additions, design changes, and decisions made in discussion.
- **Decision.** Use the roadmap for current priorities and status and this log for discussion and change history. Update detailed product or design specifications when behavior changes. Record verification and related commits after implementation.
- **Updated.** [Roadmap](roadmap.md) · [Repository guidelines](repository-guidelines.md).

### Scan MVP and Follow-Up Priorities

- **Discussion.** Deliver a phone demo of the ten-species scan flow before adding deeper search, collection, and reference data. Treat dual screens, A/B buttons, and opening animation as follow-up design work.
- **Current order.** P0 covers the Web demo, camera recognition, discovery, and narration. P1 covers search, collection, and detailed entries. P2 covers device interaction and forms. P3 covers species and platform expansion. PD-01 is the recommended start, with the first implementation module still open.
- **References.** [Product specification](product-spec.md) · [Feature specification (Traditional Chinese)](../FEATURE_SPEC.md) · [Engineering plan](engineering-plan.md).

### Earlier Decisions Captured Here

| Topic | Latest baseline |
| --- | --- |
| Platforms and repositories | Mobile Web first. The Web project and demo can be public. The WeChat Mini Program uses a separate private codebase. |
| Brand and UI | Use 口袋图鉴 in Chinese and PocketDex in English. Use the full-screen red shell, inset display, retro pixel style, and Chinese and English pixel fonts. Dual-screen and expanded hardware controls still need design verification. See the [design system](design-system.md). |
| Discovery and collection | Unlock on the first confident scan. A favorite marks preference. Living Dex caught status is a manual mark. See PD-03 and PD-04. |
| Icons and preview | The current component preview and 100-icon candidate library include stepped up/down arrows, original icons, and attributed open-source icons. See the [icon preview](../design/components-preview.html#icon-library). |

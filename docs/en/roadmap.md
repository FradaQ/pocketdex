# PocketDex Feature Roadmap

[简体中文](../zh-CN/roadmap.md) · [Requirements and decision log](decision-log.md) · [Detailed feature specification (Traditional Chinese)](../FEATURE_SPEC.md)

The recommended order is **P0 → P1 → P2 → P3**. Design samples and a component preview already exist. Status below refers to delivery in the Web app. The first development module is still to be selected.

**Trial in progress.** Use National Pokédex 001–050 to verify simulated scanning and discovery, then measure the effect of the larger candidate set on live recognition errors and latency. The official first-release scope is pending review. See the [requirements and decision log](decision-log.md).

| ID | Priority | Feature | Status |
| --- | --- | --- | --- |
| PD-01 | P0 | Mobile Web foundation and public demo. Use the red shell, original pixel icons, and three-column controls, and mock the idle, scan, result, and rescan flow. Verify iOS Safari, Android Chrome, and HTTPS. | In progress. Compiled mock flow verified. Physical-device checks pending. |
| PD-02 | P0 | Camera and live recognition. Cover permission, live preview, automatic and manual scans, scan line, frame screening, deduplication, timeouts, retries, and unknown or uncertain results. Camera frames are ephemeral by default. | Unscheduled |
| PD-03 | P0 | Initial ten species with color art, bilingual names, number, types, height, weight, and description. Unlock first discoveries and show progress. Keep favorites independent and persist locally. Attempt Mandarin narration, with replay and mute. | Unscheduled |
| PD-04 | P1 | Pokédex list, name and number search, generation and region filters, dual-type intersection, and collection filters. A sphere button toggles caught status and persists it across cards and details. | Unscheduled |
| PD-05 | P1 | Weakness, resistance, and immunity multipliers, abilities and hidden abilities, version-specific moves, branched and conditional evolutions, six base stats, and BST. Verify LCD contrast and readability on phones. | Unscheduled |
| PD-06 | P2 | Separate game cry and narration controls, with a breathing blue light during playback. Design and test the dual screens, D-pad, A/B buttons, initial mobile opening animation, and manual close interaction. | Unscheduled |
| PD-07 | P2 | Normal and shiny appearances, regional forms, Mega and Gigantamax. Update artwork, types, stats, and type matchups with the selected form. | Unscheduled |
| PD-08 | P3 | Expand to the original 151 Kanto species after meeting the MVP recognition and latency targets, then expand the National Dex in batches. | Unscheduled |
| PD-09 | P3 | Implement the WeChat Mini Program in a separate private codebase using the Web design and catalog definitions. | Unscheduled |

## Status and Maintenance

- Use **Proposed, Unscheduled, In progress, Verified, or Deferred**. Move proposed features to Unscheduled after agreement to proceed. Keep the priority ranking until it changes, and mark implementation as In progress when work starts.
- Update a row when a feature, scope, or priority changes. Use stable IDs to connect specifications, decisions, and later commits. Record evidence when acceptance checks pass.
- PD-01 simulated scanning covers National Pokédex 001–050. Checks on physical phones are pending.

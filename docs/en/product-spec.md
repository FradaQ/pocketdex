# PocketDex · 口袋图鉴 Product Specification

[简体中文](../zh-CN/product-spec.md)

**Status**　Draft for review.

PocketDex is a Chinese-first camera Pokédex. This repository covers the public mobile Web app and demos. The WeChat Mini Program will use a separate private codebase. Both are intended to share the handheld UI design and interaction flow.

## MVP Scope

| National Dex | Chinese | English |
| --- | --- | --- |
| 001 | 妙蛙种子 | Bulbasaur |
| 004 | 小火龙 | Charmander |
| 006 | 喷火龙 | Charizard |
| 007 | 杰尼龟 | Squirtle |
| 025 | 皮卡丘 | Pikachu |
| 039 | 胖丁 | Jigglypuff |
| 054 | 可达鸭 | Psyduck |
| 133 | 伊布 | Eevee |
| 143 | 卡比兽 | Snorlax |
| 150 | 超梦 | Mewtwo |

Identify a single supported species from visual appearance. Supported media include plush toys, figures, trading cards, books and illustrations, enamel pins and badges, drawings, animation screenshots, and prints. When multiple subjects are present, guide the user to center one in the reticle. Barcodes and QR codes play no role. Expand to the original 151 Kanto species after validating the MVP.

## Core Experience

1. Launch to a red device with a green display and a scan button. Before automatically selecting a frame, explain that the selected image may be sent to a recognition service. Handle permissions and privacy disclosures for each platform.
2. Show the live camera and reticle in the inset display. Submit when the scene is stable and usable, and show a scan line and “Scanning…” while waiting. A short electronic cue is optional.
3. On a confident match, show the Chinese name, Dex number, types, height, weight, and a brief verified introduction in the same display. Attempt Mandarin playback once. Offer replay and mute controls, with the full text always readable.
4. For an uncertain result, ask the user to center one target or move closer. Offer another scan after an unknown result and a retry after a network error. If permission is denied, guide the user to settings and keep the collection accessible.
5. Keep the result until the user starts another scan. Save a species locally once, support offline collection viewing, and allow removal.

Use original device graphics, original electronic sounds, legible text and touch targets, and a generic Mandarin voice. Offer manual capture when automatic frame capture is unavailable.

## Device UI

The vertical layout is a full-screen red handheld shell, with a recessed display, a status light, and mechanical controls. The inset display handles idle, aiming, scanning, results, and error states in place. Results show the species name, number and type first, then stats and a brief description. The center scan key starts or resumes scanning. Replay and favorite are secondary actions. Scan animation tracks the request lifecycle.

See the [brand and design system](design-system.md) for colors, typography, motifs, and component rules.

## Acceptance Criteria

- Once enabled, the camera can trigger a scan automatically on supported iOS and Android devices.
- Unknown, ambiguous, and unsupported subjects yield no definitive entry, narration, or collection record.
- Confident results use validated catalog data. Audio corresponds to the displayed species and stops when leaving the result or backgrounding the app.
- Selected frames are ephemeral by default. The collection stores species IDs and discovery times, with no photo gallery or upload history.
- See the [engineering acceptance targets](engineering-plan.md#evaluation-and-mvp-acceptance) for accuracy, latency, and audio.

The MVP excludes public release of the WeChat Mini Program, monetization, ads, social features, multiplayer battles, account registration, open-ended AI chat, and AI-generated Pokémon characters. The Web repository and demos may be public. Publish only assets that are cleared for distribution.

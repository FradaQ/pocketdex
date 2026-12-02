# PocketDex · 口袋图鉴 Architecture

[简体中文](../zh-CN/architecture.md)

**Status**　Proposed. See the [product specification](product-spec.md) and [engineering plan](engineering-plan.md).

## Repository Layout

```text
apps/
  web/
    config/                 Taro H5 build configuration
    src/pages/              Scan, Pokédex entry, and collection
    src/features/           Camera, scan control, audio, and collection
    src/assets/             Original visuals and approved audio
  api/
    src/http/               Sessions, recognition routes, limits, and errors
    src/recognition/        Recognition policy and provider adapters
    src/catalog/            Server-side catalog lookup
packages/
  contracts/               Shared runtime schemas and TypeScript types
  catalog/                 Validated, versioned PokéAPI snapshot
scripts/                   Catalog import and narration generation
tests/                     Contract, controller, and integration fixtures
docs/                      Design assets, previews, and bilingual documentation
  design/
  zh-CN/
  en/
```

Use npm workspaces and one lockfile. The Web client uses Taro, React, and TypeScript. The HTTPS service uses Node.js and TypeScript. The WeChat Mini Program uses a separate private codebase. Keep private test media separate and ignore build output and local secret configuration.

## Scan Lifecycle

```mermaid
flowchart LR
    Camera --> Gate[Local frame screening]
    Gate --> Upload[Upload one JPEG]
    Upload --> API[Node.js recognition endpoint]
    API --> Vision[Multimodal adapter]
    Vision --> Policy[Validate and apply recognition policy]
    Policy --> Result[Status and optional species ID]
    Result --> Catalog[Local catalog lookup]
    Catalog --> Entry[Entry and Mandarin narration]
    Entry --> Collection[Optional local collection]
```

On the Web, use `getUserMedia` and Canvas sampling under HTTPS. A future WeChat adapter wraps Taro's camera and RGBA frame listener. Sample a low-resolution center region for brightness, sharpness, motion, and similarity. Start near two samples per second while aiming, require a short stable period, and use a three-second cooldown after an unsuccessful result. Measure crop accuracy and encode cost on devices, retaining context for cards and stylized art. Encode only the selected frame and upload a temporary JPEG as multipart. Offer manual capture when frame streaming or encoding fails. [Taro CameraContext](https://docs.taro.zone/docs/apis/media/camera/CameraContext)

The scan controller owns permission, aiming, scanning, and result states. Limit each session to one in-flight request and suppress near duplicates with an in-memory frame fingerprint. Rearm after a scene change or explicit retry. Reset when the user continues scanning. On hide or unmount, stop frame listeners and audio, abort uploads where supported, and invalidate late callbacks with a session generation. The server enforces its provider deadline even if a client abort does not propagate.

## API and Trust Boundaries

- **Sessions.** Public Web demos may use a mock recognizer. Real recognition uses separate API access controls, rate limits, and a global spend cap. A future private WeChat test build may exchange `wx.login` codes server-side for allowlisted OpenIDs and short-lived tokens. No registration screen or collection sync is required. AppSecret and provider credentials stay on the server.
- **Recognition endpoint.** `POST /v1/recognitions` accepts a bounded JPEG, client scan ID, and catalog version. Start at 512 KiB with a separate decoded-pixel limit. Verify the file signature, decode limits, and schema before calling a provider. Return `matched` with a species ID, `uncertain`, or `unknown`. Use typed HTTP errors for invalid data, version mismatches, rate limits, timeouts, and provider failures. Briefly retain in-flight scan IDs and completed results in memory per session to deduplicate transport retries.
- **Provider contract.** The adapter receives image bytes, a deadline, and the supported catalog. It returns structured identification evidence. Validate format and species IDs, allow abstention, and treat text inside images as untrusted. Calibrate acceptance criteria against tests per model version. Treat invalid responses as provider failures and use a deterministic fake in tests.
- **Privacy.** Process uploads in bounded memory and strip metadata before forwarding. Clean temporary client files on success, failure, cancellation, and recovery where supported. Keep images, fingerprints, authorization data, raw model output, and image URLs out of logs, traces, and persistent caches. Confirm hosting and provider retention settings and regional availability before processing real images. Limit diagnostics to timing, size, outcome category, and anonymous request IDs.

## Catalog, Narration, and Collection

Use a refresh script to import PokéAPI species, default variants, translated types, and National Dex entries. Join by species ID and retain the National Dex number separately. Use `zh-Hans` names and ordered types. Convert decimeters to meters and hectograms to kilograms. Record endpoints, date, and version. Validate MVP coverage and review Chinese fields before promoting a shared snapshot. Keep the last valid snapshot when refresh fails. Scanning works without a live PokéAPI request. [PokéAPI V2](https://pokeapi.github.io/pokeapi.co/v2/)

Generate a short Mandarin MP3 per species from vetted templates and structured fields. Bundle MVP audio after checking size. Index the manifest by species ID and narration version. Use browser audio on the Web and `InnerAudioContext` for the future WeChat client. Respect mute and OS audio settings. Observe playback callbacks and offer manual replay on failure. Allow one narration at a time and release audio resources with the owning screen. [Taro audio API](https://docs.taro.zone/docs/apis/media/audio/createInnerAudioContext)

Use a versioned local storage key and record first discovery by species ID. Render entries from the bundled catalog. Surface storage errors and preserve valid records across upgrades. The MVP requires no server-side collection database.

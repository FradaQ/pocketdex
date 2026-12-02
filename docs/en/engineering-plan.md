# PocketDex · 口袋图鉴 Engineering Plan

[简体中文](../zh-CN/engineering-plan.md)

**Status**　Draft for review. Implementation begins after approval.

This repository prioritizes the public Web app and demo. WeChat-specific tasks are a reference for a separate private repository. Test the Web on real devices over HTTPS using Safari and Chrome. A public static demo can use mock recognition.

## Accounts, Tools, and Dependencies

| Dependency | Purpose and verification |
| --- | --- |
| WeChat Mini Program account | For the private client, obtain an AppID, bind a developer account, and authorize testers. Prefer developer preview and restrict trial builds. Check eligibility, service category, privacy settings, and any verification or filing prerequisites in the account console. |
| WeChat DevTools and real iOS and Android phones | Import the Taro WeChat build with its AppID when the private client is ready. Record device, OS, WeChat, and base-library versions. Confirm the minimum supported base library. |
| Node.js, npm, Git, and Taro CLI | Pin a supported Node.js LTS and compatible Taro version at scaffolding. The Web repository is public. The Mini Program uses a separate private repository. |
| HTTPS test domain and Node.js hosting | Verify TLS and domain eligibility. For WeChat, configure approved request, upload, and download domains where needed and perform acceptance with domain validation enabled. |
| WeChat login and code exchange | Keep AppSecret and session tokens server-side, allowlist authorized testers, and keep code-upload credentials out of the client and Git. |
| Multimodal recognition provider | Compare regional availability, image inputs, structured outputs, retention, costs, and timeouts before adding server credentials. |
| PokéAPI | Cache structured entries for an offline catalog. No API account is required. |
| Mandarin text-to-speech engine | Generate MP3 at build time. Select a generic voice, verify usage terms, and review pronunciation. Obtain credentials only when required by the chosen engine. |

References: [WeChat console](https://mp.weixin.qq.com/), [DevTools](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html), [network requirements](https://developers.weixin.qq.com/miniprogram/dev/framework/ability/network.html), [privacy API](https://developers.weixin.qq.com/miniprogram/dev/framework/user-privacy/PrivacyAuthorize.html), [code exchange](https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/user-login/code2Session.html), [Taro camera](https://docs.taro.zone/docs/apis/media/camera/CameraContext), and [PokéAPI V2](https://pokeapi.github.io/pokeapi.co/v2/). The account console and real-device preview determine account-specific requirements.

## Milestones

| Stage | Deliverable and acceptance |
| --- | --- |
| 0. Scope review | Approve the scope, fallback behavior, and evaluation targets. |
| 1. Scaffold and access | Build the workspace, Taro H5 shell, Node.js health endpoint, and test session. Reproduce the build and open the HTTPS demo on iOS Safari and Android Chrome. Verify that the protected recognition endpoint rejects unauthorized requests. |
| 2. Camera spike | Test permission, preview, reticle, frame screening, JPEG encode, and manual capture with a mock sink. Cover denied permission, foreground recovery, orientation, overlay, and bounded idle work on both platforms. |
| 3. Catalog and entry | Bundle ten species, Chinese entries, and a local collection. Verify IDs, names, unit conversions, offline rendering, duplicate handling, removal, and persistence after restart. |
| 4. Recognition service | Implement upload validation, a fake provider, and one real adapter. Cover invalid input, deduplication, matches, abstention, invalid responses, quotas, cancellations, and timeouts. Compare using separate tuning and holdout datasets. |
| 5. Narration spike | Build a Mandarin manifest and player. Verify autoplay attempts, replay, mute, interruption, backgrounding, audio-to-entry mapping, package size, and pronunciation on both platforms. |
| 6. Web integration | Exercise the camera-to-collection flow, including network and permission recovery. Public demos may use mock results. Control real recognition access and spend separately. |
| 7. Kanto expansion | Expand after the MVP meets its targets and the owner approves. Rerun evaluation for the expanded roster and review audio size and confusable species. |

Use fixtures or mocks at dependency boundaries in stages 2 through 5. Paid recognition is needed only for evaluating the real adapter and validating an integrated live flow.

## Evaluation and MVP Acceptance

Record model and catalog versions, device, OS, platform version, and network conditions. Include at least ten diverse positive holdout samples per species and forty negative or ambiguous scenes. Cover all eight media types, dim light, glare, occlusion, similar unsupported species, unrelated objects, and multiple targets. Keep tuning and holdout sets separate and free of near duplicates across sets. Use approved private test samples and report by species and medium.

- **Recognition.** At least 85% of in-scope holdout samples receive a correct definitive result. Definitive results are at least 95% accurate overall. At most 5% of negative or ambiguous samples receive a definitive match. Report unknowns, uncertainty, errors, and species counts.
- **Latency.** Record at least thirty eligible Wi-Fi scans per baseline phone, plus cellular samples. From stable subject to visible result, target Wi-Fi p50 ≤ 2.5 s and p95 ≤ 5 s. Record screening, encode, upload, inference, and render times separately. Start with an eight-second request timeout and recover gracefully.
- **Request volume.** Allow only one in-flight request. In a thirty-second stationary aiming test following an unsuccessful identification, upload only once until the scene changes or the user retries. Test duplicate events and late callbacks after hiding the page.
- **Narration.** On each baseline phone, hear autoplay in at least nineteen of twenty successful unmuted scans. Aim for p95 ≤ 500 ms from entry render to the playback-start event. Check actual sound and player events, and verify replay after interruption.

## Technical Risks

| Risk | Early verification and response |
| --- | --- |
| Camera overlays, permission differences, orientation, or RGBA encoding cost | Profile capture, memory, overlays, and encoding on both platforms. Lower sampling resolution and frequency if needed, and retain manual scan. |
| False positives on stylized art, lookalikes, or poor lighting | Break down holdout results by medium, inspect false positives, tune abstention, and adjust crop and resolution on the tuning set. |
| Network and inference tail latency or repeated billing | Measure Wi-Fi and cellular times and simulate provider timeouts. Bound input size and deadlines, deduplicate, cap spend, and load catalog and narration locally. |
| Autoplay, mute, interruptions, or bundle size | Test playback across launch and resume on both platforms. Attempt after camera activation, provide replay, and consider remote audio if bundled audio exceeds the size target. |
| Restricted preview access or excessive image retention | Verify access, regions, hosting logs, and provider retention before live captures. Use fixtures until the intended privacy and access behavior is verified. |

## Review Decisions

Confirm automatic scanning, manual fallback, acceptance targets, and test audience. Select recognition provider and hosting region after the camera spike and provider review. The first implementation milestone is Web scaffolding and HTTPS testing.

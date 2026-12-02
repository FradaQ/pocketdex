# PocketDex

> **[阅读中文版 →](../../README.md)** · **English**

**A red handheld Pokédex, right on your phone.**

PocketDex is a Chinese-first camera Pokédex. Point your phone at a Pokémon toy, card, or drawing. The built-in screen switches from viewfinder to a color Pokédex entry and plays a short Mandarin introduction. A first identification unlocks that species, and favorites mark the Pokémon you like.

![Pixel icons, red-and-cream sphere, viewfinder, and discovery badge](../design/pocketdex-icons-and-motifs-pixel-v5.png)

## Brand & Design

| Element | PocketDex design |
| --- | --- |
| Device and display | A full-screen red device, an inset cream bezel, and a green scan button. One display handles idle, viewfinder, and result states. |
| Icons and motifs | A red-and-cream pixel sphere, four-corner scan reticle, scan line, and round green discovery badge with a small pixel checkmark. |
| Bilingual pixel type | Fusion Pixel for Simplified Chinese and Silkscreen for Latin text and Dex numbers. Pixel type appears in controls and displays. Annotations and long text use regular type. |
| Palette | Shell red `#E11734`, bezel cream `#F2E6D4`, scan green `#256039`, and lens blue `#148ACC`. The palette also defines status colors and suggested area coverage. |

![Chinese and English pixel typography samples](../design/mock-typography-pixel.png)

[Design system showcase](../design/components-preview.html) · [Jump to the pixel icon library](../design/components-preview.html#icon-library) · [Full design guidelines](design-system.md)

Clone the repository and open `docs/design/components-preview.html` in a browser to try the controls. The bundled fonts support offline use. The preview uses sample data.

## Product & Engineering

This public repository covers the mobile Web app, demos, and documentation. The WeChat Mini Program will use a separate private codebase. Both clients are intended to follow the same design, flow, and catalog definitions. The MVP covers 10 species, with a planned expansion to the original 151 from Kanto.

| Document | What it covers |
| --- | --- |
| [Product specification](product-spec.md) | MVP scope, scan experience, device UI, and acceptance criteria |
| [Architecture](architecture.md) | Client and API boundaries, catalog, audio, and privacy |
| [Engineering plan](engineering-plan.md) | Dependencies, milestones, and device testing |
| [Repository guidelines](repository-guidelines.md) | Engineering, language, and verification conventions |

The design system, interactive component preview, and mobile Web scan demo are available. Live recognition, Mandarin narration, and the WeChat client are planned.

## Contributing

Follow the repository for updates, [open an issue](https://github.com/FradaQ/pocketdex/issues) to suggest an improvement, or submit a scoped pull request for the Web app, design, or documentation. For documentation changes, update both language versions.

## Run the Scan Demo

[Open the mobile Web demo](https://pocketdex-scan-demo.frada-qin.chatgpt.site).

Use Node.js 22 or newer. From the project root, run:

```bash
npm ci
npm run typecheck
npm run build
npm run preview
```

Open the preview URL printed in the terminal. The default is `http://127.0.0.1:4173`. Pick a species from the sample selector, press Scan, then run a simulated scan. A first discovery lights up the local record. The optional camera feed stays in the browser. Use a trusted HTTPS URL for phone testing across devices.

Run `npm run api` in a separate terminal for the Node.js health endpoint at `http://127.0.0.1:8787/health`.

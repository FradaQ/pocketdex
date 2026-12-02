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

[Pixel icon library](../design/pixel-icon-library.html) · [Full design system](design-system.md) · [Palette and color balance](../design/pocketdex-color-palette-pixel.png) · [Interactive component preview](../design/components-preview.html)

Clone the repository and open `docs/design/components-preview.html` in a browser to try the controls. The bundled fonts support offline use. The preview uses sample data.

## Product & Engineering

This public repository covers the mobile Web app, demos, and documentation. The WeChat Mini Program will use a separate private codebase. Both clients are intended to follow the same design, flow, and catalog definitions. The MVP covers 10 species, with a planned expansion to the original 151 from Kanto.

| Document | What it covers |
| --- | --- |
| [Product specification](product-spec.md) | MVP scope, scan experience, device UI, and acceptance criteria |
| [Architecture](architecture.md) | Client and API boundaries, catalog, audio, and privacy |
| [Engineering plan](engineering-plan.md) | Dependencies, milestones, and device testing |
| [Repository guidelines](repository-guidelines.md) | Engineering, language, and verification conventions |

The design system and interactive component preview are available. Camera recognition, Mandarin narration, and the WeChat client are planned.

## Contributing

Follow the repository for updates, [open an issue](https://github.com/FradaQ/pocketdex/issues) to suggest an improvement, or submit a scoped pull request for the Web app, design, or documentation. For documentation changes, update both language versions.

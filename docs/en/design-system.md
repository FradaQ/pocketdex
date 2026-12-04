# PocketDex · 口袋图鉴 Brand & Design System

[简体中文](../zh-CN/design-system.md)

**Version**　v0.8
**Baseline**　The full-screen prototype establishes color and shared interaction rules. Device proportions and mechanical details remain under design review.

[Open the design system showcase](../design/components-preview.html)

## Brand Direction

PocketDex opens directly to a handheld scanner. The red body evokes an animated handheld device, the green display guides the user, and the blue lens and short indicator bar establish device status. Identification reveals color artwork and catalog facts in the same display.

Use **PocketDex** in English and **口袋图鉴** in Chinese. Bilingual headings can show both names. The English device wordmark can use **POCKETDEX**. The interface defaults to Simplified Chinese, with direct labels such as “Scan,” “Scanning…,” and “Continue scanning.” Species entries may show both languages.

## Pokédex Elements

![Dex number, type badges, and discovery example](../design/pocketdex-theme-elements-pixel.png)

| Element | Use |
| --- | --- |
| Dex number | Combine a number such as `No. 025` with the Chinese and English species names. |
| Type badges | Use yellow for Electric. Pale orange, blue, and green are examples for Fire, Water, and Grass. Use dark text and render a badge for each type. |
| First discovery | Display a short discovery message, illuminate the species slot, and update the count. Repeated scans keep the same discovery count. Favorite marks preference. |
| Pokémon art | Show color art in results and unlocked entries. Track asset sources and publish only assets cleared for public distribution. |

These examples are for design review. Scan-to-unlock remains planned.

## Pixel Icons & Motifs

Use SVG for icons and device graphics in the public Web demo, including button icons, the select indicator, result symbols, status lights, and the scanning overlay. Use crisp edges and stepped contours.

Type labels pair a pixel icon and background color with the written type name. Use a badge for first discoveries, a check for known entries, and a lock for undiscovered entries.

![Pixel icons, scan frame, sphere, and discovery badge](../design/pocketdex-icons-and-motifs-pixel-v5.png)

[Browse the 100-icon pixel library](../design/components-preview.html#icon-library). All ten groups use `ink.primary` (`#172C37`) in the showcase. Each tile credits PocketDex or MIT-licensed Pixelarticons. The vertical navigation arrows use stepped heads and short stems.

| Element | Use |
| --- | --- |
| Scan, Replay, Favorite, and Pokédex | Use a four-corner reticle, speaker, star, and grid. Use a filled star and a label for the selected favorite state. |
| Previous and Next | Use mirrored stepped arrows with short pixel stems, matching the left-side keys. Disable when navigation is unavailable. |
| Red-and-cream pixel sphere | Use a stepped round silhouette, central highlight, and two highlight tones. Use as a small collection motif or a low-contrast watermark. |
| Reticle and scan line | Use four corner marks, a central cross, and bottom ticks. Show a moving line during scans. Use a static line and text with reduced motion. |
| Discovery badge | Briefly show a stepped round badge, a small dark green `#256039` pixel checkmark, and a few sparks beside the discovery text. |

Icons use an original 8 × 8 grid with integer scaling to 24 × 24. Motifs share a 12 × 12 base grid and a warm background. Keep pixel edges sharp. Icon-only buttons need names and touch targets at least 44 × 44.

[View SVG icons for National Pokédex Nos. 001–050](../design/components-preview.html#pokemon-icons). The icons follow Pokédex order, and earlier candidates and references appear in a collapsible section.

## Core Palette

![Core palette, status colors, and suggested color balance](../design/pocketdex-color-palette-pixel.png)

| Token | Hex | Use |
| --- | --- | --- |
| `shell.red` | `#E11734` | Full-screen shell |
| `shell.highlight` | `#FD2D47` | Shell highlight |
| `shell.shade` | `#B70927` | Shell shadow and background for light text |
| `shell.seam` | `#781124` | Seams, recesses, and deep edges |
| `bezel.cream` | `#F2E6D4` | Bezel and secondary keys |
| `ink.primary` | `#172C37` | Text and icons on light surfaces |
| `lcd.olive` | `#7B9B59` | Idle display |
| `lcd.ink` | `#102310` | Dark green idle text |
| `action.green` | `#256039` | Primary scan button |
| `action.ink` | `#FFF3CC` | Warm light text on scan button |
| `lens.blue` | `#148ACC` | Blue lens |
| `result.cool` | `#D9EFF5` | Cool result panel |
| `result.paper` | `#F8F2DD` | Warm result panel |
| `result.title` | `#136DB4` | Result title bar with white text |
| `badge.electric` | `#FFD748` | Electric badge with `#42300B` text |

## Status Colors

| State | Color | Display |
| --- | --- | --- |
| Ready | `#2B6F92` | Press Scan |
| Scanning | `#73DDFF` | Scanning… |
| Identified | `#68AF55` | Species name and details |
| Retry | `#F9CD30` | A specific framing or retry hint |

The short indicator bar changes with scan status. Pair status colors and type colors with visible text. The round blue lens is a shell detail.

## Suggested Color Balance

| Group | Share | Use |
| --- | ---: | --- |
| Shell reds | 60% | Body, highlights, shadows, and seams |
| Cream and light surfaces | 22% | Bezel, secondary controls, and result background |
| Green | 10% | Idle display and scan controls |
| Dark structure | 5% | Inner borders, text, vents, and shadows |
| Lens and status accents | 3% | Lens, indicators, and type accents |

These are approximate shares of a typical visible UI. Species artwork is excluded.

## Usage Guidelines

- **Hierarchy.** Reserve red for the body, cream for bezel and secondary controls, and green for scan actions. Use type colors on small labels.
- **Type.** Use the bilingual pixel type system for text inside the device display, cards, buttons, labels, and fields. Use regular system text for annotations, assistance, and long prose.
- **Surface.** Use hard-edged shadows, restrained scan lines, and flat swatches to evoke an LCD. Keep artwork and text areas clear.
- **Contrast.** Aim for 4.5:1 for normal text. Keep warm text on deep green, idle text on the lighter olive region, and white title text on deep blue. Use shell shade or a light panel for small shell labels.
- **Clients.** Share colors, status meanings, and text hierarchy across the mobile Web design and future WeChat client. Confirm gradients and labels on devices.

## Pixel Typography

![Chinese and English pixel font samples](../design/mock-typography-pixel.png)

| Typeface | Use |
| --- | --- |
| Fusion Pixel 12 px Simplified Chinese | Chinese device text, cards, and controls. Prefer 24 or 36 px for display text. |
| Silkscreen | Latin wordmark, Dex number, and Latin text on cards and controls. |

Both display fonts are bundled for offline preview. [Fusion Pixel](https://github.com/TakWolf/fusion-pixel-font) · [Silkscreen](https://github.com/googlefonts/silkscreen)

The showcase uses Fusion Pixel throughout and retains Silkscreen in the type specimen.

## Sizing & Spacing

![Spacing scale and container example](../design/mock-spacing-pixel.png)

Use a 4 px logical step and map it to the platform's styling units.

| Token | Value | Use |
| --- | ---: | --- |
| `space.1` | 4 px | Label-to-hint separation |
| `space.2` | 8 px | Icon-to-text and inline details |
| `space.3` | 12 px | Adjacent controls, fields, and compact padding |
| `space.4` | 16 px | Page sides, inset display, form and card padding |
| `space.5` | 20 px | Major device regions |
| `space.6` | 24 px | Standalone sections and baseline vertical page padding |
| `space.8` | 32 px | Large sections |

Component margin defaults to zero. Parent containers own spacing through gaps. Default padding is 16 px, or 12 px in compact regions. Use the greater of default and device safe-area padding, while keeping the shell edge to edge. Wrap or stack on narrow screens and preserve usable touch areas.

## Alignment

![Left, center, and right alignment](../design/mock-alignment-pixel.png)

- **Left.** Headings, species names, prose, input labels and values, errors, and names in stat rows. Use a shared left edge for field labels, controls, and help text.
- **Center.** Button text and icon groups, idle instructions, scanning status, and single card icons.
- **Right.** Aligned values and counts in lists. Keep number and unit together and use tabular numerals or an equivalent fixed-width display.

Align the scan key in the center column, with direction and secondary controls aligned within their own columns. In a side-by-side image and details layout, start the facts at their left edge and keep labels and values in their respective columns.

## Buttons

![Primary, secondary, icon, text, and disabled buttons](../design/mock-buttons-pixel.png)

| Variant | Defaults |
| --- | --- |
| Primary | Minimum height 56 px, horizontal padding 16 px, radius 12 px, deep green with warm text. |
| Secondary | Minimum height 44 px, horizontal padding 12 px, radius 8 px, cream with dark text. |
| Icon | Minimum touch area 44 × 44 px, centered 24 × 24 px pixel icon. |
| Text | Minimum touch height 44 px, readable dark text, optional icon. |

Use 16 px labels and 8 px between icon and text. Use one primary action per group. The scan key fills its middle column, and right-side secondary buttons stack at equal widths.

- **Press.** Reduce the bottom shadow or use a 2 px inset while keeping the target stable.
- **Focus.** Show a visible outline outside clipping and shadows.
- **Loading.** Show “Scanning…” and block repeat submission while preserving the button footprint.
- **Selected and disabled.** Pair a filled star with a “Saved” label. Disabled controls have lower emphasis and no activation. Idle placeholder keys remain disabled until assigned.

## Inputs

![Single line, search, and multiline inputs](../design/mock-inputs-pixel.png)

Inputs support future search and settings pages. The scan home remains camera- and control-led.

| Variant | Defaults |
| --- | --- |
| Text field | Minimum height 48 px, horizontal padding 12 px, radius 8 px, light background, dark 16 px text, and a 1 px border. |
| Search | Text field with a left search icon and right clear button. Make the clear button's target at least 44 × 44 px. |
| Text area | Minimum height 96 px, padding 12 px, radius 8 px, top-left text. |

Fill the column. Place visible labels above and assistance or errors below, each spaced by 4 px. Use 12 px between fields and 24 px between the form and actions. Use placeholder text for examples.

- **Focus.** Use a 2 px dark blue outline without changing the outside dimensions.
- **Value.** Use normal text color and show clear when applicable.
- **Error.** Use a deep red border and a specific message. Allow the layout to expand naturally.
- **Disabled and read-only.** Preserve labels. Reduce emphasis for disabled fields and retain text contrast for read-only fields.
- **Keyboard and accessibility.** Choose the keyboard type by purpose. Keep the active field and help text scrollable above the keyboard and give controls accessible names.

## Contrast Baseline

Solid-color calculations are a reference. Check the actual areas behind text when using gradients or textures.

| Use | Foreground / Background | Ratio |
| --- | --- | --- |
| Secondary button | `#172C37` / `#F2E6D4` | 11.74:1 |
| Primary button | `#FFF3CC` / `#256039` | 6.74:1 |
| Result details | `#172C37` / `#F8F2DD` | 12.90:1 |
| Result title | `#FFFFFF` / `#136DB4` | 5.42:1 |
| Electric badge | `#42300B` / `#FFD748` | 9.08:1 |

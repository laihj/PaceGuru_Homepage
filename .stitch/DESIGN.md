---
name: PaceGuru
colors:
  background: '#0a0a0a'
  surface: '#0a0a0a'
  surface-dim: '#050505'
  surface-bright: '#1c1c20'
  surface-container-lowest: '#0a0a0a'
  surface-container-low: '#111113'
  surface-container: '#17171a'
  surface-container-high: '#1f1f24'
  surface-container-highest: '#292930'
  on-surface: '#ffffff'
  on-surface-variant: '#9ca3af'
  on-background: '#ffffff'
  inverse-surface: '#fffefa'
  inverse-on-surface: '#20202a'
  outline: '#6b7280'
  outline-variant: '#2a2a30'
  surface-tint: '#8172ad'
  primary: '#8172ad'
  on-primary: '#ffffff'
  primary-container: '#51466f'
  on-primary-container: '#efecf8'
  inverse-primary: '#b9addc'
  primary-fixed: '#efecf8'
  primary-fixed-dim: '#d8cff5'
  on-primary-fixed: '#20202a'
  on-primary-fixed-variant: '#51466f'
  secondary: '#58a885'
  on-secondary: '#ffffff'
  secondary-container: '#1f362c'
  on-secondary-container: '#b7e4cf'
  tertiary: '#6b9ac4'
  on-tertiary: '#ffffff'
  tertiary-container: '#1d2f40'
  on-tertiary-container: '#c8def2'
  error: '#d45f57'
  on-error: '#ffffff'
  error-container: '#4a1d1a'
  on-error-container: '#ffd9d6'
  warning: '#d98a3c'
  paper: '#fffefa'
  paper-panel: '#f3f1eb'
  paper-line: '#d9d6cd'
  paper-ink: '#20202a'
  paper-muted: '#6e6d78'
typography:
  display-xl:
    fontFamily: Geist Sans
    fontSize: 60px
    fontWeight: '900'
    lineHeight: 65px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Geist Sans
    fontSize: 36px
    fontWeight: '900'
    lineHeight: 42px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Geist Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 29px
    letterSpacing: '0'
  body-base:
    fontFamily: Geist Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: '0'
  body-sm:
    fontFamily: Geist Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: '0'
  label-caps:
    fontFamily: Geist Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.10em
  stat-hero:
    fontFamily: Geist Mono
    fontSize: 72px
    fontWeight: '600'
    lineHeight: 70px
    letterSpacing: -0.06em
  stat-md:
    fontFamily: Geist Mono
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.02em
rounded:
  sm: 0.5rem
  DEFAULT: 0.75rem
  md: 1rem
  lg: 1.25rem
  xl: 2.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  section: 96px
  gutter: 24px
  margin-mobile: 18px
  margin-desktop: 32px
---

# Design System: PaceGuru
**Project ID:** 5252176168003692053

## 1. Visual Theme & Atmosphere

PaceGuru pairs a dark athletic product showcase with a warm editorial sports-science toolkit, anchored across both surfaces by **Muted Lavender Violet (`#8172AD`)**. On the flagship landing pages, blog, and about pages, an **Obsidian Void (`#0A0A0A`)** canvas acts like a watch-face backdrop—deep, calm, and distraction-free—illuminated only by soft diffused lavender and indigo atmospheric halos behind Apple Watch and iPhone device mockups. Rather than neon fitness clichés, the visual voice feels composed, telemetry-driven, and trustworthy, letting high-resolution iOS and watchOS screenshots carry the primary color energy while frosted translucent glass cards (`5%` white fill with `10%` hairline borders) organize features with crisp restraint.

By contrast, PaceGuru's interactive web calculators—VDOT Running Calculator, Heart Rate Zone Calculator, and Marathon Pace Split Table—shift deliberately into a **Warm Ivory Paper (`#FFFEFA`)** and **Stone Parchment (`#F3F1EB`)** palette inspired by printed training logs and physiology worksheets. Here, generous whitespace, hairline dividers, underline-style monospace inputs, and split input/result cards turn complex running formulas (Jack Daniels VDOT, Karvonen Heart Rate Reserve) into tactile, print-ready lab sheets where **Muted Lavender Violet (`#8172AD`)** and **Deep Plum Slate (`#51466F`)** highlight computed targets with immediate visual clarity.

## 2. Color Palette & Roles

### Primary Foundation
- **Obsidian Void (`#0A0A0A`)**: Root canvas for the flagship landing page, blog index, article reader, and about pages, establishing high-contrast nocturnal focus.
- **Frosted Obsidian (`#111111` at 95% opacity with backdrop blur)**: Elevated mobile sticky CTA bar surface that separates cleanly over scrolling content.
- **Translucent Dark Glass (`rgba(255, 255, 255, 0.05)` with `rgba(255, 255, 255, 0.10)` hairline border)**: Primary surface treatment for dark-mode value pillars, feature grid cards, tool cards, Q&A containers, and blog post cards.
- **Warm Ivory Paper (`#FFFEFA`)**: Root paper canvas for all interactive sports-science web tools and printable pace charts.
- **Stone Parchment (`#F3F1EB`)**: Recessed input-panel and secondary card surface inside light editorial tools, creating gentle separation without harsh shadows.
- **Crisp Lab White (`#FFFFFF`)**: Elevated outer container surface for split calculator frames, FAQ cards, and quick-preset pill chips on light pages.
- **Warm Sandstone Line (`#D9D6CD`)**: Structural hairline border for editorial containers, table rows, and section dividers (`#B6B2A8` for active underline inputs).
- **Highlighted Wisteria Row (`#F5F2FB` / `#EEEBF7`)**: Soft lavender tint marking milestone splits, current race rows, and primary checkpoint cards.

### Accent & Interactive
- **Muted Lavender Violet (`#8172AD`)**: Signature brand color (also registered as browser `theme-color`), powering hero ambient glow, active segmented chips, calculator result panels, brand marks, checkmark icons, and inline blog links.
- **Deep Plum Slate (`#51466F`)**: High-contrast darkened brand accent used on light paper surfaces for eyebrows, active preset pills, sibling links, and primary tool CTA buttons (darkening smoothly to `#8172AD` on hover).
- **Soft Lilac Mist (`#B9ADDC`)**: Desaturated lavender tint for step badges, pillar indices (`01–03`), and tool category tags on dark glass surfaces.
- **Pale Wisteria (`#D8CFF5` / `#DED8F2`)**: High-legibility pale tint for step labels inside solid `#8172AD` result panels and dark-card hover titles.
- **Pure White (`#FFFFFF`)**: Inverted high-contrast surface for primary App Store download CTA buttons on dark backgrounds (`#000000` ink).

### Typography & Text Hierarchy
- **Pure White (`#FFFFFF`)**: Primary display headlines, card titles, and active navigation states on Obsidian Void.
- **Soft Mist (`#D1D5DB`)**: Secondary list copy, checklist items, and long-form blog markdown body paragraphs on dark backgrounds.
- **Muted Slate (`#9CA3AF`)**: Hero subtitles, card descriptions, and inactive top-navigation links on dark backgrounds.
- **Dim Ash (`#6B7280`)**: Tertiary metadata, footer copyright/legal copy, dates, and subtle captions on dark backgrounds.
- **Deep Charcoal Ink (`#20202A`)**: Primary ink for headlines, input numerals, and table anchors on Warm Ivory Paper tools.
- **Muted Graphite (`#6E6D78`)**: Secondary explanatory copy, axis/column captions, and muted labels on Warm Ivory Paper tools.

### Functional & Sports-Science States
- **Zone 1 · Calm Sky Blue (`#6B9AC4`)**: Aerobic recovery & easy endurance heart rate zone indicator (`59%–74%` HRR).
- **Zone 2 · Sage Emerald (`#58A885`)**: Moderate steady aerobic / marathon pace heart rate zone indicator (`74%–84%` HRR).
- **Zone 3 · Warm Amber Ochre (`#D98A3C`)**: Lactate threshold / tempo effort heart rate zone indicator (`84%–88%` HRR).
- **Zone 4 · Terracotta Coral (`#D45F57`)**: High-intensity VO2max interval zone indicator (`88%–95%` HRR).
- **Zone 5 · Muted Lavender Violet (`#8172AD`)**: Anaerobic speed & repetition peak zone indicator (`95%–100%` HRR), unifying physiological zones with the brand signature.

## 3. Typography Rules

### Hierarchy & Weights
PaceGuru loads two local variable fonts via `next/font/local` (`GeistVF.woff` and `GeistMonoVF.woff`, weight range `100–900`):

- **Geist Sans (`--font-geist-sans`)**: A crisp geometric neo-grotesque used for all marketing headlines, UI labels, and long-form guidance.
  - **Hero Display (`H1`)**: `48px–72px` (`text-5xl` to `xl:text-7xl` in English; `34px–56px` in Chinese; `32px–48px` in Japanese; `clamp(38px, 6vw, 76px)` in web tools), weight `900` (`font-black`).
  - **Section Title (`H2`)**: `30px–40px` (`text-3xl sm:text-4xl`), weight `900`, centered on showcase/features and left-aligned in editorial tools.
  - **Card / Sub-heading (`H3`)**: `18px–24px`, weight `700` (`font-bold`).
  - **Lead / Showcase Body**: `17px–20px`, weight `400`, muted slate or graphite for comfortable scanning.
  - **Standard UI & Blog Copy**: `14px–16px`, weight `400`–`500`.
  - **Eyebrow & Table Headers**: `11px–12px`, weight `700–750`, uppercase.
- **Geist Mono (`--font-geist-mono`)**: Reserved for live telemetry, race times, VDOT scores, heart rate boundaries, and preset pills, always paired with `font-variant-numeric: tabular-nums` so columns never jitter during calculation updates.
  - **Hero Metric Output**: `50px–112px` (`clamp(50px, 6vw, 72px)` on tools; `clamp(74px, 10vw, 112px)` on VDOT), weight `500–600`.
  - **Underline Input Numerals**: `28px–29px`, weight `400–600`.
  - **Table & Stat Numerals**: `17px–20px`, weight `600`.

### Spacing Principles
- **Tight Display Tracking**: Latin display headlines pull letter-spacing inward (`-0.025em` to `-0.055em`, tightening to `-0.09em` on oversized VDOT numerals) with compact `0.98–1.08` line-height for athletic authority.
- **Locale-Aware CJK Rhythm**: Chinese (`zh`) and Japanese (`ja`) hero and showcase headings automatically relax line-height to `1.28–1.32` and add positive tracking (`0.02em–0.03em`) so dense ideographs remain airy and legible.
- **Expanded Micro-Labels**: Eyebrow tags, step indicators (`01 · Pre-Run Readiness`), and uppercase table headers expand tracking to `+0.08em–0.13em`.
- **Generous Prose Breathing Room**: Long-form blog articles and calculator guides use `1.65–1.80` line-height.

## 4. Component Stylings

### Buttons
- **Primary App Store CTA (Dark Showcase)**: High-contrast inverted Pure White pill-rectangle (`16px` radius / `rounded-2xl`), generous `px-8 py-4` (`32px × 16px`) padding, bold `#000000` label with inline Apple icon, soft elevated shadow, `#F3F4F6` hover state, and tactile `scale(0.95)` press feedback. Compact variant uses `px-6 py-3` (`24px × 12px`) and `14px` text.
- **Editorial Tool Primary CTA**: Solid Deep Plum Slate (`#51466F`) fill, `46px` minimum height, `0 22px` horizontal padding, `12px` corner radius, and `#FFFFFF` bold text; transitions smoothly (`160ms ease`) to Muted Lavender Violet (`#8172AD`) with a `-1px` vertical lift on hover.
- **Segmented Selection Chips**: `40px–43px` min-height buttons with `10px` radius, `1px` Sandstone Line border, and translucent white fill (`rgba(255,255,255,0.65)`). Hovering highlights the border in `#8172AD`; active chips invert to solid `#8172AD` with `#FFFFFF` bold text.
- **Quick-Preset Pill Chips**: Full-pill (`9999px`) chips in `12px` `Geist Mono` on `#FFFFFF` with `6px 11px` padding; active presets switch to solid `#51466F` with white text.
- **Ghost Text Actions**: Underlined (`text-underline-offset: 4px`) `#51466F` reset links and `#8172AD` directional inline links (`Open Tool →`, `Read more →`).

### Cards & Containers
- **Dark Glass Feature & Tool Cards**: `16px` (`rounded-2xl`) corners, `5%` white fill, `1px` `10%` white border, `24px` (`p-6`) internal padding. Icons sit in a `40px × 40px` (`rounded-xl`) lavender-tinted badge (`rgba(129, 114, 173, 0.20)`). Hovering shifts the border to `rgba(129, 114, 173, 0.50–0.60)` and fills subtly with `5%–10%` lavender wash.
- **Editorial Split Calculator Shell**: A signature two-column card (`1.12fr` input / `0.88fr` output) wrapped in `20px` corners, `1px` `#D9D6CD` border, `#FFFFFF` backing, and a soft ambient shadow (`0 18px 40px rgba(32, 32, 42, 0.07)`). The left panel rests on `#F3F1EB` Stone Parchment while the right result panel locks in solid `#8172AD` Muted Lavender Violet with crisp `#FFFFFF` tabular numerals and a `30%` translucent white hairline rule.
- **Unified Q&A Panel**: Single dark glass `16px`-radius container (`p-8`) grouping FAQ items with internal `1px` `rgba(255,255,255,0.10)` horizontal dividers and circular `#8172AD` bullet dots.

### Navigation
- **Minimal Floating Top Bar (Dark Pages)**: Top-right aligned utility row (`p-6`) pairing `14px` muted slate text links (`Tools`, `Blog`, `About`) with a compact `LanguageSwitcher` dropdown (`bg-gray-900`, `border-white/10`, `rounded-lg`, active item highlighted in `20%` `#8172AD` fill).
- **Editorial Tool Header**: Horizontal space-between bar featuring a `28px × 28px` `#8172AD` rounded-square (`9px` radius) brand mark next to bold tight-tracked wordmark (`PaceGuru`), opposite sibling tool links and compact `12px` locale links.
- **Mobile Sticky Bottom CTA**: Appears on viewports `< 768px` after `600px` vertical scroll; anchored full-width with Frosted Obsidian (`#111111/95`) backdrop blur, hairline top border, truncated tagline, compact `rounded-xl` white App Store button, and dismiss `×` trigger.

### Inputs & Forms
- **Editorial Underline Numerals**: Borderless transparent inputs set on a `1px` `#B6B2A8` bottom rule (`28px–29px` `Geist Mono` with inline unit suffix). Focusing activates a `2px` `#8172AD` bottom rule without layout shift.
- **Compact Aux Inputs**: `36px` min-height, `9px` radius, `#FFFFFF` fill, `1px` `#D9D6CD` border, and `14px` `Geist Mono` text (used for age-based max HR estimation).

### Domain-Specific Components
- **Layered Device Mockup (`PhoneMockup` + `WatchMockup`)**: An iPhone 15-proportioned bezel (`240px × 520px` / `260px × 563px`, `44px` outer radius, dark metallic gradient border, `shadow-2xl`) optionally flanked behind by a `±6°` tilted secondary phone (`34px–38px` radius) and anchored at the bottom-right by a `+6°` tilted Apple Watch frame (`WatchMockup`) to visualize iOS + watchOS continuity.
- **5-Zone Karvonen Swatch Table**: Clean `2px` top-ink editorial table where each training zone pairs a `10px × 10px` (`3px` radius) color swatch badge with right-aligned `Geist Mono` BPM ranges and percentages.
- **Print-Ready Pace & Schedule Tables**: Both the Marathon Pace Split Table and Hansons 18-Week Schedule support clean `@media print` output—hiding `.noPrint` navigation/controls, resetting background to `#FFFFFF`, and tightening cell padding for printable pace wristbands.

## 5. Layout Principles

### Grid & Structure
- **Container Widths**: `1152px` (`max-w-6xl`) for the hero, 5-phase product showcase, and Q&A; `1024px` (`max-w-5xl`) for value pillars, 3-column feature grid, 2-column free tools grid, classic books, and footer; `1100px` for editorial web tool shells; `896px` (`max-w-4xl`) for blog and about readers.
- **Alternating Feature Showcase**: 2-column desktop grid (`gap-12 lg:gap-16`) alternating text and device mockups left-to-right across 5 training phases via `lg:grid-flow-dense`, preceded by a `minmax(0, 1fr)_340px` asymmetric hero split.

### Whitespace Strategy
- **Base Unit**: `4px` rhythm (`8px` / `16px` / `24px` / `32px` / `48px` increments).
- **Vertical Cadence**: `py-20` to `py-24` (`80px–96px`) section padding with generous `space-y-28 sm:space-y-32` (`112px–128px`) between showcase chapters so each device mockup reads as an isolated product chapter.
- **Card Breathing Room**: `24px` (`p-6`) on dark feature cards; `38px–42px` on desktop calculator panels (`20px–26px` on mobile).

### Alignment & Visual Balance
- **Asymmetric Hero, Centered Sections**: Left-aligned hero copy balances the heavy right-anchored iPhone + Watch composite; downstream section headers center-align (`max-w-2xl mx-auto`) above symmetrical 2-column and 3-column card grids.
- **Tabular Precision**: All prediction tables, checkpoint cards, and heart-rate split rows right-align numeric columns in `Geist Mono` for rapid vertical scanning.

### Responsive Behavior & Touch
- **Breakpoints**: Mobile-first Tailwind breakpoints (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`) plus a `720px` breakpoint in CSS modules that stacks split calculators (`1fr`), collapses 4-column segmented grids to `2fr`, and expands CTA buttons to full width.
- **Touch Targets & Print**: Interactive chips and buttons maintain `40px–46px+` tap heights (`48px+` on hero App Store CTAs); tool pages include dedicated `@media print` stylesheets for physical race-day pace bands.

## 6. Design System Notes for Stitch Generation

### Language to Use
Describe PaceGuru screens using athletic precision, wearable telemetry, and editorial calm: *"obsidian dark canvas with a soft diffused lavender halo,"* *"frosted translucent glass cards with whisper-thin borders,"* *"tactile warm ivory lab sheet with stone-gray input surface and solid muted-lavender output card,"* and *"crisp tabular monospace telemetry paired with bold geometric sans-serif headlines."* Avoid mentioning raw CSS classes or framework names.

### Color References
- **Obsidian Void (`#0A0A0A`)** — primary dark canvas
- **Muted Lavender Violet (`#8172AD`)** — signature brand accent, glow, and result-panel fill
- **Deep Plum Slate (`#51466F`)** — light-mode CTA and active pill accent
- **Soft Lilac Mist (`#B9ADDC`)** — dark-mode badges and step tags
- **Warm Ivory Paper (`#FFFEFA`)** & **Stone Parchment (`#F3F1EB`)** — interactive web tool surfaces
- **Deep Charcoal Ink (`#20202A`)** & **Muted Graphite (`#6E6D78`)** — light-mode typography
- **5-Zone Physiology Palette**: Calm Sky Blue (`#6B9AC4`), Sage Emerald (`#58A885`), Warm Amber Ochre (`#D98A3C`), Terracotta Coral (`#D45F57`), Muted Lavender Violet (`#8172AD`)

### Component Prompts
1. **Flagship Dark Landing Hero**: *"Create a desktop dark-mode hero section on an Obsidian Void (`#0A0A0A`) canvas with a soft diffused Muted Lavender Violet (`#8172AD`) ambient glow behind the content. On the left, place a compact frosted-glass pill badge ('Apple Watch & iPhone'), a bold black-weight geometric sans-serif headline in Pure White (`#FFFFFF`), a muted slate subtitle (`#9CA3AF`), and an inverted Pure White (`#FFFFFF`) rounded App Store download button with dark text. On the right, stage a sleek iPhone mockup overlapping an Apple Watch mockup at the bottom-right corner."*
2. **Warm Ivory Split Running Calculator**: *"Design a desktop running calculator page on a Warm Ivory Paper (`#FFFEFA`) background with Deep Charcoal Ink (`#20202A`) typography. Center a split two-column rounded container (`20px` corners, subtle `#D9D6CD` border): the left side is a Stone Parchment (`#F3F1EB`) input form featuring segmented choice chips and large underline monospace numeric inputs; the right side is a solid Muted Lavender Violet (`#8172AD`) output panel displaying an oversized tabular monospace hero metric in Pure White (`#FFFFFF`) above a 2x2 summary grid. Below, render a crisp editorial data table with 5-zone color swatches."*
3. **Dark Glass Feature & Free Tools Showcase**: *"Create a dark-mode section on Obsidian Void (`#0A0A0A`) featuring a centered bold white heading above a 2-column and 3-column grid of translucent dark glass cards (`5%` white fill, `10%` white border, `16px` rounded corners). Each card pairs a `40px` rounded-square Muted Lavender Violet (`#8172AD`) tinted icon container with a Soft Lilac Mist (`#B9ADDC`) pill tag, bold white title, muted slate description, and a lavender directional link."*

### Incremental Iteration
- Keep **Obsidian Void (`#0A0A0A`)** for marketing, storytelling, and blog screens, and reserve **Warm Ivory Paper (`#FFFEFA`)** + **Stone Parchment (`#F3F1EB`)** strictly for interactive calculators and printable tables—never blend dark glass cards onto paper backgrounds.
- Maintain **Muted Lavender Violet (`#8172AD`)** as the unifying thread across both themes; avoid introducing bright neon greens or unrelated saturated accents outside the 5 physiological heart-rate zones.
- When generating multilingual variants (`en`, `zh`, `ja`), slightly reduce headline font size and increase line-height (`1.28–1.32`) for CJK scripts to preserve the balanced silhouette seen in the English hero.

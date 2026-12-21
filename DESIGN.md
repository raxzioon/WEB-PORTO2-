---
version: alpha
name: Adzka Editorial Brutalism
description: Neo-Brutalist Editorial Print design system for Muhammad Adzka Arroya's portfolio, combining warm archival paper surfaces, crisp black structural rules, Telkom red primary actions, and restrained editorial yellow emphasis.
---

## Overview

A technical monograph and architectural dossier rendered in Neo-Brutalist Editorial Print. Think Indonesian independent print broadsheets crossed with an engineering specification sheet: warm archival paper stock (`{colors.canvas}`), decisive 3px ink rules (`{colors.ink}`), heavy display typography, and physical hard-offset shadows reserved strictly for elevated foreground cards and primary actions.

The portfolio speaks to Indonesian village government leaders, SME founders, academic coordinators, and engineering recruiters. Every section earns its layout from its content instead of repeating a uniform card template.

- **Liveliness Dials**: `ENERGY 3 / RHYTHM 3 / MOTION 2`
- **Identity Motif**: Sharp 0px corners, 3px ink rules, numbered section indices (`01 / ...`), and the interactive hanging lanyard ID pass in the hero.

## Colors

```yaml
colors:
  primary: "#B3202A"
  on-primary: "#FFFFFF"
  secondary: "#FFD23F"
  on-secondary: "#0A0A0A"
  accent: "#1D3FD6"
  on-accent: "#FFFFFF"
  canvas: "#F4F0E6"
  surface: "#FFFFFF"
  surface-subtle: "#EBE5D7"
  ink: "#0A0A0A"
  ink-muted: "#4A4A4A"
  dark-surface: "#171717"
  on-dark: "#FFFFFF"
  on-dark-muted: "#D4D4D4"
```

Two brand colors plus one technical accent anchored on an archival neutral triad, with every text pair verified to exceed WCAG AA (`>= 4.5:1` for normal text):

- **Canvas** `{colors.canvas}` (`#F4F0E6`) is the primary archival paper ground across alternating sections.
- **Surface** `{colors.surface}` (`#FFFFFF`) elevates primary cards, document sheets, and white bands.
- **Surface Subtle** `{colors.surface-subtle}` (`#EBE5D7`) recesses photo mounts, metadata blocks, and specification headers without introducing ad-hoc pastel tints.
- **Ink** `{colors.ink}` (`#0A0A0A`) carries all headlines, structural 3px borders, and solid hard-offset shadows.
- **Ink Muted** `{colors.ink-muted}` (`#4A4A4A`) handles secondary copy and dates while staying comfortably readable on both cream and white surfaces.
- **Primary (Telkom Red)** `{colors.primary}` (`#B3202A`) marks primary institutional CTAs, section indices, dates, and the lanyard webbing strap.
- **Secondary (Editorial Yellow)** `{colors.secondary}` (`#FFD23F`) is the single deliberate highlight accent: hero headline callout, award stamp, ticker band, and primary hover confirmation.
- **Accent (Technical Cobalt)** `{colors.accent}` (`#1D3FD6`) marks interactive focus rings (`:focus-visible`), external verification links, and technical project identifiers at WCAG AA contrast across all light surfaces.
- **Dark Surface & On-Dark** `{colors.dark-surface}` / `{colors.on-dark}` / `{colors.on-dark-muted}` are reserved exclusively for the closing contact block and project modal browser bar.

## Typography

```yaml
typography:
  display-hero:
    fontFamily: Archivo Black
    fontSize: 4.5rem
    fontWeight: "400"
    lineHeight: 1.1
    letterSpacing: -0.02em
  section-heading:
    fontFamily: Archivo Black
    fontSize: 3rem
    fontWeight: "400"
    lineHeight: 1.12
    letterSpacing: -0.015em
  card-heading:
    fontFamily: Archivo Black
    fontSize: 1.5rem
    fontWeight: "400"
    lineHeight: 1.25
  body-lg:
    fontFamily: Space Grotesk
    fontSize: 1.125rem
    fontWeight: "500"
    lineHeight: 1.6
  body-md:
    fontFamily: Space Grotesk
    fontSize: 1rem
    fontWeight: "400"
    lineHeight: 1.6
  mono-label:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: "700"
    lineHeight: 1.4
    letterSpacing: 0.05em
```

Three voices with distinct functional roles:

- **Archivo Black** anchors display headlines and project titles with unmistakable poster weight that fits Neo-Brutalist print hierarchy without relying on faux-bold styling.
- **Space Grotesk** handles body copy, case-study prose, and bullet lists cleanly across Indonesian and technical terminology.
- **JetBrains Mono** is reserved for structural indices (`01 /`), dates, credential IDs, tech tags, and button labels, never as giant decorative headings.

## Layout

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  section-y: 80px
```

- Desktop (`>= 1024px`) runs at `12.2px` root scale with `--container-7xl: min(95vw, 1520px)` so wide screens maintain crisp outer gutters without cramming cards; mobile and tablet (`< 1024px`) stay at `16px` full scale with zero horizontal overflow.
- **Varied Section Rhythm (`RHYTHM 3`)**: no two consecutive sections share the same layout recipe:
  1. Hero: Asymmetric 7/5 editorial split with hanging lanyard ID pass.
  2. Ticker: Full-bleed yellow highlight band with explicit Pause/Play control.
  3. Proof Strip: Flat 4-column architectural ledger separated by hairline dividers.
  4. Case Studies: 2x2 interactive showcase cards morphing into a full detail modal.
  5. Experience: Split header + vertical chronological timeline with inline project grid and photo lightboxes.
  6. Teaching & Research: Asymmetric 4/8 split (sticky editorial thesis left, featured active role + ruled list of completed roles right).
  7. Skills: 4-row specification matrix table (category left, flat tech tags right).
  8. Certifications: 3-column archival document shelf with lightbox verification.
  9. Services & Rate Card: Stacked horizontal editorial engagement rows (no 3-column SaaS pricing cards).
  10. Contact: High-contrast dark monolith closing block.

## Elevation & Depth

Hard offset shadows (`4px 4px 0 #0A0A0A` to `8px 8px 0 #0A0A0A`) represent physical elevation and are strictly budgeted:

- **Elevated (carries hard shadow)**: Primary interactive cards (`ProjectCard`, active `Hero` ID pass, main timeline cards, featured teaching card, primary CTAs, and open modals).
- **Flat (0px shadow, crisp 1.5px-2px border)**: Skill tags, tech stack badges, category stamps, metadata strips, sub-cards inside timeline items, and inline labels.
- **No `backdrop-blur`**: All modal backdrops use a solid dark scrim (`rgba(10, 10, 10, 0.82)`) to preserve Neo-Brutalist crispness.

## Shapes

```yaml
rounded:
  none: 0px
  pill: 9999px
```

Corners stay strictly `0px` (`{rounded.none}`) across every card, button, badge, input, and modal to uphold the cut-paper broadsheet identity. Circular geometry (`{rounded.pill}`) is used only for mechanical hardware details (the lanyard eyelet rivets and mobile sheet handle).

## Motion & Micro-interaction

```yaml
motion:
  press:
    duration: 150ms
    timingFunction: cubic-bezier(0, 0, 0.2, 1)
  reveal:
    duration: 220ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  modal-flip:
    duration: 400ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

- **MOTION 2**: Crisp tactile press feedback (`translate(2px, 2px)` collapsing shadow), one-time scroll reveals, GSAP Flip card-to-modal morph, and user-driven lanyard spring physics.
- **Zero unprompted infinite loops**: No `animate-pulse` dots, no continuous idle bobbing on the lanyard card, and an explicit Pause/Play button on the scrolling ticker bar.
- Every motion respects `prefers-reduced-motion: reduce`.

## Voice & Content Strategy

- Write direct, factual Indonesian grounded in verifiable work (4.500+ residents served, real credential IDs, real competition placements).
- Never use em dashes (`—`), decorative emojis in UI chrome, AI buzzwords, or placeholder testimonials.
- Use `↗` exclusively on external links that open a new browser tab.

## Components

```yaml
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  button-highlight:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.none}"
    padding: "{spacing.sm}"
  card-primary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  card-recessed:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  card-canvas:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  panel-dark:
    backgroundColor: "{colors.dark-surface}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.none}"
    padding: "{spacing.xl}"
  panel-dark-meta:
    backgroundColor: "{colors.dark-surface}"
    textColor: "{colors.on-dark-muted}"
    rounded: "{rounded.none}"
    padding: "{spacing.sm}"
```

- **Buttons**: Minimum `44px` hit height across mobile viewports, `cursor: pointer` from the base CSS layer, and a 3px `{colors.accent}` `:focus-visible` outline.
- **Lanyard ID Pass**: Interactive hero photo frame anchored below the navbar via a red-and-yellow SVG strap; rests cleanly at `0deg` until dragged by pointer or nudged via arrow keys, then springs back elastically.
- **Modals**: Native keyboard focus trap, Escape dismissal, and focus restoration back to the triggering `<button>`.

## Do's and Don'ts

- **Do** keep hard offset shadows reserved for elevated cards, primary CTAs, and dialogs so visual hierarchy reads instantly.
- **Do** vary layout structure from section to section (asymmetric split, ledger table, vertical timeline, horizontal engagement rows).
- **Do** use native `<button type="button">` for actions and `<a href>` for real destinations, with `aria-hidden="true"` on decorative SVGs.
- **Don't** place em dashes (`—`) or decorative emojis (`🏆`, `🔍`, `★`, `📄`, `🎤`) in UI copy or badges.
- **Don't** add `animate-pulse` status dots, dot-grid photo backdrops, fake OS window traffic lights, or `backdrop-blur` on modals.
- **Don't** put offset shadows on small skill pills, category stamps, or metadata tags.
- **Don't** use a 3-column SaaS pricing grid or floating "Most Popular" badge for freelance/institutional services.
- **Don't** introduce colors outside the defined token set or ship placeholder testimonials.

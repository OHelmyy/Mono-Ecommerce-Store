---
name: "MONO Editorial Commerce"
description: "An architectural, minimalist fashion and lifestyle e-commerce design system built on warm off-white, near-black, and vibrant lime accents."
---

## Overview

MONO is a contemporary independent fashion and lifestyle brand built around the ethos *"Everyday pieces. Distinctive living."* The design system balances editorial authority with effortless commercial clarity—combining oversized, expressive **Space Grotesk** typography and asymmetric gallery-like compositions with clean, disciplined **Inter** utility controls.

The aesthetic rejects generic e-commerce clutter, heavy drop shadows, and excessive rounding. Instead, it relies on generous warm off-white whitespace, crisp 1px hairlines, sharp near-black contrast, and surgical bursts of vibrant lime green to guide attention to primary actions and live commerce states.

## Colors

The palette is anchored by a warm editorial canvas (`#F4F1EB`), high-contrast near-black ink (`#171717`), and a signature vibrant lime accent (`#C5E86C`) reserved for key calls to action, active states, and promotional highlights.

- **Background (`#F4F1EB`):** Warm off-white primary canvas that softens editorial photography and reduces glare.
- **Surface (`#FFFFFF`):** Crisp pure white reserved for product cards, drawers, modals, and form inputs to create subtle tonal separation without shadows.
- **Primary (`#171717`):** Near-black ink used for primary typography, primary solid buttons, and structural borders.
- **Accent (`#C5E86C`):** Vibrant lime green used sparingly for featured CTAs, live cart badges, and editorial callouts, always paired with `#171717` text.
- **Secondary (`#DAD6CF`):** Warm architectural gray for 1px hairline dividers, subtle borders, and secondary surface fills.
- **Secondary Text (`#77736D`):** Muted warm stone for metadata, breadcrumbs, and supporting labels.

```yaml
colors:
  background: "#F4F1EB"
  on-background: "#171717"
  surface: "#FFFFFF"
  on-surface: "#171717"
  surface-container-low: "#FAF8F5"
  surface-container: "#EBE7E0"
  surface-container-high: "#E6E2DB"
  primary: "#171717"
  on-primary: "#FFFFFF"
  primary-hover: "#313030"
  accent: "#C5E86C"
  on-accent: "#171717"
  accent-hover: "#B1D35A"
  secondary: "#DAD6CF"
  on-secondary: "#171717"
  secondary-text: "#77736D"
  on-surface-muted: "#615E58"
  outline: "#DAD6CF"
  outline-strong: "#171717"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD5"
  on-error-container: "#410002"
  success: "#273500"
  on-success: "#FFFFFF"
  success-container: "#C5E86C"
  on-success-container: "#171717"
```

## Typography

MONO pairs **Space Grotesk** for geometric, editorial headlines and product titles with **Inter** for crisp, legible body copy, pricing, and interface controls.

- **Editorial Scale:** Display and headline levels use tight negative tracking (`-0.02em` to `-0.03em`) and compact line heights (`1.05`–`1.15`) to create confident, magazine-grade typographic blocks.
- **Tabular Numbers:** All prices, discounts, quantities, and order totals use `tabular-nums` for vertical alignment in grids, cart drawers, and checkout summaries.

```yaml
typography:
  display-xl:
    fontFamily: "Space Grotesk"
    fontSize: 72px
    fontWeight: 500
    lineHeight: 76px
    letterSpacing: -2px
  display-xl-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.8px
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 52px
    fontWeight: 500
    lineHeight: 56px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 42px
    letterSpacing: -0.75px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: -0.3px
  headline-sm:
    fontFamily: "Space Grotesk"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Space Grotesk"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.2px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.6px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.8px
```

## Layout & Spacing

MONO uses an architectural **12-column fluid grid** on desktop (`1440px` max container `1376px` with `32px` outer margins and `24px` column gutters), collapsing to **8 columns** on tablet (`768px`) and **4 columns** on mobile (`390px` with `16px` outer margins and `12px` gutters).

- **Asymmetric Editorial Rhythm:** Hero and promotional sections use asymmetric column splits (e.g., 7/5 or 8/4) with generous vertical breathing room (`64px`–`96px` between sections on desktop, `40px`–`48px` on mobile).
- **Hairline Grids:** Product collections and filter bars may sit inside clean `1px` `outline` (`#DAD6CF`) grids rather than floating in separate shadowed boxes.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 40px
  section-md: 64px
  section-lg: 96px
  page-margin-mobile: 16px
  page-margin-desktop: 32px
```

## Elevation & Depth

MONO is a **flat, hairline-defined** system. Elevation is never communicated through heavy drop shadows or frosted glass blurs.

- **Tonal Separation:** Depth comes from stepping between `#F4F1EB` (`background`) and `#FFFFFF` (`surface`) or `#FAF8F5` (`surface-container-low`).
- **Crisp 1px Hairlines:** Cards, drawers, inputs, and table rows use `1px solid #DAD6CF` (`border-outline`) for structure, shifting to `1px solid #171717` (`border-outline-strong`) on hover or focus.
- **Overlays:** Slide-out cart drawers, filter drawers, and modals sit over a clean `#171717/40` scrim without `backdrop-blur`.

## Shapes

Corner rounding is deliberately restrained to preserve an architectural, contemporary fashion sensibility.

- **Containers & Media:** Product cards, editorial photography frames, and inputs use `0px` (`none`) or `2px` (`sm`) corners.
- **Interactive Controls:** Buttons and badges use `2px` (`sm`) or `4px` (`DEFAULT`) corners, with pill (`9999px`) reserved strictly for small circular icon buttons, swatch dots, or quantity indicators.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, tactile, and understated—evoking the precision of a physical lookbook and tailored garment construction.

- **Hover & Focus:** Buttons, links, and product cards respond within `150ms` using `transform`, `opacity`, and color transitions. Product imagery scales subtly (`scale-[1.03]`) inside `overflow-hidden` frames on hover.
- **Drawers & Modals:** Slide-out cart and filter drawers enter over `280ms` with a decelerating cubic-bezier curve and exit cleanly over `200ms`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  image-zoom:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  drawer-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  drawer-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
```

## Voice & Content Strategy

MONO speaks with calm, confident editorial restraint—direct, modern, and free of hype or generic retail clichés.

- **Tone:** Minimalist, assured, tactile. Focus on material, silhouette, and everyday utility (e.g., *"Heavyweight organic cotton. Boxy architectural cut."*).
- **Capitalization:** Sentence case for product descriptions, body copy, and form labels; uppercase tracked `label-sm` (`0.8px` letter-spacing) for category eyebrows, breadcrumbs, and structural metadata.
- **Action Labels:** Clear, concise verbs (*"Explore Collection"*, *"Add to Bag"*, *"Proceed to Checkout"*, *"Save to Wishlist"*).
- **Currency & Numbers:** USD formatted with two decimals when cents are non-zero or clean whole dollars (`$145.00` or `$145`), always rendered with `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Drawer** → `@components/drawer.html` — `drawer-left`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

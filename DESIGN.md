---
name: Dadi Nur Ardhi
description: A frontend developer's portfolio drawn like a working drawing on stone paper.
colors:
  drafting-stone: "#dfdedb"
  stone-shade: "#d3d2ce"
  drawing-ink: "#26251e"
  graphite: "#5a5850"
  blueprint-blue: "#2456d6"
  blueprint-ink: "#ffffff"
  night-ink: "#26251e"
  night-surface: "#313029"
  night-chalk: "#dfdedb"
  night-graphite: "#9e9d99"
  sheet-white: "#fbfbfa"
  sheet-rule: "#e6e5e1"
  sky-ground: "#c6d3df"
  sky-surface: "#d6e0e9"
  sky-ink: "#25303a"
  sky-accent: "#3f6a92"
typography:
  display:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "clamp(38px, 3.24vw + 25.4px, 72px)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "clamp(30px, 1.72vw + 23.3px, 48px)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.01em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, Menlo, Consolas, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  sm: "8px"
  md: "12px"
  lg: "20px"
  btn: "8px"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-7: "48px"
  s-8: "64px"
  s-9: "96px"
  s-10: "128px"
components:
  button-primary:
    backgroundColor: "{colors.blueprint-blue}"
    textColor: "{colors.blueprint-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.btn}"
    padding: "0 24px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.drafting-stone}"
    textColor: "{colors.drawing-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.btn}"
    padding: "0 24px"
    height: "44px"
  nav-link:
    textColor: "{colors.drawing-ink}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "36px"
  card:
    backgroundColor: "{colors.stone-shade}"
    textColor: "{colors.drawing-ink}"
    rounded: "{rounded.lg}"
    padding: "32px"
  panel:
    rounded: "{rounded.md}"
  sheet:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.drawing-ink}"
    rounded: "{rounded.md}"
  code-sheet:
    backgroundColor: "{colors.night-ink}"
    textColor: "{colors.night-chalk}"
    typography: "{typography.mono}"
    rounded: "{rounded.md}"
  pill:
    textColor: "{colors.drawing-ink}"
    typography: "{typography.label}"
    rounded: "999px"
    padding: "0 12px"
    height: "32px"
---

# Design System: Dadi Nur Ardhi

## Overview

**Creative North Star: "The Working Drawing"**

The page reads like an engineer's drawing laid out on stone-grey paper: exact, labelled and quiet, with one blue line marking what matters. Every picture comes from the real work. The pictures are the Kode Bank Indonesia JSON, its rows and fields, a payout form that reads it, and diagrams of how Ayo Wrap and Gladcrew fit together. Nothing is a mock-up passing as a screenshot. The drawing shows the structure and the actual data.

The page is calm and plainly spoken. Sections run one or two screens tall on a fixed grid, alternating between the stone page and a slightly darker stone shade, so the rhythm comes from tone rather than from rules or boxes. Type is one grotesk at a medium weight with tight tracking for headings, and a monospace face appears wherever the content really is code or data. Motion is short and functional: words reveal on entry, the build section's steps pin while you scroll, and arrows nudge 3px on hover.

The page is built on a vanilla design kit (`public/assets/`) controlled by attributes on `<html>`: `data-type="software"`, `data-radius="soft"`, `data-ground="sky"`, `data-buttons="solid"`. Page-level tokens in `public/page.css` override the kit's palette and fonts.

**Key Characteristics:**
- Warm stone neutrals with a single blueprint-blue accent.
- Real data as imagery: JSON, codes, field labels, diagrams.
- Flat surfaces; depth comes from tone, never from shadow.
- One sans-serif family plus a monospace face, used only for data.
- Sections sized to the screen, on one 12-column grid.

## Colors

The palette is stone and ink, with one blueprint blue and one cool sky ground behind the stack.

### Primary
- **Blueprint Blue** (`blueprint-blue`): the page's one accent and its action color, used for the primary button, focus rings, the Ayo Wrap card in the hero collage, the highlighted empty field on the payout form, and numbers in data rows. White text on it (`blueprint-ink`).

### Secondary
- **Sky Ground** (`sky-ground`, `sky-surface`, `sky-ink`, `sky-accent`): the cool, lit ground behind the stack section's grain-gradient effect. It is used only inside that `[data-visual]` frame.

### Neutral
- **Drafting Stone** (`drafting-stone`): the page background (`--p-bg`), and the browser theme color.
- **Stone Shade** (`stone-shade`): alternate sections (`.ground-surface`) and card fill, one tonal step off the page.
- **Drawing Ink** (`drawing-ink`): headings and body text.
- **Graphite** (`graphite`): muted secondary text. Use it sparingly, because the reading floor is ink.
- **Sheet White** (`sheet-white`) with **Sheet Rule** (`sheet-rule`): the off-white "sheets" laid on the drawing (hero collage cards, the stack list), separated by 1px rules.
- **Night Ink / Night Surface / Night Chalk / Night Graphite**: the inverse ground (`.ground-inverse`) and the dark code sheet in the hero collage.

Hairlines are not separate tokens. They are mixed from the ink: `--line` is the ink at 11%, and `--line-strong` is the ink at 20%.

### Named Rules
**The One Blue Rule.** Blueprint Blue is the only saturated color on the page. It marks the action or the one datum that matters, and never decorates.

**The Ink Floor Rule.** Text people read is 16px or larger, set in Drawing Ink. Graphite is for labels and metadata, not for sentences.

## Typography

**Display Font:** Host Grotesk (with system-ui)
**Body Font:** Host Grotesk (with system-ui)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, Menlo, Consolas)

**Character:** A single contemporary grotesk carries everything, at weight 500 with tight negative tracking for headings. JetBrains Mono is the voice of the data itself: file names, codes, JSON.

### Hierarchy
- **Display** (500, 38→72px fluid, 1.04, -0.035em): the hero's h1 only.
- **Headline** (500, 30→48px fluid, 1.1, -0.035em): section h2s, balanced with `text-wrap: balance`.
- **Title** (500, 18px rising to 20px at 1024+, 1.3, -0.01em): card titles and list names, set in the text face rather than the display face.
- **Lead** (400, 18px rising to 20px at 1024+, 1.5): the hero paragraph and the email address in the close.
- **Body** (400, 16px, 1.55): running text, max about 62ch (`.measure`).
- **Label** (500, 13px, +0.01em): small metadata (a tool's side, a field label).
- **Mono** (400, 13–14px, 1.55–1.7): JSON, file paths, codes and counts.

The scale is fixed in `system.css` (`--t-label` … `--t-h1`). A page does not add sizes; the hero collage scales its text in container units with a 13px floor.

### Named Rules
**The Data Speaks Mono Rule.** Monospace is reserved for content that really is code or data: file names, keys, bank codes, BICs, counts. Prose is never set in mono.

## Layout

There is one container, 1280px wide (`--container`), with side gutters of 80px on desktop, 48px on tablet and 24px on phone, and a 12-column grid (`.grid`, `.span-N`) with a 24px gutter (12px on phone). Every section in `main` is exactly one or two screens tall (`--h: 1 | 2`, `--hm` on phone). It is padded `--padt` (120px, 96px on phone) above and `--padb` (72px, 48px on phone) below, with a fixed 72px header (56px on phone). Headings sit 48px above their content (`--head-gap`, 32px on phone).

Spacing follows a 4/8 scale from `s-1` (4px) to `s-10` (128px). Breakpoints are 640px (phone to tablet) and 1024px (tablet to desktop), with an extra small-laptop band from 1024 to 1279px. On a phone, button rows stack full width, the hero collage drops the code sheet (the full record appears one screen later), and the app frame shows only the open record.

### Named Rules
**The Screen Grid Rule.** Sections snap to whole screens. When content grows past its screen, the section grows (`height: auto; min-height`) rather than clipping the content.

## Elevation & Depth

The system is flat. Depth comes from tone: the page alternates Drafting Stone and Stone Shade grounds, and the sheets on top are separated from them by color (Sheet White, Night Ink) and 1px ink-mixed hairlines, not by shadow. Focus is shown with a 2px Blueprint Blue outline at a 2px offset.

Some legacy shadows remain in the incumbent code: the hero collage pieces (`0 1px 2px rgb(0 0 0 / .1), 0 22px 48px -22px rgb(0 0 0 / .35)`), the app frame (`--u-shadow`), and the kit card's 1px inner highlight. They are not part of the system. Do not copy them, and remove them when those components are next changed.

### Named Rules
**The Flat Drawing Rule.** No new `box-shadow` for elevation. To separate a surface, change its tone or add a 1px hairline (`--line` / `--line-strong`).

## Shapes

Corners are soft and drawn from one scale, set by `data-radius="soft"`: 8px (`sm`; nav hover areas and small controls), 12px (`md`; panels, sheets, the code sheet, UI fragments), and 20px (`lg`; cards and the stack's effect frame). Buttons use 8px (`btn`). Pills are fully round. Cards narrow to 18px on a phone. An inset panel's radius is the card radius minus its inset, so nested corners stay concentric.

## Components

### Buttons
Solid and plain (`data-buttons="solid"`), 44px tall.
- **Shape:** gently rounded (8px).
- **Primary:** Blueprint Blue fill, white 16px/500 label, 0 24px padding, followed by a drawn arrow (`.m-arrow`) whose stem grows and head moves 3px on hover.
- **Hover / Active:** the fill steps 14% toward the ink over 180ms on `cubic-bezier(.2, .8, .2, 1)`. On press it drops 1px and scales to 0.985. Under reduced motion only the color changes.
- **Secondary:** the ground's own color with a `--line-strong` border, never grey on grey. On a phone the secondary becomes an underlined text link.
- There is one primary action per screen: "Email me about a role". It also appears in the header and in a phone quick-action bar.

### Links
- **Text link (`.link`):** ink, weight 500, underlined at a 4px offset in `--line-strong`; the underline darkens to the ink on hover and an arrow nudges 3px. The 44px minimum tap height holds in the hero.

### Cards / Containers
- **Corner Style:** 20px (18px on a phone).
- **Background:** Stone Shade (`--card`), with a hairline border of the ink at 8%.
- **Internal Padding:** 32px on desktop, 28px on tablet, 20px on phone.
- **Open card (`.card--open`):** no box, just a title and text over a 12px-radius panel that holds a diagram or fragment.

### Sheets
The drawn pieces of real work.
- **Sheet:** Sheet White, Drawing Ink text, 1px Sheet Rule dividers between rows, numbers in mono Blueprint Blue.
- **Code sheet:** Night Ink with Night Chalk mono text and a tab bar for the file name.
- **App frame:** the kit's window and code fragments (`app/fragments.ts`) side by side. They hold real `all.json` rows and the `by-id/bca.json` record, and are edited as HTML strings.

### Navigation
- **Style:** a centred bar (`nav--centre`) with a ring mark and the name on the left, four 15px/500 section links in the middle, and the primary button on the right.
- **States:** no pill and no fill. A 2px line draws under the word from the left on hover and focus, and leaves to the right. The current page gets a fixed 2px bar.
- **Mobile:** a two-line menu toggle; the primary action moves to the phone's bottom quick-action bar.

### Diagrams
Tree and hub diagrams (`data-diagram`) explain the products that cannot be shown: Ayo Wrap as a tree, Gladcrew as a hub. They hold still at rest, with no color fades on scroll.

### Close
The footer is a statement: the name is set to fill its line (sized from its letter count), with the email address as lead text beside a copy button, and link groups on the page grid.

## Do's and Don'ts

### Do:
- **Do** build every picture from real data or structure: actual JSON rows, codes, field labels, diagrams.
- **Do** keep Blueprint Blue to the action and the one datum that matters on each screen.
- **Do** separate surfaces by tone (Drafting Stone, Stone Shade, Sheet White, Night Ink) and 1px ink-mixed hairlines.
- **Do** use the kit's tokens (`--s-*`, `--t-*`, `--r-*`) and classes before writing new CSS; put page-specific CSS in `public/page.css`.
- **Do** set code and data in JetBrains Mono, and everything else in Host Grotesk.

### Don't:
- **Don't** add `box-shadow` for elevation; the system is flat everywhere.
- **Don't** show or recreate Ayo Toko or Ayo Wrap screens; describe that work in words and diagrams.
- **Don't** introduce a second saturated hue outside the stack's sky ground.
- **Don't** set sentences in Graphite or below 16px.
- **Don't** add type sizes outside the `--t-*` scale.

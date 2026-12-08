---
name: "JAIST Degree Completion & Credit Ledger"
description: "Archival B5 study ledger and mineral-stamped curriculum workspace for JAIST graduate degree completion planning."
colors:
  seal-vermilion: "#b52f25"
  seal-vermilion-hover: "#99251c"
  seal-vermilion-ink: "#841f17"
  seal-vermilion-bg: "#fceeeb"
  seal-vermilion-border: "#e4a8a0"
  div-bsc-ink: "#1b4085"
  div-bsc-bg: "#ebf1fa"
  div-bsc-border: "#adc3e8"
  div-bsc-solid: "#234e9e"
  div-tech-ink: "#0e5a4a"
  div-tech-bg: "#e7f4f0"
  div-tech-border: "#9ed0c4"
  div-tech-solid: "#14705d"
  div-intr-ink: "#784409"
  div-intr-bg: "#fbf1e3"
  div-intr-border: "#e3be8c"
  div-intr-solid: "#9a590e"
  div-gla-ink: "#61297a"
  div-gla-bg: "#f5ecf9"
  div-gla-border: "#ceb0de"
  div-gla-solid: "#773494"
  div-ge-ink: "#0b5671"
  div-ge-bg: "#e7f3f8"
  div-ge-border: "#9ecbe0"
  div-ge-solid: "#116b8c"
  div-opt-ink: "#4d463d"
  div-opt-bg: "#efece6"
  div-opt-border: "#ccc4b7"
  div-opt-solid: "#635b50"
  state-done-ink: "#22543b"
  state-done-bg: "#eaf3ee"
  state-done-border: "#a6ccb7"
  state-warn-ink: "#754107"
  state-warn-bg: "#fdf2e2"
  state-warn-border: "#dfb880"
  state-danger-ink: "#8c1d16"
  state-danger-bg: "#fdeceb"
  state-danger-border: "#e29b95"
  bg-paper: "#faf7f0"
  bg-folio: "#f1ece1"
  bg-well: "#e9e2d3"
  bg-slip: "#fffefa"
  bg-slip-hover: "#fdfaf2"
  bg-sumi-bar: "#1f1c18"
  bg-sumi-elevated: "#2c2822"
  ink-primary: "#1f1c18"
  ink-secondary: "#4e453b"
  ink-muted: "#665b4e"
  ink-on-dark: "#f7f3ea"
  ink-on-dark-muted: "#cfc6b6"
  ink-on-seal: "#fffdf9"
  rule-hairline: "#d8cfc0"
  rule-strong: "#bfb3a0"
  rule-dark: "#3b352d"
typography:
  display:
    fontFamily: "'Public Sans Variable', 'Public Sans', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.96rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "'Public Sans Variable', 'Public Sans', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  title:
    fontFamily: "'Public Sans Variable', 'Public Sans', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0em"
  body:
    fontFamily: "'Public Sans Variable', 'Public Sans', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  label:
    fontFamily: "'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
    fontFeature: "'tnum' 1"
rounded:
  cell: "2px"
  badge: "3px"
  sm: "4px"
  md: "6px"
  lg: "8px"
spacing:
  xs: "0.22rem"
  sm: "0.35rem"
  md: "0.65rem"
  lg: "0.9rem"
  xl: "1rem"
components:
  button-primary:
    backgroundColor: "{colors.seal-vermilion}"
    textColor: "{colors.ink-on-seal}"
    rounded: "{rounded.sm}"
    padding: "0.34rem 0.68rem"
    height: "32px"
  button-primary-hover:
    backgroundColor: "{colors.seal-vermilion-hover}"
  button-secondary:
    backgroundColor: "{colors.bg-slip}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "0.34rem 0.68rem"
    height: "32px"
  button-secondary-hover:
    backgroundColor: "{colors.bg-folio}"
  button-danger:
    backgroundColor: "{colors.state-danger-bg}"
    textColor: "{colors.state-danger-ink}"
    rounded: "{rounded.sm}"
    padding: "0.34rem 0.68rem"
    height: "32px"
  button-topbar:
    backgroundColor: "{colors.bg-sumi-elevated}"
    textColor: "{colors.ink-on-dark}"
    rounded: "{rounded.sm}"
    padding: "0.24rem 0.48rem"
  button-topbar-primary:
    backgroundColor: "{colors.seal-vermilion}"
    textColor: "{colors.ink-on-seal}"
    rounded: "{rounded.sm}"
    padding: "0.24rem 0.48rem"
  input-ledger:
    backgroundColor: "{colors.bg-slip}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "0.34rem 0.55rem"
    height: "32px"
  input-search:
    backgroundColor: "{colors.bg-paper}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "0.32rem 0.55rem 0.32rem 1.85rem"
  chip-filter:
    backgroundColor: "{colors.bg-paper}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.sm}"
    padding: "0.18rem 0.45rem"
  chip-filter-active:
    backgroundColor: "{colors.bg-sumi-bar}"
    textColor: "{colors.ink-on-dark}"
    rounded: "{rounded.sm}"
    padding: "0.18rem 0.45rem"
  stamp-req:
    backgroundColor: "{colors.seal-vermilion-bg}"
    textColor: "{colors.seal-vermilion-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: "0.06rem 0.32rem"
  stamp-bsc:
    backgroundColor: "{colors.div-bsc-bg}"
    textColor: "{colors.div-bsc-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: "0.06rem 0.32rem"
  stamp-tech:
    backgroundColor: "{colors.div-tech-bg}"
    textColor: "{colors.div-tech-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: "0.06rem 0.32rem"
  stamp-intr:
    backgroundColor: "{colors.div-intr-bg}"
    textColor: "{colors.div-intr-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: "0.06rem 0.32rem"
  stamp-gla:
    backgroundColor: "{colors.div-gla-bg}"
    textColor: "{colors.div-gla-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: "0.06rem 0.32rem"
  stamp-ge:
    backgroundColor: "{colors.div-ge-bg}"
    textColor: "{colors.div-ge-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: "0.06rem 0.32rem"
  card-course-slip:
    backgroundColor: "{colors.bg-paper}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "0.16rem 0.3rem"
  card-course-slip-hover:
    backgroundColor: "{colors.bg-slip}"
  card-pane-sheet:
    backgroundColor: "{colors.bg-slip}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
  card-division-bucket:
    backgroundColor: "{colors.bg-paper}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
  banner-import-error:
    backgroundColor: "{colors.state-danger-bg}"
    textColor: "{colors.state-danger-ink}"
    padding: "0.5rem 1rem"
  nav-sumi-topbar:
    backgroundColor: "{colors.bg-sumi-bar}"
    textColor: "{colors.ink-on-dark}"
    padding: "0.45rem 1rem"
  nav-term-tab:
    backgroundColor: "{colors.bg-slip}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "0.34rem 0.58rem"
  nav-term-tab-active:
    backgroundColor: "{colors.bg-sumi-bar}"
    textColor: "{colors.ink-on-dark}"
---

# Design System: JAIST Degree Completion & Credit Ledger

## Overview

**Creative North Star: "The Risyu-Annai Study Ledger"**

Inspired by Japanese university curriculum handbooks (*risyu-annai*), archival B5 ruled stationery, and hanko registration stamps, this visual system treats academic degree planning as an exact, tactile desk ledger rather than a generic SaaS kanban board. Warm archival paper surfaces, crisp `1px` parchment rules, a `3px double` audit summary rule, and a sumi-ink registration header establish calm visual authority so graduate students can cross-examine dense term timetables against Appendix Table 1 & 2 graduation caps without eye strain.

Every chromatic accent behaves like mineral stamp ink pressed onto unbleached paper. Neutral surfaces stay quiet and high-contrast, reserving color strictly for course division seals (`Req A/B`, `Bsc`, `Tech`, `Intr`, `GLA`, `GE`, `Opt`), discrete 1-credit tally cells, and live validation alerts (schedule clashes, earned completions, inline import errors, and diagonally hatched cap overflow). The interface refuses floating SaaS cards with thick colored left-border stripes, oversized hero banners, and loose marketing whitespace in favor of dense, scannable tabular clarity.

**Key Characteristics:**
- Warm archival B5 paper hierarchy (`#faf7f0` desk canvas, `#f1ece1` folio headers, `#fffefa` course slips) anchored by a single-row `54px` sumi-ink command bar (`#1f1c18`) and a `3px double #bfb3a0` summary divider.
- Hanko-vermilion primary seal (`#b52f25`) paired with five mineral stamp ink families for elective divisions, always enclosed in four-sided `1px` tinted borders.
- High-density operate-mode typography pairing Public Sans (`15px` root) for academic prose with tabular JetBrains Mono strictly for course codes, room/time tags, and credit counters.
- Physical credit accounting through discrete `22px × 9px` 1-credit snap cells that fill with solid mineral ink when counted and `-45deg` diagonal amber hatching when overflowing division caps.
- Natural `min-height: 100vh` document flow with a sticky right-hand Appendix credit ledger (`position: sticky; top: 0.65rem`), single-day vertical period stacks on mobile (`≤ 768px`), `150ms` crisp ease-out transitions, and a `180ms` `stamp-settle` entrance when slotting courses.

## Colors

A warm archival paper-and-sumi foundation punctuated by hanko vermilion and five mineral stamp inks that encode JAIST curriculum divisions and live credit audit states at a glance.

### Primary
- **Hanko Vermilion** (`#b52f25`): Primary action buttons (`New Board`, `Create Board`, `Save Name`), the `28px` square `履修` brand seal in the top bar, keyboard `:focus-visible` outlines, paired-meeting timetable hover rings, active drop-zone borders, and filled `Req A` / `Req B` 1-credit cells.
- **Pressed Vermilion** (`#99251c`): Hover state for vermilion primary buttons and inset double-line framing (`inset 0 0 0 1px #99251c`) inside the `.hanko-mark` brand seal.
- **Cinnabar Stamp Ink** (`#841f17`), **Vermilion Wash** (`#fceeeb`), and **Vermilion Hairline** (`#e4a8a0`): Text, wash background (also used for `::selection` text highlight), and four-sided `1px` border triad for Required Course (`Req A` and `Req B`) division stamp badges.

### Secondary
- **Aizome Basic Indigo** (`#1b4085` ink, `#ebf1fa` wash, `#adc3e8` border, `#234e9e` solid cell): Encodes Basic (`Bsc`) courses (`≥ 6 cr` requirement), `Taking` (`in-progress`) status cycle badges, and standard text links.
- **Rokusho Technical Pine-Teal** (`#0e5a4a` ink, `#e7f4f0` wash, `#9ed0c4` border, `#14705d` solid cell): Encodes uncapped Technical (`Tech`) specialty courses and `ELIGIBLE` Year-1 Research Proposal gate stamps.
- **Ochre Introductory Stamp** (`#784409` ink, `#fbf1e3` wash, `#e3be8c` border, `#9a590e` solid cell): Encodes Introductory (`Intr`, `≤ 4 cr` cap) courses and `INCOMPLETE` Research Proposal gate stamps.
- **Mulberry Liberal Arts Stamp** (`#61297a` ink, `#f5ecf9` wash, `#ceb0de` border, `#773494` solid cell): Encodes Global Liberal Arts (`GLA`, `≤ 4 cr` cap) courses and filled credit unit cells.
- **Cerulean Global Education Stamp** (`#0b5671` ink, `#e7f3f8` wash, `#9ecbe0` border, `#116b8c` solid cell): Encodes Global Education (`GE`, `≤ 2 cr` cap) courses and filled credit unit cells.
- **Warm Slate Optional Stamp** (`#4d463d` ink, `#efece6` wash, `#ccc4b7` border, `#635b50` solid cell): Encodes non-counted Optional (`Opt`, `0` completion credits) courses without competing with counted divisions.

### Tertiary
- **Earned Sage** (`#22543b` ink, `#eaf3ee` wash, `#a6ccb7` border): Quiet stamped treatment for `Earned` (`completed`) course slips, satisfied metric pills, and passed Year-1 Research Proposal check chips.
- **Overflow Amber** (`#754107` ink, `#fdf2e2` wash, `#dfb880` border): Flags uncounted division cap overflow, above-10-credit term load warnings, and unsatisfied `Bsc` minimums.
- **Clash Crimson** (`#8c1d16` ink, `#fdeceb` wash, `#e29b95` border): Flags weekday/period schedule collisions, duplicate J/E base-code warnings, inline JSON `.import-error-banner` alerts, and destructive actions (`Delete Board`, remove-entry hover).

### Neutral
- **Archival B5 Paper** (`#faf7f0`): Root desk canvas, timetable headers, resting catalog slips inside matrix cells, single-day period groups, and division bucket interiors.
- **Desk Folio** (`#f1ece1`) and **Recessed Well** (`#e9e2d3`): Secondary structural bands including pane headers, inline configuration drawers, summary ribbons, segmented control tracks, single-day period headers, and Tutorial Period 3 columns.
- **Ivory Course Slip** (`#fffefa`) and **Warm Slip Hover** (`#fdfaf2`): Elevated sheet surface for primary workspace panes, hovered/enrolled course slips, slotted ledger entries, and form fields.
- **Sumi Registration Bar** (`#1f1c18`) and **Elevated Sumi** (`#2c2822`): Top application bar, active chronological term tabs, active division filter chips, and dark inline selector fields.
- **Sumi Ink Hierarchy** (`#1f1c18` primary, `#4e453b` secondary, `#665b4e` muted) and **Dark-Bar Parchment Ink** (`#f7f3ea` primary, `#cfc6b6` muted, `#fffdf9` on-vermilion seal): Calibrated foreground steps maintaining WCAG AA (`≥ 4.5:1`) contrast across paper, folio, and sumi surfaces.
- **Ruled Parchment Hairlines** (`#d8cfc0` hairline, `#bfb3a0` strong rule, `#3b352d` dark-bar rule): `1px` structural dividers and the `3px double #bfb3a0` summary ribbon rule that separate timetable cells, buckets, and controls without heavy drop shadows.

### Named Rules
**The Saturation-For-Stamps Rule.** Structural chrome, headers, and containers remain strictly in archival paper and sumi neutrals; chromatic hues appear exclusively on semantic division stamps, discrete 1-credit cells, primary hanko actions, and audit alerts.

**The Four-Sided Seal Rule.** Every stamp badge, course slip, and status pill uses an explicit four-sided `1px` border (`border: 1px solid ...`); never use `3px–4px` colored left-accent stripes on cards or rows.

**The Quiet Completion Rule.** Completed (`Earned`) courses step back into soft sage paper (`#eaf3ee` with `#a6ccb7` border) so remaining gaps, clashes, and cap overflows command primary visual attention.

## Typography

**Display Font:** Public Sans Variable (`'Public Sans Variable', 'Public Sans', -apple-system, BlinkMacSystemFont, sans-serif`)
**Body Font:** Public Sans Variable (`'Public Sans Variable', 'Public Sans', -apple-system, BlinkMacSystemFont, sans-serif`)
**Label/Mono Font:** JetBrains Mono Variable (`'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace`)

**Character:** Sober institutional clarity paired with crisp mechanical precision. Public Sans keeps multi-line English/Japanese course titles and curriculum rules effortless to scan at compact sizes, while JetBrains Mono locks course codes (`I239E`, `S101`), division stamps (`Bsc`, `Tech`), and credit ratios (`32 / 32 cr`) onto an unwavering tabular grid.

### Hierarchy
- **Display** (`700`, `0.95rem–0.96rem`, `1.15–1.2` line-height, `-0.015em` tracking): Top sumi ledger bar title (`.app-title`, `white-space: nowrap`) and workspace pane headers (`.pane-heading`).
- **Headline** (`700`, `0.80rem–0.82rem`, `1.3` line-height, `-0.01em` tracking): Appendix division bucket headings (`.bucket-heading`) and the Year-1 Research Proposal gate header.
- **Title** (`600`, `0.73rem–0.78rem`, `1.18–1.25` line-height): Dense matrix course slip titles (`.slip-title`, `0.73rem` at `1.18` line-height, clamped to 1 line in crowded matrix cells and 3 lines in list, sparse cells, or `.single-day-period-stack`) and slotted ledger entry titles (`.slotted-title`, `0.78rem`).
- **Body** (`400–500`, `15px` root / `0.72rem–0.82rem` dense controls, `1.45` line-height): Rule summaries, form inputs, timetable metadata bars, and empty-state guidance.
- **Label** (`700`, `0.72rem–0.75rem`, `1.25` line-height, `-0.02em` code tracking / `0.01em` stamp tracking, `font-variant-numeric: tabular-nums`): JetBrains Mono division stamp badges (`.stamp-badge`, `0.72rem`), course codes (`.slip-code`, `0.72rem`), language/credit tags (`.lang-tag`, `0.72rem`), credit tallies (`.metric-pill-value`, `.bucket-tally`, `.term-credit-chip`), and period timestamps (`.period-time-sub`, `0.72rem`).

### Named Rules
**The Tabular Credit Ledger Rule.** Every course code, credit tally, term load counter, and period timestamp must render in JetBrains Mono with `font-variant-numeric: tabular-nums` so numbers align vertically and never jitter as courses are added or removed.

**The Fixed-Scale Operate Rule.** Because this workspace is an operate-mode planning instrument rather than an editorial landing page, type uses a disciplined fixed `15px`-anchored `rem` scale (`0.69rem` to `0.96rem`) instead of fluid viewport `clamp()` headlines.

## Layout

The application runs in natural document flow inside `.ledger-app` (`min-height: 100vh; display: flex; flex-direction: column`) organized into horizontal ledger bands above an asymmetric two-pane workspace:
1. **Sumi Top Bar** (`.sumi-topbar`, `min-height: 54px`, `0.45rem 1rem` padding, `flex-wrap: nowrap` above `1280px`): Houses the `履修` hanko seal, board switcher, primary `New Board` button, degree configuration selectors (`Major`, `Track`, `Intake`, `Program`), and custom/JSON actions on a single desktop row. Collapsible inline configuration drawers (`.inline-drawer`, max-width `1640px`) and conditional `.import-error-banner` alerts unfold directly beneath when active.
2. **Degree Audit Summary Ribbon** (`.summary-ribbon`, `0.42rem 1rem` padding, max-width `1680px`, `border-bottom: 3px double #bfb3a0`): Separates the global degree audit strip (`Counted Total`, `Earned So Far`, `Counted Electives`, `Basic (Bsc ≥ 6)`, plus conditional `Uncounted Cap Overflow` and `Schedule Clashes` pills) from the workspace below with a classic double ledger rule.
3. **Two-Pane Study Desk** (`.workspace-grid`, max-width `1680px`, `0.65rem 1rem 1.25rem` padding, `1rem` column gap, `align-items: start`): Uses `grid-template-columns: minmax(0, 1.45fr) minmax(390px, 1fr)` (~59% left / ~41% right). On the left, the 5-day × 5-period JAIST timetable matrix (`min-width: 730px` with `38px` day column, `26.5%` morning period columns, `46px` vertical `writing-mode: vertical-rl` Tutorial Period 3 band, and `19%` afternoon period columns) expands naturally with the page, or switches to a full-width vertical `.single-day-period-stack` (`0.6rem 0.85rem 0.85rem` padding) when focusing a single weekday. On the right, `.ledger-drop-zone` (`CreditLedgerPane`) uses `position: sticky; top: 0.65rem` so the Appendix Table 1 & 2 credit slot buckets stay pinned beside the timetable during page scroll.

**Responsive Breakpoints:**
- **`≤ 1280px` (Topbar Wrap):** `.sumi-topbar`, `.topbar-controls`, and `.topbar-secondary-controls` switch from `flex-wrap: nowrap` to `wrap` so controls never clip on mid-width laptops.
- **`≤ 1160px` (Workspace Split Collapse):** `.workspace-grid` switches to a single `1fr` column (`0.5rem 0.75rem 1rem` padding) and reveals the `.mobile-pane-switcher` segmented tab bar (`Class Schedule` vs `Credit Slots`), hiding the inactive pane cleanly.
- **`≤ 960px` (Compact Sumi Topbar):** Hides `.app-subtitle` and collapses secondary degree configuration selectors behind a `Settings` toggle button that opens a full-width topbar row bordered by `1px solid #3b352d`.
- **`≤ 768px` (Mobile Single-Day Timetable Focus):** Defaults the weekday filter to a single focused day (`'Mon'`), rendering `.single-day-period-stack` (`Period 1`–`5` vertical groups plus a dashed `.period-stack-tutorial` callout) so mobile viewports read cleanly without horizontal table scrolling.

### Named Rules
**The Sticky-Ledger Document Flow Rule.** `.ledger-app` uses `min-height: 100vh` normal document flow rather than viewport-trapped `overflow: hidden` pane scrollbars, while `.ledger-drop-zone` pins at `position: sticky; top: 0.65rem` so Appendix credit slots remain continuously visible beside the full timetable.

## Elevation & Depth

Depth is achieved primarily through **tonal paper layering** and **`1px` / `3px double` ruled parchment lines**, reinforced by whisper-quiet warm sumi shadows only when a slip detaches from its ruled sheet. Interactive state changes transition over `120ms–150ms` using `--ease-ledger` (`cubic-bezier(0.22, 1, 0.36, 1)`), while newly slotted courses settle into their division bucket via a `180ms` `stamp-settle` keyframe entrance (`opacity: 0.82; translateY(-2px) scale(0.992)` → `1; translateY(0) scale(1)`). All motion collapses immediately to `0.01ms` under `prefers-reduced-motion: reduce`.

### Shadow Vocabulary
- **Resting Pane & Hovered Slip** (`box-shadow: 0 1px 3px rgba(31, 28, 24, 0.06), 0 1px 2px rgba(31, 28, 24, 0.04)`): Applied to `.pane-sheet` containers, enrolled course slips, and catalog slips on `:hover` to separate ivory paper (`#fffefa`) from archival desk paper (`#faf7f0`).
- **Active Segmented Pill** (`box-shadow: 0 1px 2px rgba(31, 28, 24, 0.08)`): Lifts the active segment button inside `.segmented-group` tracks.
- **Elevated Drag Lift** (`box-shadow: 0 8px 20px rgba(31, 28, 24, 0.12), 0 2px 6px rgba(31, 28, 24, 0.08)`): Reserved token (`--shadow-lift`) for elevated floating or dragged sheet states, tinted with warm sumi (`rgb(31, 28, 24)`) rather than cold black.
- **Hanko Seal & Vermilion Target Rings** (`inset 0 0 0 1px #99251c` inner hanko seal frame; `0 0 0 1px #b52f25` paired-meeting slip & targeted division bucket ring; `inset 0 0 0 2px #b52f25` active ledger drop-zone border): Crisp ink hairlines used for seal framing and drag-and-drop targeting without fuzzy glow blur.

### Named Rules
**The Ruled-Sheet Hierarchy Rule.** Separate adjacent zones with a tonal step (`#faf7f0` ↔ `#f1ece1` ↔ `#fffefa`) and a `1px` parchment hairline (`#d8cfc0`) or `3px double #bfb3a0` ledger divider before reaching for drop shadows.

**The Warm-Sumi Shadow Rule.** Any shadow must derive from sumi ink (`rgba(31, 28, 24, ...)`) at low alpha (`0.04–0.12`); never use pure neutral black (`rgba(0, 0, 0, >0.15)`) or colored neon glows.

## Shapes

Corner geometry mimics trimmed Japanese index slips and rubber hanko stamps: crisp, tight, and rectilinear without ever feeling sharp or sterile. Pill radii (`9999px`) and oversized card corners (`≥ 12px`) are excluded across the entire workspace.

- **Credit Unit Cells (`2px`):** Discrete `22px × 9px` 1-credit tally blocks (`.credit-unit-cell`) inside division buckets.
- **Stamps & Micro-Controls (`3px`):** Mineral division badges (`.stamp-badge`), language/credit tags (`.lang-tag`), segmented toggle buttons (`.seg-btn`), status cycle buttons, term jump pills, term credit chips, and `21px × 21px` square slip action buttons.
- **Standard Slips, Fields & Buttons (`4px`, `--radius-sm`):** Course slips, division buckets, single-day period groups, metric pills, roadmap term tabs, inputs, selects, buttons, and the `28px × 28px` square `履修` hanko brand seal.
- **Primary Pane Sheets (`6px`, `--radius-md`):** Outer `.pane-sheet` frames for the left timetable catalog and right credit ledger (`--radius-lg: 8px` is the strict upper ceiling in the token scale).
- **Functional Surface Patterns:** The audit summary ribbon closes with `3px double #bfb3a0`. Empty credit slot prompts and `.period-stack-tutorial` callouts use `1px dashed #bfb3a0`. Overflowing credit cells (`repeating-linear-gradient(-45deg, #fdf2e2 0 3px, #e5be86 3px 6px)`) and overflowing slotted rows (`repeating-linear-gradient(-45deg, #fffdf9 0 8px, #fdf3e4 8px 16px)`) use diagonal `-45deg` hatching so uncounted credits are unmistakable even without relying on color alone.

### Named Rules
**The Hatched Overflow Rule.** Credits that exceed an Appendix Table 2 division cap (`GE > 2`, `GLA > 4`, `Intr > 4`) must always display `-45deg` diagonal amber hatching on both the 1-credit unit cell and the slotted course row so students never confuse raw enrolled credits with graduation-counted credits.

## Components

### Buttons
Tactile, compact stationery controls sized to a `32px` minimum height in drawers and tighter inline heights inside dense toolbars.
- **Shape:** Tight `4px` radius (`--radius-sm`) for standalone buttons; `3px` radius for nested micro-buttons (`21px × 21px` `.slip-action-btn` and `.seg-btn`).
- **Primary (`.ledger-btn-vermilion`, `.topbar-btn-primary`):** Hanko Vermilion fill (`#b52f25`), warm seal-white label (`#fffdf9`), `1px` vermilion border (`#b52f25` on paper, `#e4a8a0` on sumi bar), `600` weight, `0.34rem 0.68rem` padding (`0.24rem 0.48rem` at `0.78rem` font-size in top bar).
- **Secondary (`.ledger-btn`):** Ivory slip fill (`#fffefa`), sumi ink text (`#1f1c18`), `1px solid #bfb3a0` border; shifts to desk-folio (`#f1ece1`) with `#665b4e` border on `:hover`.
- **Topbar Dark Control (`.topbar-btn`):** Elevated sumi fill (`#2c2822`), parchment text (`#f7f3ea`), `1px solid #3b352d` border, `0.24rem 0.48rem` padding; shifts to `#3a342c` with `#63594b` border on `:hover`.
- **Danger (`.ledger-btn-danger`):** Soft crimson wash (`#fdeceb`) with `#8c1d16` ink and `1px solid #e29b95` border; deepens to `#e29b95` on `:hover`.
- **Hover / Focus:** `150ms cubic-bezier(0.22, 1, 0.36, 1)` background and border transitions; keyboard `:focus-visible` renders a `2px solid #b52f25` outline at `2px` offset across all interactive elements.

### Chips
Compact mineral-stamped labels and audit counters built for rapid visual filtering.
- **Mineral Division Stamp Badges (`.stamp-badge`):** `3px` radius, `0.06rem 0.32rem` padding, JetBrains Mono `0.72rem` bold (`700`), paired with each division's dedicated ink, light wash, and `1px` tinted border (`ReqA/ReqB` vermilion, `Bsc` indigo, `Tech` pine-teal, `Intr` ochre, `GLA` mulberry, `GE` cerulean, `Opt` warm slate).
- **Division Filter Chips (`.div-filter-chip`):** `4px` radius, `0.18rem 0.45rem` padding, `1px solid #d8cfc0` on `#faf7f0`, embedding the live `.stamp-badge` alongside a monospace course count (`(14)`). Active filter state flips to solid sumi (`#1f1c18`) with parchment text (`#f7f3ea`).
- **Audit Metric Pills (`.metric-pill`):** `4px` radius on `#fffefa` with `1px solid #d8cfc0`, pairing a Public Sans `500` label (`#4e453b`) with a tabular JetBrains Mono `700` counter; semantic variants tint the entire pill for `ok` (Earned Sage), `warn` (Overflow Amber), or `danger` (Clash Crimson).

### Cards / Containers
Ruled paper slips, period stacks, inline alert banners, and division buckets engineered for drag-and-drop curriculum slotting.
- **Draggable Course Slips (`.course-slip`):** `4px` radius, `0.16rem 0.3rem` compact padding, `1px solid #d8cfc0` over `#faf7f0` (`cursor: grab`). Top row aligns the `0.72rem` division `.stamp-badge`, monospace `.slip-code`, `.lang-tag` (`E·2cr` at `0.72rem`, `0.02rem 0.22rem` padding), and `21px` `+`/`✓` action button; middle line holds the `0.73rem` `.slip-title` (`1.18` line-height, 1-line clamped in dense matrix cells and 3-line clamped in list, sparse cells, or `.single-day-period-stack`); bottom row shows `0.72rem` room/dates and cross-term enrollment or clash flags.
  - *States:* `:hover` lifts onto `#fffefa` with `#bfb3a0` border and `--shadow-slip`; paired Mon/Wed or Tue/Thu hover (`.course-slip-paired-hover`) outlines both meeting cells in `#b52f25` on `#fff9f6`; enrolled in active term (`.course-slip-enrolled`) uses a crisp `1px solid #1f1c18` border; completed (`.course-slip-completed`) shifts to Earned Sage (`#eaf3ee`); period collision (`.course-slip-clash`) shifts to Clash Crimson (`#fdeceb`).
- **Single-Day Period Stack (`.single-day-period-stack`):** Full-width vertical weekday view (`0.6rem 0.85rem 0.85rem` padding, `0.6rem` gap) composed of `.period-stack-group` cards (`4px` radius, `#f1ece1` header band over `#fffefa` card stack) and a `1px dashed #bfb3a0` `.period-stack-tutorial` callout for Period 3.
- **Inline Import Error Banner (`.import-error-banner`):** Full-width alert strip (`#fdeceb` background, `#8c1d16` text, `1px solid #e29b95` bottom rule, `0.5rem 1rem` padding, `0.82rem` `600` message) surfacing JSON backup validation errors without modal dialogs.
- **Workspace Pane Sheets (`.pane-sheet`):** `6px` radius, `#fffefa` background, `1px solid #d8cfc0` border, `--shadow-slip`, topped by a `#f1ece1` `.pane-header` (`0.65rem 0.9rem` padding).
- **Division Slot Buckets (`.division-bucket`):** `4px` radius, `#faf7f0` body with `#f1ece1` header band, highlighting with a `1px` vermilion border and ring (`0 0 0 1px #b52f25`) whenever a matching catalog course is hovered or dragged over it.

### Inputs / Fields
Crisp stationery form controls in light drawers and dark topbar clusters.
- **Ledger Inputs & Selects (`.ledger-input`, `.ledger-select`):** `#fffefa` background, `#1f1c18` text, `1px solid #bfb3a0` border, `4px` radius, `32px` min-height, `0.34rem 0.55rem` padding, `#665b4e` placeholder ink, and vermilion text caret (`caret-color: #b52f25`).
- **Catalog Search Box (`.search-input`):** `#faf7f0` paper fill with a left-inset `14px` search icon (`#665b4e`) and `1.85rem` left padding so query text feels written directly onto the filter bar.
- **Sumi Dark-Field Selects (`.dark-field`):** Inline labeled container (`#2c2822` fill, `1px solid #3b352d`, `4px` radius, `0.2rem 0.38rem` padding) pairing a muted `0.72rem` label (`#cfc6b6`) with a bold `0.78rem` transparent native `<select>` (`#f7f3ea`, `max-width: 165px`).

### Navigation
- **Sumi Top Ledger Bar (`.sumi-topbar`):** Single-row `min-height: 54px` `#1f1c18` header (`0.45rem 1rem` padding) anchored on the left by the `28px × 28px` vermilion `履修` `.hanko-mark` (`#b52f25` with `1px solid #e4a8a0` outer border, `inset 0 0 0 1px #99251c` inner frame, and JetBrains Mono `700` characters) and on the right by board/curriculum controls.
- **Chronological Term Roadmap Strip (`.roadmap-strip`):** Horizontal strip of `.term-tab` buttons (`min-width: 106px`, `4px` radius, `0.34rem 0.58rem` padding) showing `Yr1 · 2-2`, a live `0.72rem` monospace credit/clash chip (`.term-credit-chip`), and month span (`Dec–Feb`). Active term tab inverts to sumi (`#1f1c18`) with parchment text (`#f7f3ea`).
- **Segmented Toggle Groups (`.segmented-group`) & Mobile Pane Switcher (`.mobile-pane-switcher`):** Desk-folio (`#f1ece1`) containers housing `2px`-inset toggles (`Timetable` vs `List`, weekday focus filters, language filters) on desktop and full-width `Class Schedule` / `Credit Slots` tab buttons below `1160px`.

### Credit Unit Cells & Slotted Ledger Rows
The signature accounting primitive of the sticky right-hand Appendix Table 1 & 2 pane.
- **Discrete 1-Credit Cells (`.credit-unit-cell`):** `22px × 9px` horizontal rectangles (`2px` radius, `1px solid #bfb3a0` on `#fffefa` when empty) rendered one per required or capped credit slot. Counted credits fill solidly with their division's mineral stamp ink (`#b52f25` Req A/B, `#234e9e` Bsc, `#14705d` Tech, `#9a590e` Intr, `#773494` GLA, `#116b8c` GE); any credit beyond a division cap appends an extra cell rendered with `-45deg` amber diagonal hatching and `#754107` border.
- **Slotted Entry Rows (`.slotted-entry-row`):** Compact `4px`-radius rows (`0.38rem 0.5rem` padding) that settle into place via a `180ms` `stamp-settle` animation, displaying the `0.72rem` monospace course code, single-line truncated title (`0.78rem`), counted-vs-raw credit ratio (`2/4cr` when partially capped), clickable `0.72rem` `.term-jump-pill` (`Dec–Feb`), clickable `.status-cycle-btn` (`Planned` → `Taking` → `Earned`), and inline `×` remove button, plus a second warning line whenever period clashes or cap overflows occur.

## Do's and Don'ts

### Do:
- **Do** layer surfaces through the archival paper ramp (`#faf7f0` paper → `#f1ece1` folio → `#fffefa` slip) separated by `1px` parchment hairlines (`#d8cfc0` and `#bfb3a0`) and the `3px double #bfb3a0` audit summary rule.
- **Do** set every course code, `0.72rem` division stamp badge, credit counter, and time range in JetBrains Mono with `font-variant-numeric: tabular-nums`.
- **Do** enclose every mineral division stamp (`0.06rem 0.32rem` padding, `3px` radius), course slip (`0.16rem 0.3rem` padding, `4px` radius), and audit pill in a complete four-sided `1px` border.
- **Do** distinguish graduation-counted credits from uncounted cap overflow using `-45deg` diagonal amber hatching (`repeating-linear-gradient`) alongside explicit `counted / raw cr` ratios.
- **Do** keep `.ledger-app` in `min-height: 100vh` normal document flow with `position: sticky; top: 0.65rem` on `.ledger-drop-zone` and `.single-day-period-stack` on mobile (`≤ 768px`), preserving `2px solid #b52f25` `:focus-visible` outlines and one-click `+`/`✓` actions alongside drag-and-drop.

### Don't:
- **Don't** apply `3px–4px` colored left-border stripes (`border-left`) to course cards, slotted rows, or warning callouts.
- **Don't** use generic SaaS pill radii (`9999px`), oversized card corners (`> 8px`), glassmorphism (`backdrop-filter`), or cool slate-blue neutral grays.
- **Don't** flood large container backgrounds with saturated division colors; keep saturation confined to small mineral stamps, `22px × 9px` credit unit cells, and primary hanko buttons.
- **Don't** merge raw enrolled credits and Appendix Table 2 counted credits into a single undifferentiated progress bar.
- **Don't** lock `.ledger-app` to `height: 100vh; overflow: hidden` or trap the timetable and credit ledger inside nested vertical pane scrollbars.

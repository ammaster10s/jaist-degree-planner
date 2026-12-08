---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# JAIST Degree Completion Planner — Workspace Surface Brief

## Scope and Mode

- Primary target: `src/App.tsx`
- Visitor mode: `operate`
- Audience & task: JAIST Ishikawa Campus graduate students (defaulting to October 2026 intake, Information Science Master's Thesis track) creating named degree boards, filtering official 2026–2027 term timetables, and dragging division-badged courses into Appendix Table 1 & 2 credit slots without period clashes or unnoticed cap overflow.

## Direction contract

THESIS: Unify JAIST's official term timetables and Appendix Table 1 & 2 credit rules into one Japanese academic study ledger, refusing generic SaaS kanban columns that hide division caps and schedule clashes.

OWN-WORLD: Warm archival B5 ledger paper (`#FAF7F0`) and darker desk-folio panels (`#F1ECE1`) framed by 1px ruled parchment hairlines (`#D8CFC0`), sumi-ink typography (`#1F1C18` in Public Sans with JetBrains Mono strictly for course codes and tabular credit figures), hanko-vermilion primary/required seals (`#B8332A`), and five mineral stamp inks for elective divisions (`Bsc` Indigo, `Tech` Pine-Teal, `Intr` Ochre, `GLA` Mulberry, `GE` Cerulean) using full 1px tinted borders and soft-blurred elevation.

STORY: The student sees every course in the active term already stamped with its division for their major, drags or clicks courses into requirement slots or term cells, immediately distinguishes counted completion credits from hatched cap-overflow credits (`GE ≤ 2`, `GLA ≤ 4`, `Intr ≤ 4`), spots Mon–Fri period clashes or J/E duplicate codes, tracks Year-1 Research Proposal readiness, and saves multiple boards locally.

FIRST VIEWPORT: Top sumi-ink ledger bar (`56px`) holding the board switcher, major/track/intake selectors, live counted-credit tally (`0–32+ cr`), Research Proposal gate chip, and New Board / Export controls; below, a two-pane desktop workspace pairing the Term & Monthly Timetable Catalog (left, `58%`, opened on Term 2-2 Dec–Feb with weekday×period grid and searchable list toggle) against the Appendix Table 1 & 2 Credit Slot Ledger (right, `42%`, discrete 1-cr/2-cr snap slots plus hatched overflow trays).

FORM: Risyu-Annai Study Ledger (candidate 1 of 7 on grounded list, chosen as Impeccable's Pick; `seed:006b1795b730ae52`), incorporating three challenger raises: quiet stamped treatment for completed courses, 1px hairline rule discipline reserving saturation for semantic stamps, and strict tabular-numeral alignment across all credit counters.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

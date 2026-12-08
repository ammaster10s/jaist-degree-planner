# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + TypeScript + Vite (client-side web app in `/Users/ammaster10/Documents/Ideas/jaist-degree-planner` with `localStorage` auto-save and JSON import/export)

## Users

JAIST (Japan Advanced Institute of Science and Technology) Ishikawa Campus graduate students—specifically defaulting to an October 2026 Information Science (IS) Master's Thesis student—planning term-by-term course registration and tracking degree completion credits without cross-referencing separate PDF guides and raw timetable grids.

## Product Purpose

Eliminate back-and-forth lookup between the JAIST Degree Completion Guide (`risyu-annai_2026_e.pdf`) and individual term timetable PDFs by unifying every 2026–2027 course's degree-specific division badge (`GE`, `GLA`, `Intr`, `Bsc`, `Tech`, `Opt`, `Req A/B`), monthly/term schedule slot, room, language, and Appendix Table 1 & 2 credit rules on interactive drag-and-drop planning boards.

## Positioning

Official 2026–2027 JAIST curriculum-aware multi-board planner that dynamically recalculates course divisions when switching degree areas (IS / KS / MS), enforces Appendix Table 1 & 2 credit caps (`GE ≤ 2`, `GLA ≤ 4`, `Intr ≤ 4`, `Bsc ≥ 6`, `Tech` uncapped) separately from raw enrolled credits, flags timetable period clashes (`Mon/Wed`, `Tue/Thu`, `Fri`, irregular slots) and duplicate J/E course codes (e.g. `I233` vs `I233E`), and tracks the Year-1 Research Proposal milestone gate.

## Operating Context

Used before and during each JAIST term's Gakumu System course registration window (such as Term 2-2 starting December 9, 2026, followed by Winter Intensive, Term 1-1, Term 1-2, Summer Intensive, and Year 2 terms) on a laptop or desktop browser alongside syllabi and supervisor consultations.

## Capabilities and Constraints

- Pre-loaded with the complete 2026–2027 Ishikawa Campus course catalog and official timetables (`Term 1-1`, `Term 1-2`, `Summer Intensive`, `Term 2-1`, `Term 2-2`, `Winter Intensive`) parsed from `risyu-annai_2026_e.pdf` and JAIST's official class schedule PDFs (`R081ae`–`R084ae`, `shuchuR8_E_v3`, `nitteiR8_E_v1`).
- Multi-board management: create, rename, duplicate, switch, and export/import named degree-planning boards (defaulting to October 2026 intake, Information Science, Master's Thesis Project 32+ credits, with instant per-board configuration for April/October intake, IS/KS/MS major, Master's Thesis / Research Project / 5D Survey / Doctoral, and optional 5D or JAIST×Human sub-track checks).
- Drag-and-drop (plus one-click keyboard/accessible add/move) between the monthly/term timetable & course catalog and the Appendix Table 1 & 2 credit requirement slots, with `Planned` vs `Completed` status per course and custom/transfer/partner-university course entry (e.g., Global Communication or Kanazawa University exchange credits).
- Live rule validation: Appendix Table 2 overflow accounting (showing counted vs overflow credits), 10-credit/term recommended cap indicator (excluding Required A/B and Summer/Winter intensives), period overlap detection within the same academic term instance, duplicate base-code detection across J/E offerings, and Year-1 Research Proposal eligibility (`S101` + `S102` + `≥ 6 cr Bsc` + `≥ 10 cr` non-Req-B/non-Opt by end of September for October intake or end of March for April intake).

## Evidence on Hand

- Official JAIST 2026–2027 Degree Completion Guide: `https://www.jaist.ac.jp/education/data/risyu-annai_2026_e.pdf`
- Official JAIST 2026–2027 Ishikawa Class Schedule PDFs: `R081ae_260519.pdf` (Term 1-1), `R082ae_260608.pdf` (Term 1-2), `R083ae_261015.pdf` (Term 2-1), `R084ae_261104.pdf` (Term 2-2), `shuchuR8_E_v3.pdf` & `nitteiR8_E_v1.pdf` (Summer Intensive), `timetable2026e.pdf` (Examination timetable).
- User-provided reference screenshots of Appendix Table 1 & 2 credit rules and the Term 2-2 timetable PDF.

## Product Principles

1. **Zero back-and-forth**: Every course card always carries its exact division badge for the active degree, credit value, language, term/months, period slot, and room right where the user is deciding.
2. **Counted credits over raw sums**: Distinguish effective completion credits from capped overflow (`GE > 2`, `GLA > 4`, `Intr > 4`, `Opt = 0`) so a student never mistakenly thinks 32 raw credits satisfies graduation when 4 of them overflowed a cap.
3. **Timetable truth**: Prevent impossible schedules by tying every planned course to a concrete semester/term instance and flagging period collisions or J/E duplicate codes immediately.
4. **Effortless multi-plan memory**: Persist multiple boards locally with Completed vs Planned markers so the student can revisit their roadmap every term through graduation without forgetting why a course was chosen.

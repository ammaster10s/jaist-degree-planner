# JAIST Degree Completion & Credit Ledger (2026–2027)

An interactive drag-and-drop course & credit planner for **JAIST (Japan Advanced Institute of Science and Technology)** Ishikawa Campus graduate students, built directly from the official 2026–2027 Degree Completion Guide (`risyu-annai_2026_e.pdf`) and official term timetables.

**Live App:** https://ammaster10s.github.io/jaist-degree-planner/

## Features

- **Complete 2026–2027 Ishikawa Campus Catalog (196 offerings):** Covers `Term 1-1`, `Term 1-2`, `Summer Intensive`, `Term 2-1`, `Term 2-2`, `Winter Intensive`, Required Research courses, and optional alternate-year (`*`) listings with room assignments, instructors, languages (`E`, `J`, `EJ`), and `Mon–Fri × Period 1–5` meeting slots.
- **Instant Degree-Specific Division Stamps:** Switch between **Information Science (IS)**, **Knowledge Science (KS)**, and **Materials Science (MS)** and watch every course card immediately update its division stamp (`Req A`, `Req B`, `Bsc`, `Tech`, `Intr`, `GLA`, `GE`, `Opt`).
- **Appendix Table 1 & 2 Credit-Cap Enforcement:** Drag courses (or click `+`) into discrete 1-credit cells. Separates **counted completion credits** from **hatched cap-overflow credits** (`GE ≤ 2`, `GLA ≤ 4`, `Intr ≤ 4`, `Bsc ≥ 6`, `Tech` uncapped) across Master's Thesis (`32+ cr`), Research Project (`32+ cr`), and 5D Doctoral Survey (`34+ cr`) tracks.
- **Timetable Clash & Duplicate Detection:** Highlights paired weekly slots on hover, catches period overlaps (including 2-term spanning courses like `I466`, `I466S`, `I486S`), prevents double-counting Japanese/English equivalents (e.g. `I239` & `I239E`), and flags the `10 cr/term` registration guideline.
- **JAIST×Human Course Safeguard:** Automatically hides/locks the 9 practice courses restricted exclusively to JAIST×Human students (`I242EJ`, `I494`, `I495`, `I497`, `I499`, `I662E`, `I663E`, `I665E`, `I666E`) unless you select the `JAIST×Human` program track.
- **Year-1 Research Proposal Gate & Multi-Board Memory:** Tracks `S101 + S102`, `Yr 1 Bsc ≥ 6 cr`, and `Yr 1 Electives ≥ 10 cr` for both October and April intakes. Supports multiple named boards, `Planned → Taking → Earned` status cycling, custom GE/transfer/exchange courses, automatic browser `localStorage` persistence, and JSON backup Export/Import.

## Run Locally (with Automatic Disk Save)

```bash
npm install
npm run dev
```

Open **`http://localhost:5175/`**. When running locally, all board edits automatically save to both browser `localStorage` and `data/boards.json` on disk (gitignored so your personal plan stays private).

## Disclaimer

Course metadata and credit rules are extracted from JAIST's official [2026–2027 Degree Completion Guide (PDF)](https://www.jaist.ac.jp/education/data/risyu-annai_2026_e.pdf) and Ishikawa Campus Class Schedules. Always confirm final course registration and degree requirements with your supervisor and the **Gakumu System**.

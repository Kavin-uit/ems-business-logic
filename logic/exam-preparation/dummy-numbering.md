# Dummy Numbering (EP-14)

Menu: Exam Preparation · Dev screen: `apps/client/src/features/dummy-numbering`, `apps/server/src/dummy-numbering` · Automation: `tests/exam-preparation/13-dummy-numbering.spec.ts`

## Purpose
Gives every answer script of a paper a dummy (fictitious) number that replaces the register number, so the valuer
cannot tell whose script they mark. Groups the scripts into covers and bundles (B.R.No.) for the valuation camp.
Only the COE office holds the key from dummy number back to register number.

## Who uses it
- **COE office (confidential section)**: numbers each paper after its attendance is taken, prints the foil / counter
  foil, cover and bundle sheets, keeps the key sealed until marks are entered.

## Before you start
- The paper's attendance is entered (EP-13); absentees are known.
- Exam Settings hold the answer scripts per cover and whether numbers are shuffled automatically.

## What it keeps
For each cycle and Q.P. code: each present student's dummy number, the paper's number range (from / to), and its
bundle reference number (B.R.No.).

## Rules
- **EP-14-R1** [DRAFT] Dummy numbers are given per question paper (Q.P. code), to students registered for it who were
  present.
- **EP-14-R1a** [CONFIRMED 2026-12-23] Absentees get no dummy number; their AB comes from the attendance sheet
  (EP-13-R5), not from valuation.
- **EP-14-R2** [DRAFT] A dummy number is unique in the whole cycle: no two scripts of any papers share one. A range that
  overlaps another paper's numbers is refused ("Choose a different starting number").
- **EP-14-R3** [DRAFT] Numbers run from a starting number, one per script. Ordered: in register number order. Random:
  the same numbers shuffled. Sequence: runs of ten consecutive numbers given to groups of ten students, the runs in
  random order (needs at least two full runs).
- **EP-14-R4** [DRAFT] Scripts are grouped into covers of the set size (e.g. 25 per cover), by consecutive dummy
  numbers.
- **EP-14-R5** [DRAFT] Each paper has a B.R.No.: `BR<yy><OS|ES|SP><nnn>` (odd end exam, even end exam,
  supplementary), numbered in exam order (date, session, Q.P. code). A saved B.R.No. never changes.
- **EP-14-R6** [DRAFT] Theory marks are entered by dummy number (Theory Mark Entry); the key back to the register
  number is used only after valuation.
- **EP-14-R7** [DRAFT] Written papers are listed by date; labs, projects and viva keep a Q.P. code and are listed
  after them, undated.

## Real-time scenarios
- **Paper of 120 present students, cover size 25**: five covers (25, 25, 25, 25, 20), one bundle with one B.R.No.
- **Attendance corrected after numbering** (a student marked absent was in fact present): the paper must be
  re-numbered, or the student given the next free number, before the bundle goes to valuation.
- **Two papers numbered from the same start**: refused; the second paper starts after the first's last number.
- **Supplementary exam with one candidate**: one number, one cover, B.R.No. `BR26SP001`.

## Open questions for the owner
- **EP-14-Q1** Are labs, projects and viva dummy-numbered at all, or marked only by register number?
- **EP-14-Q2** Is a dummy number unique per cycle, or per paper (some colleges restart at 1 for each paper)?

## Known app gaps
- **An absentee's result can never become AB** (seen 2026-12-23, app 5d09268): a student marked absent gets no dummy
  number, so no theory mark sheet holds them; Final Mark Review only finalizes results that have marks; Individual
  Mark Entry refuses results that are not finalized. The absentee is left with no result at all.
- Labs, projects and viva are offered for numbering although their marks are entered by register number (Practical
  Mark Entry): to be confirmed by the owner.
- (2026-12-26) The paper list shows "(+1)" after a subject, as if another subject shared the question paper. It is only
  the same subject of a batch that is not writing it (see the known app gaps of EP-07); the student counts are right.
  The printed sheet then names the subject code twice (dev code).

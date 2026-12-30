# Exam Settings (SU-13)

Menu: Setup · Dev screen: `apps/client/src/features/settings/ExamSettingsPage.tsx`, `apps/server/src/settings` · Automation: `tests/setup/12-exam-settings.spec.ts`

## Purpose
Exam Settings holds the exam cycles of the college (each session such as NOV/DEC 2022 or APR/MAY 2026) and says which
one is current, plus the rules every exam module follows: registration, timetable order, decimal places, processing
options, the wording of appointment letters and the letters printed for absent, re-appear and withheld.

## Who uses it
- **COE office**: adds each session's cycle before the session starts, makes it current, and keeps the exam rules.

## Before you start
- Nothing; but the cycle must exist before any Exam Preparation work for that session.

## What it keeps
**Exam cycles**: year, Odd/Even, term (End semester or Supplementary), name, and which one is current.
**Settings**: additional credit courses per semester, whether regular and arrear subjects are enrolled compulsorily,
register-number ordering; forenoon/afternoon semester order and session timings; decimal places for marks, totals,
grade points, GPA and CGPA; fast track, carry-over of internal marks, dummy-numbered entry and shuffling, scripts per
cover; Q.P. letter duration and wording; medium of instruction on grade sheets; special result letters (Absent UA,
Re-appear U, Withheld WH, Withdraw).

## Rules
- **SU-13-R1** [DRAFT] A cycle is unique by year, semester (Odd/Even) and term; the same session cannot be added twice.
- **SU-13-R2** [DRAFT] Exactly one cycle is current at a time. Every Exam Preparation and Results screen works on the
  current cycle unless another is chosen.
- **SU-13-R3** [DRAFT] The cycle year is the academic year: an Odd cycle of year Y is held in Nov/Dec Y, the Even
  cycle of year Y in Apr/May Y+1. A student's semester in a cycle follows from the batch (SH-CAL).
- **SU-13-R4** [DRAFT] A cycle cannot be edited or deleted once added, because rolls, marks and results hang on it.
- **SU-13-R5** [DRAFT] A Supplementary cycle holds arrear papers only (EP-01-R5, SH-ARR).
- **SU-13-R6** [DRAFT] Decimal places apply everywhere marks and grades are shown and computed: marks and totals 0–2,
  grade point, GPA and CGPA 1–3.
- **SU-13-R7** [DRAFT] The special result letters are what result sheets print for absent (UA), re-appear (U) and
  withheld (WH); they must not clash with a letter grade (SH-MRK).
- **SU-13-R8** [DRAFT] Numbers outside their range are refused ("<label>: Must be at least N").

## Real-time scenarios
- **Start of the Nov/Dec 2024 session**: the 2024 Odd End-semester cycle is added and made current; batch 2022 sits
  semester 5 in it.
- **Supplementary exam in June/July**: a Supplementary cycle is added and made current; only arrear students appear.
- **A cycle added with the wrong year by mistake**: it cannot be deleted; it is left unused and never made current.
- **Making an old cycle current to correct a result**: allowed, but the current cycle must be switched back afterwards.

## Open questions for the owner
- **SU-13-Q1** Should a wrongly added cycle with no data be deletable, instead of staying forever?
- **SU-13-Q2** Should making an older cycle current be refused once a later cycle has started (to avoid work going to the wrong
  session)?
- **SU-13-Q3** Is the Supplementary cycle tied to the Even or the Odd semester for arrears with the "respective odd/even" rule?

## Known app gaps
- (none recorded yet)

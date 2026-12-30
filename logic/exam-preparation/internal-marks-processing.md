# Internal Marks Processing (EP-15)

Menu: Exam Preparation · Dev screen: `apps/client/src/features/internal-marks`, `apps/server/src/internal-marks` · Automation: `tests/exam-preparation/14-internal-marks-processing.spec.ts` (stub; covered in the full flow)

## Purpose
Records each student's final internal (continuous internal assessment, CIA) mark in every subject of the semester, so
it can be added to the end-semester mark to make the subject's total (SH-MRK). Also records AB (absent for all
assessment) and AS (shortage of attendance, not eligible to write the end-semester exam).

## Who uses it
- **Subject teacher / HOD**: works out the CIA mark from tests, assignments and attendance, submits it.
- **COE office**: enters or imports the marks per batch and branch, checks them against the maximum, and freezes them
  before results.

## Before you start
- The nominal roll of the cycle, batch and branch is saved (EP-01): only registered subjects take a mark.
- Each subject's internal maximum is set (Subjects / scheme, SH-MRK), and Exam Settings hold the decimals allowed.

## What it keeps
For each cycle, student and subject: a mark, AB, AS, or nothing yet; who saved it and when.

## Rules
- **EP-15-R1** [CONFIRMED 2026-12-24] A mark is entered only for a subject the student is registered for on the cycle's roll; no roll,
  no marks ("There is no saved nominal roll for this cycle, batch and branch").
- **EP-15-R2** [CONFIRMED 2026-12-24] A mark lies between 0 and the subject's internal maximum, with at most the decimals set in Exam
  Settings. Typing anything other than a number, AB or AS is refused.
- **EP-15-R3** [DRAFT] AB means the student took none of the internal assessment; AS means shortage of attendance: an
  AS student may not write the end-semester exam of that subject and must redo the course (SH-ARR).
- **EP-15-R4** [CONFIRMED 2026-12-24] Marks may be typed on the grid or imported from the screen's own Excel layout ("Export
  Blank"); an import is checked first and saves nothing if any row is wrong. Empty cells change nothing.
- **EP-15-R5** [DRAFT] Changing an internal mark after the result was finalized un-finalizes that result, so it is
  checked again on Final Mark Review before publication.
- **EP-15-R6** [CONFIRMED 2026-12-24] An arrear student keeps the internal mark of their earlier attempt, carried
  over automatically into the arrear cycle (including the supplementary exam); they do not get a new one and nobody
  re-enters it (SH-ARR-R6).
- **EP-15-R7** [CONFIRMED 2026-12-24] Once the cycle's results are published, internal marks of that cycle are frozen
  like every other mark: a change is refused until the results are unpublished (Result Publication).
- **EP-15-R7a** [DRAFT] Internal marks are frozen before the end-semester results are processed; later changes need the
  COE's approval and are logged.

## Real-time scenarios
- **Student with 68% attendance**: AS in every subject of the semester (or the subjects below the limit); they are not
  allowed into the end-semester exam and repeat the course.
- **Teacher submits a wrong mark after results**: the COE corrects it; the result is re-checked and, if published,
  revised.
- **Student absent for every internal test on medical grounds**: AB unless the HOD grants a retest.
- **Arrear paper in a later cycle**: the old internal mark is reused with the new end-semester mark.

## Open questions for the owner
- **EP-15-Q1** How is the CIA mark worked out (best two of three tests? tests + assignments + attendance?) and should the app
  compute it from Internal Test Attendance and test marks instead of taking one final mark?
- **EP-15-Q2** What attendance percentage gives AS (75%? with condonation from 65%?), and is AS per subject or per semester?
- **EP-15-Q3** A mark with more decimals than Exam Settings allows (0 here) is rounded by the app (35.5 becomes 36) instead of
  being refused. Is rounding acceptable, or must it be refused? (EP-15-R2; seen 2026-12-24 in the dev code)
- **EP-15-Q4** What must stand at the top of a printed internal marks list? The app prints the students and marks with no title:
  no exam, batch, department or section (seen 2026-12-30). See also RS-01-Q3.

## Known app gaps
- (seen in code 2026-12-24, app 5d09268) Internal marks of a cycle whose results are **published** can still be typed,
  imported and saved: nothing on this screen checks publication (EP-15-R7). Confirmed on screen 2026-12-24: a
  semester 2 mark was changed and saved after publication.
- (2026-12-24) Internal marks of an earlier attempt are not carried into the arrear cycle (EP-15-R6), and this screen
  offers semester cycles only, so a supplementary candidate's CIA can neither be carried nor entered (see SH-ARR).

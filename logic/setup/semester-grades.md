# Semester Grade Scheme (SU-05)

Menu: Setup · Dev screen: `apps/client/src/features/grades/SemesterGradesPage.tsx`, `apps/server/src/grades/semester-grades.service.ts` · Automation: `tests/setup/05-semester-grade-scheme.spec.ts`

## Purpose
The semester grade scheme turns a subject's total mark into a letter grade and grade point (O = 10, A+ = 9, ... U = 0).
Grade points weighted by credits give the GPA and CGPA. Each scheme applies from a batch onwards, so a regulation change
does not alter older batches' grades.

## Who uses it
- **COE office**: enters the scheme when a regulation starts.
- **Results processing**: reads it for every result (SH-GRD).

## Before you start
- The batch year exists (Entity Setting, SU-17).

## What it keeps
One scheme per starting batch ("effective from"), each with up to 30 grade ranges: marks from, marks to,
classification text (Outstanding, Excellent, ...), grade letter and grade point.

## Rules
- **SU-05-R1** [DRAFT] There is at most one scheme per starting batch. A batch follows the newest scheme whose starting
  batch is the same or earlier.
- **SU-05-R2** [DRAFT] Ranges never overlap and "from" is never more than "to"; together they should cover every
  possible mark from 0 to 100 without gaps.
- **SU-05-R3** [DRAFT] The batch-2022 scheme: 91–100 O (10), 81–90 A+ (9), 71–80 A (8), 61–70 B+ (7), 56–60 B (6),
  50–55 C (5), 0–49 U (0, re-appear).
- **SU-05-R4** [DRAFT] The grade comes from the total mark, but only after the student has also met the external
  minimum; failing the external minimum gives U whatever the total (SH-GRD, SH-MRK).
- **SU-05-R5** [DRAFT] Absent gives the absent grade (UA) and withheld gives WH (Exam Settings, SU-13), not a band
  from this scheme.
- **SU-05-R6** [DRAFT] Once results of a batch under a scheme are published, the scheme is not changed; a correction
  needs re-processing of every affected result.

## Real-time scenarios
- **Regulation 2025 changes the pass mark to 45**: a new scheme effective from 2025 is added; the 2022 batch keeps 50.
- **A student scores 49.5 with 0 decimals set**: the mark is rounded as Exam Settings says before the band is looked
  up, so the rounding rule decides between U and C.
- **A batch with no scheme**: results cannot be processed until a scheme covering that batch exists.

## Open questions for the owner
- **SU-05-Q1** Should the app refuse a scheme that leaves a gap (e.g. 49 to 50 with decimal marks like 49.5)?
- **SU-05-Q2** Is the grade decided on the rounded or the raw total, and is rounding half-up?
- **SU-05-Q3** Can a scheme be deleted after it is used for results? The app allows deleting a scheme by batch.

## Known app gaps
- (reported) The right-hand panel title reads "Dashboard" instead of the module's name.

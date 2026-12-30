# Final Classification Scheme (SU-06)

Menu: Setup · Dev screen: `apps/client/src/features/grades/FinalClassificationPage.tsx`, `apps/server/src/grades/final-classification.service.ts` · Automation: `tests/setup/06-final-classification-scheme.spec.ts`

## Purpose
At graduation the CGPA decides the class printed on the consolidated grade sheet: "First Class with Distinction",
"First Class", "Second Class" or "Pass". The class also depends on how the student got there: in the first attempt,
after clearing arrears, or after a rejoin. This module keeps those CGPA ranges per starting batch.

## Who uses it
- **COE office**: enters the scheme when a regulation starts.
- **Consolidated Grade Sheet (RS-03)**: reads it to print the classification (SH-GRD).

## Before you start
- The batch year exists (Entity Setting, SU-17).

## What it keeps
One scheme per starting batch, each with up to 30 CGPA ranges: CGPA from, CGPA to, overall grade, and three
classification texts: first attempt, cleared with arrear, and for rejoin categories.

## Rules
- **SU-06-R1** [DRAFT] There is at most one scheme per starting batch; a batch follows the newest scheme starting at or
  before it.
- **SU-06-R2** [DRAFT] CGPA ranges lie between 0 and 10, never overlap, and "from" is never more than "to".
- **SU-06-R3** [DRAFT] **First attempt** applies when the student passed every course at the first appearance, within
  the normal duration, without a break.
- **SU-06-R4** [DRAFT] **Cleared with arrear** applies when any course was passed only at a later appearance.
- **SU-06-R5** [DRAFT] **For rejoin categories** applies when the student took a break and rejoined (SU-09).
- **SU-06-R6** [DRAFT] The batch-2022 scheme: 8.5–10 O (Distinction / First / First), 7–8.49 A (First / Second /
  Second), 6–6.99 B (Second), 5–5.99 C (Pass), 0–4.99 U (no class).
- **SU-06-R7** [DRAFT] A classification is printed only when the student has passed every course of the programme; a
  student with an arrear has no class yet (SH-ARR).

## Real-time scenarios
- **CGPA 8.7, all cleared first time**: First Class with Distinction.
- **CGPA 8.7, one arrear cleared in the supplementary exam**: First Class.
- **Student rejoined after a one-year break, CGPA 7.5**: Second Class (rejoin column).
- **A student transferred from another college**: classified as the owner decides (see open questions).

## Open questions for the owner
- **SU-06-Q1** Does a transfer (not a rejoin) count as a "rejoin category" for classification?
- **SU-06-Q2** Anna University also requires completing the programme within a fixed number of years for Distinction. Should the
  app check the duration, or is it covered by "first attempt"?
- **SU-06-Q3** Does a withdrawal from an exam (permitted, not absent) count as a first attempt?

## Known app gaps
- (reported) The right-hand panel title reads "Dashboard" instead of the module's name.

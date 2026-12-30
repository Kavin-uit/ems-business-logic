# Non-Letter Grade Classes (SU-04)

Menu: Setup · Dev screen: `apps/client/src/features/grades/NonLetterGradesPage.tsx`, `apps/server/src/grades/non-letter-grades.service.ts` · Automation: `tests/setup/04-non-letter-grade-classes.spec.ts`

## Purpose
Some courses are not graded with letters and grade points (extension activities, ECA, NSS/NCC, some audit courses). For
them the result is a class written in words, such as "FIRST CLASS" or "RE-APPEAR". This module keeps that list of
classes and says which of them is a pass and which means the student must write again.

## Who uses it
- **COE office**: sets up the list once; it rarely changes.

## Before you start
- Nothing; this list stands on its own.

## What it keeps
A list of classes, each with a short code (e.g. `1`, `2`), a description (e.g. "FIRST CLASS WITH DISTINCTION"), and two
flags: **Pass** and **Re-appear**. A class with neither flag is a plain fail.

## Rules
- **SU-04-R1** [DRAFT] The code is unique (up to 10 characters) and the description is required (up to 60).
- **SU-04-R2** [DRAFT] A class can be a pass, or a re-appear, or neither, but never both a pass and a re-appear.
- **SU-04-R3** [DRAFT] A course awarded a Pass class is cleared and earns its credits (if any), but adds nothing to GPA
  or CGPA (SH-GRD).
- **SU-04-R4** [DRAFT] A course awarded a Re-appear class becomes an arrear and comes back on the next roll (SH-ARR-R1).
- **SU-04-R5** [DRAFT] A class already awarded to a student cannot be deleted; its description may be corrected.
- **SU-04-R6** [DRAFT] The batch-2022 list is: 1 First class with distinction, 2 First class, 3 Second class (passes),
  4 Re-appear, 5 Failed.

## Real-time scenarios
- **NSS activity in semester 3**: the student is awarded "FIRST CLASS"; it appears on the mark statement in words and
  the GPA is unchanged.
- **A student skips the extension activity**: they are given "RE-APPEAR" and must complete it before graduation.
- **The university renames a class**: the description is corrected here; the change shows on all future prints.

## Open questions for the owner
- **SU-04-Q1** Is a "Failed" class (neither pass nor re-appear) ever used in practice, or does every non-pass mean re-appear?
- **SU-04-Q2** Do non-letter courses earn credits towards the programme total, even though they do not enter the CGPA?

## Known app gaps
- (reported) The right-hand panel title reads "Dashboard" instead of the module's name.

# Internal Test Timetable (EP-08)

Menu: Exam Preparation · Dev screen: `apps/client/src/features/internal-test-timetable`, `apps/server/src/internal-test-timetable` · Automation: `tests/exam-preparation/07-internal-test-timetable.spec.ts`

## Purpose
Fixes the date and session of each written paper of an internal test (CIA-I, CIA-II, model exam) for a batch, branch
by branch, inside an end-semester cycle. The internal tests feed the continuous internal assessment (CIA) mark.

## Who uses it
- **COE office / internal exam cell**: sets the test dates for each batch and branch and prints the timetable.
- **HOD / class advisor**: announce it to the class.

## Before you start
- The internal tests are defined for the programme category (Internal Test Settings), with their maximum marks.
- The cycle exists (SH-CAL) and the batch's subjects for that semester exist (Subjects).
- Holidays are entered.

## What it keeps
For each cycle, test, batch and subject: the test date and session (FN / AN).

## Rules
- **EP-08-R1** [DRAFT] The semester comes from the batch and the cycle (SH-CAL-R2); the papers are the batch's own
  subjects of that semester (looked up by the batch year, not the cycle year).
- **EP-08-R2** [DRAFT] Internal tests are written papers: only Theory and Theory-cum-practical subjects are listed.
  Labs, projects, viva and internships are assessed in the lab / by review, not by an internal test.
- **EP-08-R3** [DRAFT] Every paper with a date must have a session (FN or AN). A paper may be left undated.
- **EP-08-R4** [DRAFT] Test days are working days: Sundays and full-day holidays are skipped when dates are filled in
  one after another.
- **EP-08-R5** [DRAFT] Internal tests are written by every student of the branch and semester; no nominal roll or
  application is needed. Arrear students do not rewrite internal tests (SH-ARR).
- **EP-08-R6** [DRAFT] A student should not have two internal-test papers in one session.

## Real-time scenarios
- **CIA-I clashes with a college fest**: the HOD asks the COE to shift the dates; the papers are re-dated before the
  test, seating (EP-09) is redone.
- **Unplanned holiday (rain) on a test day**: that day's papers move to the next working day.
- **Lateral-entry students join in semester 3**: they write the semester-3 internal tests with the class.
- **Elective with only part of the class**: still one paper on the timetable; only the students who chose it sit.

## Open questions for the owner
- **EP-08-Q1** How many internal tests per semester (two CIAs and one model exam?) and which ones count towards the CIA mark?
- **EP-08-Q2** Is a theory-cum-practical subject's internal test written, or is it assessed like a lab?
- **EP-08-Q3** Should the timetable list electives only for the students who chose them (from the roll), rather than the whole
  branch?

## Known app gaps
- [FIXED 2026-12-21] The screen used to look subjects up by the cycle's year instead of the batch year, so no
  batch could timetable internal tests from semester 3 on. The devs fixed it. Checked on
  screen 2026-12-24: semesters 3–7 offer every written subject; semester 8 has only the project, so no written tests.

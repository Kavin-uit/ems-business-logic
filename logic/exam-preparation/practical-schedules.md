# Practical Exam Schedules (EP-10)

Menu: Exam Preparation · Dev screen: `apps/client/src/features/practical-schedules`, `apps/server/src/practical-schedules` · Automation: `tests/exam-preparation/09-practical-exam-schedules.spec.ts` (stub; not covered yet)

## Purpose
Schedules the end-semester practical exams (laboratories, project viva voce) that are not on the written timetable:
for each lab course and batch, one or more sittings, each with a date, session, time, lab (venue), the group of
students, and an internal and an external examiner. Prints the cover sheets for the marks.

## Who uses it
- **COE office**: fixes the sittings with the HOD and prints the schedule and cover sheets.
- **HOD / lab in-charge**: proposes dates, labs and batches of students; provides the internal examiner.
- **Internal and external examiners**: conduct the practical and enter or hand over the marks.

## Before you start
- The cycle's nominal rolls are saved: only practical courses students registered for are offered.
- Staff exist for the internal and external examiners (see also Examiner Appointments, EP-06).
- Holidays are entered.

## What it keeps
One sitting per course, batch and group: cycle, course, batch, section (empty: all sections), register number range
(from / to), date, session, from and to time, venue, internal examiner, external examiner, and strength (worked out
from the section and range when left empty).

## Rules
- **EP-10-R1** [CONFIRMED 2026-12-24] Every registered student of a practical course is covered by exactly one sitting of that
  course. Two sittings of one course and batch may not overlap in section and register-number range.
- **EP-10-R2** [CONFIRMED 2026-12-24] The internal and the external examiner must be different people.
- **EP-10-R3** [CONFIRMED 2026-12-24] An examiner cannot be on two sittings in the same date and session; a venue (lab) cannot host
  two sittings in the same date and session.
- **EP-10-R4** [CONFIRMED 2026-12-24] A sitting ends after it starts; the last register number of the range cannot come before the
  first.
- **EP-10-R5** [CONFIRMED 2026-12-24] Practical exams are held on working days, usually before the written exams begin, and never in a
  session in which the same students have a written paper (EP-07).
- **EP-10-R6** [DRAFT] Practical marks are entered by register number, not dummy number (Practical Mark Entry); arrear
  students sit the practical with the regular batch or in a separate sitting.
- **EP-10-R7** [CONFIRMED 2026-12-24] A sitting stays in its cycle; it cannot be moved to another one.

## Real-time scenarios
- **Lab of 30 systems, class of 62**: three sittings by register number range (1–30, 31–60, 61–62 with arrear
  students).
- **External examiner cannot come**: the COE names another external examiner (EP-06) and changes the sitting; if no one
  is found the sitting is postponed.
- **Power cut during a practical**: the sitting is re-held on another day for the students affected.
- **Arrear student of an older regulation**: their lab has another subject code, so it gets its own sitting.

## Open questions for the owner
- **EP-10-Q1** Must the external examiner be from another college for every lab, or only for final-year labs and project viva?
- **EP-10-Q2** Are practical exams always before the theory exams, and is there a fixed window for them?
- **EP-10-Q3** Is an arrear practical conducted with the regular batch's sitting, or separately?

## Known app gaps
- EP-10-R5 is not checked by the app: a sitting can be put on a Sunday or holiday, or in a session in which its
  students have a written paper (seen 2026-12-23, from the dev code).
- "Remove this sitting?" opens BEHIND the sitting dialog (the dialog is modal, the prompt is not), so it cannot be
  answered; a user has to close the sitting with Esc first to reach it (seen 2026-12-24 on screen).
- EP-10-R1: nothing checks that every registered student is in some sitting; only overlaps are refused (seen
  2026-12-24 in the dev code).
- EP-10-R5 confirmed 2026-12-24 and seen on screen: a sitting on a Sunday, on a holiday and in a written-paper session
  of the same students are all saved.

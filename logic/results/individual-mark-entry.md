# Individual Mark Entry (RS-02)

Menu: Results · Dev screen: `apps/client/src/features/student-results/IndividualMarkEntryPage.tsx`, `apps/server/src/student-results` · Automation: `pages/results/IndividualMarkEntryPage.ts`, data `test-data/results/individual-mark-entry.data.ts` (full flow only; own spec is a stub)

## Purpose
Looks up one student in one exam cycle and shows every paper they wrote with attendance, internal mark, end semester
mark, moderation, total, grade and result. It is used to correct a single student's mark (a late CIA change, a
re-totalled script, an attendance error) without reopening a whole sheet.

## Who uses it
- **COE office**: looks up a student for a query, corrects a mark on written authority.
- **Student / parent query desk**: reads the results (read-only access).

## Before you start
- The student is on the cycle's nominal roll.
- The results to be corrected are finalized on Final Mark Review (RS-04).

## What it keeps
Changes to a student's internal mark (mark, AB, AS), end semester mark (mark, AB, WH) and end semester attendance
(present / absent per Q.P. code), each recorded in the audit history with the old and new value and who changed it.

## Rules
- **RS-02-R1** [DRAFT] The student is found by register number, roll number or admission number, only among those on
  the cycle's nominal roll; an ambiguous number must be given as the register number.
- **RS-02-R2** [DRAFT] Only subjects the student is registered for in the cycle can be changed.
- **RS-02-R3** [DRAFT] Only finalized results can be corrected here; a result not finalized yet is refused with
  "the result is not finalized yet. Finalize it on Final Mark Review (Update) first."
- **RS-02-R4** [DRAFT] An internal mark cannot exceed the internal maximum and an end semester mark cannot exceed the
  end semester maximum (the ESE scale here, not the valuation scale).
- **RS-02-R5** [DRAFT] An end semester mark typed here replaces the uploaded valuation; the VAL it came from no longer
  applies. Moderation marks stay with the result.
- **RS-02-R6** [DRAFT] Attendance is kept per Q.P. code, so changing it changes it for every subject sharing that paper;
  a subject without a Q.P. code in the timetable has no attendance to change.
- **RS-02-R7** [DRAFT] Every change is recorded with old value, new value, user and time. Nothing changes after
  publication unless results are unpublished.

## Real-time scenarios
- **Retotalling finds 10 marks missed**: the corrected ESE is typed here on the COE's order; the grade is recalculated.
- **Student wrongly marked absent in attendance**: attendance is corrected here, then the mark is entered.
- **Malpractice committee decides after results were held**: WH is replaced by the mark (cleared) or by a fail / debar
  as the committee decides.
- **A student absent for a written paper**: should get AB here — but see Known app gaps.

## Open questions for the owner
- How should AB be recorded for an absentee in this college: from the attendance sheet automatically, here, or on Final
  Mark Review?
- Who authorises a single-mark change, and must the authority (letter number) be recorded?
- Is revaluation (as opposed to retotalling) handled here, and may a revalued mark go down?
- What happens to a WH result if the malpractice committee debars the student for further exams?

## Known app gaps
- (2026-12-23) An exam absentee has no dummy number, so no theory sheet and no VAL; Final Mark Review will not finalize
  a result without marks, and this screen refuses non-finalized results. So an absentee can never be given AB for a
  written paper. Seen on app main 5d09268.

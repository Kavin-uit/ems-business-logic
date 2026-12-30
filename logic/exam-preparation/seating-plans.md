# Seating Plans and Reports (EP-09)

Menu: Exam Preparation · Dev screen: `apps/client/src/features/seating`, `apps/server/src/seating-plans` · Automation: `tests/exam-preparation/08-seating-plans-reports.spec.ts` (stub; covered in the full flow)

## Purpose
Decides where every student sits for each exam session (end-semester or internal test): which hall, which seat, so
that students of the same paper do not sit next to each other. Prints the hall-wise seating, door sheets and the
seating abstract.

## Who uses it
- **COE office / chief superintendent**: makes, checks, locks and prints the plan of each date and session.
- **Hall superintendents / invigilators**: use the printed plan and door sheet in the hall.

## Before you start
- Exam halls exist with their rows, columns, numbering order and damaged seats (Exam Halls).
- End semester: the timetable gives the papers of the session (EP-07) and the nominal rolls give the students.
  Internal test: the internal test timetable (EP-08).

## What it keeps
One plan per cycle, kind (end semester / internal test), test, date and session: the halls used and their fill
order, the pattern, the arrangement, the shuffle and its seed, the paper order, each student's hall, row, column and
seat number, and whether the plan is locked.

## Rules
- **EP-09-R1** [CONFIRMED 2026-12-24] Every student writing in the session gets exactly one seat, and no two students share a seat.
  A student registered for two papers in one session is seated once (that is a timetable clash, EP-07-R5).
- **EP-09-R2** [CONFIRMED 2026-12-24] Damaged seats are never used; a hall's capacity is its usable seats.
- **EP-09-R3** [CONFIRMED 2026-12-24] Two papers share the benches at a time (A and B): "A,B → A,B", "B,A → B,A" or "A,A → B,B" (whole
  benches alternate). When a paper has no partner left, the other side of the bench stays empty, so two students of the
  same paper never sit side by side. "FIT" fills seats in order with no pattern.
- **EP-09-R4** [DRAFT] Within a paper students are seated by register number, optionally grouped by branch, section or
  gender. Shuffle mixes students of the same paper within each hall or across all halls; the same seed gives the same
  plan again.
- **EP-09-R5** [CONFIRMED 2026-12-24] If the halls chosen are too small, the students without a seat are listed; the plan must not be
  used until every student is seated.
- **EP-09-R6** [CONFIRMED 2026-12-24] A locked plan cannot be changed or deleted; it must be unlocked first (recorded in the audit
  log). Plans are locked once printed and given to the halls.
- **EP-09-R7** [DRAFT] Attendance sheets (EP-12, EP-13) and duty allotments (EP-11) read the hall and seat from the
  saved plan.
- **EP-09-R8** [CONFIRMED 2026-12-26] Students of different batches may sit in the same hall in one session.
- **EP-09-R8a** [DRAFT] They may share a bench as well: they write different papers, which is what the pattern asks for.

## Real-time scenarios
- **A hall's fan / lights fail on the exam morning**: the plan is unlocked, the hall removed, students re-seated in a
  spare hall, plan re-locked and reprinted.
- **Student writes in the wrong hall**: the invigilator lets them write, notes it on the attendance sheet, and the
  script is sent with the correct paper's bundle; the attendance of the right hall is corrected.
- **Hall shortage**: add a hall or seat a lower-strength paper in the FIT pattern; otherwise reduce seats per session in
  the timetable.
- **Differently-abled student needs a ground-floor hall or scribe**: seated separately by hand (see questions).

## Open questions for the owner
- **EP-09-Q1** May students of different years share a bench, not only a hall (EP-09-R8a)? (Suggested: yes.)
- **EP-09-Q2** Which pattern does the college use by default, and must the plan mix departments (branch arrangement)?
- **EP-09-Q3** How are students with a scribe or extra time seated: a separate hall, and is that recorded anywhere?
- **EP-09-Q4** Is the plan shown to students before the exam (notice board) or only at the hall door?

## Known app gaps
- Halls too small (EP-09-R5): the screen gives only a count of students without a seat, not who they are, and Save
  stays enabled: it asks "... have no seat because the halls are too small. Save anyway?" and saves the incomplete
  plan on OK; the server does not refuse it either (seen 2026-12-24).

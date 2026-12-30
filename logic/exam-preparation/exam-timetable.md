# Exam Timetable (EP-07)

Menu: Exam Preparation · Dev screen: `apps/client/src/features/exam-schedule`, `apps/server/src/exam-schedule` · Automation: `tests/exam-preparation/06-exam-timetable.spec.ts`

## Purpose
Fixes the date and session (FN / AN) of every written end-semester paper of the cycle, so that no student has two
papers at once, and publishes the timetable to students, halls and invigilators.

## Who uses it
- **COE office**: sets each department's exam start date, generates or types the timetable, checks clashes, publishes.
- **HOD / students**: read the published timetable.

## Before you start
- The cycle's nominal rolls are saved (EP-01) and every paper has a Q.P. code (EP-04).
- Holidays are entered (Holidays), so no exam falls on one.

## What it keeps
For each subject of the cycle: its Q.P. code, exam date and session. For each department: the date its exams start.
Generation settings: days between papers, seats per session, and the "day order" of each batch.

## Rules
- **EP-07-R1** [DRAFT] Only written papers are timetabled: Theory and Theory-cum-practical. Labs, projects and viva
  have their own practical schedule (EP-10); internships have no paper at all and are refused.
- **EP-07-R2** [DRAFT] A paper (one Q.P. code) has one date and session for every department and subject that shares
  it: a common subject is written by everyone at the same time.
- **EP-07-R3** [DRAFT] A paper with regular students is held in the forenoon; a paper written only by arrear or
  improvement students in the afternoon.
- **EP-07-R4** [DRAFT] Exams are held only on working days: never on a Sunday or a full-day holiday, and never before
  the department's start date. A date on a half-day holiday is warned about.
- **EP-07-R5** [DRAFT] A student never has two papers in one session, and never a regular paper and an arrear paper on
  the same day. Two arrears on one day (FN and AN) are allowed.
- **EP-07-R6** [DRAFT] At least the chosen number of free days (0–7) between two regular papers of a student; at most
  the chosen number of students in one session (hall capacity).
- **EP-07-R7** [DRAFT] Day order: each batch writes its first regular paper on a chosen exam day, then every Nth exam
  day. A class writes its papers in syllabus (serial) order.
- **EP-07-R8** [DRAFT] Generating again never moves a paper already dated unless "schedule again" is chosen; papers
  that cannot be placed are reported, never forced. A date needs a Q.P. code first.
- **EP-07-R9** [DRAFT] Once attendance or dummy numbers exist for a paper, its code (and so its slot) is frozen.
- **EP-07-R10** [CONFIRMED 2026-12-26] Two batches share an exam day, each writing its own papers, and the pairs take
  turns: with four batches in the exam, 2022 and 2024 write on one exam day, 2023 and 2025 on the next.

## Real-time scenarios
- **Government declares a holiday on an exam day**: the papers of that day are moved to the next free working day
  (usually after the last exam); everything else stays. Seating, duties and hall tickets are redone for that day.
- **Arrear student has a regular paper and an arrear on the same day**: refused; the arrear moves to another
  afternoon.
- **Hall shortage on one day**: lower the seats per session and regenerate; papers spill to later days.
- **Common mathematics paper for CSE and ECE**: one Q.P. code, one date, both departments.

## Open questions for the owner
- **EP-07-Q1** Is "regular in FN, arrear in AN" the college's fixed rule, or only a preference?
- **EP-07-Q2** What exam session times does the college use (FN 9:30–12:30, AN 1:30–4:30?) and do they ever change for a paper?
- **EP-07-Q3** Should a theory-cum-practical subject's practical part be scheduled separately (EP-10) in addition to its written
  paper?

## Known app gaps
- (2026-12-26) **Papers of a batch that is not writing them get onto the timetable.** The app takes the exam's year for a
  batch year: in NOV/DEC 2023 it counts every odd-semester subject of batch 2023 as offered, so that batch's semester 3
  papers get the Q.P. code and the date of batch 2022's, although batch 2023 is in semester 1 (SH-CAL-R2). The screen
  hides them, but the exported Excel lists them as extra lines with 0 students: 11 of its 33 lines for NOV/DEC 2023, 12
  of 38 for APR/MAY 2024. App main 5d09268.

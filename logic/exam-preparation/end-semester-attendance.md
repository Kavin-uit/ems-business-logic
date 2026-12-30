# End Semester Attendance (EP-13)

Menu: Exam Preparation · Dev screen: `apps/client/src/features/exam-attendance`, `apps/server/src/exam-attendance` · Automation: `tests/exam-preparation/12-end-semester-attendance.spec.ts`

## Purpose
Records, for every paper of the end-semester (or supplementary) exam, which registered students were present and which
were absent. The absentee statement decides who gets a dummy number and whose result is AB (absent).

## Who uses it
- **Hall superintendent / invigilator**: marks absentees on the hall's attendance sheet, which students sign.
- **COE office**: enters the sheets paper by paper, prints and files the absentee statement.

## Before you start
- The paper has a Q.P. code (EP-04) and its students are on the nominal rolls (EP-01).
- Written papers have a date and session on the timetable (EP-07); a saved seating plan adds hall and seat (EP-09).

## What it keeps
For each cycle and Q.P. code: each registered student's Present / Absent, who entered it and when.

## Rules
- **EP-13-R1** [DRAFT] Attendance is kept per question paper (Q.P. code), not per subject: students of every subject
  sharing the code are on one sheet.
- **EP-13-R2** [DRAFT] Only students registered for the paper on the nominal roll are on the sheet, in register
  number order; nobody else can be marked.
- **EP-13-R3** [DRAFT] Everyone is present until marked absent. Saving replaces the paper's whole sheet.
- **EP-13-R4** [DRAFT] Written papers are listed by date and session; labs, projects and viva keep a Q.P. code and are
  listed after them, undated (their date is on the practical schedule, EP-10).
- **EP-13-R5** [CONFIRMED 2026-12-23] An absent student gets no dummy number (EP-14). Their result for the paper
  becomes AB (grade UA, grade point 0) **automatically from this sheet**: nobody types AB in any mark entry screen.
  AB counts as not passed and brings the paper back as an arrear (SH-MRK, SH-ARR).
- **EP-13-R6** [DRAFT] A student caught in malpractice is present (they wrote); their result is withheld (WH) by the
  malpractice process, not by attendance.
- **EP-13-R7** [DRAFT] The attendance of a paper should be final before dummy numbers are given; changing it later
  means re-numbering that paper.

## Real-time scenarios
- **Student absent through illness**: marked absent; result AB; the paper is an arrear next cycle (no re-exam).
- **Student writes in the wrong hall**: they are present for their paper; the COE corrects the sheet of the correct
  hall and the script goes into the correct bundle.
- **Student came, signed, then left without writing**: present (a blank script is valued as zero) unless the college
  rule says otherwise (see questions).
- **Malpractice**: present; the script and report go to the malpractice committee; result WH until decided.

## Open questions for the owner
- **EP-13-Q1** Should attendance be locked once dummy numbers are given, so the two cannot disagree?
- **EP-13-Q2** Is attendance also taken for labs / project viva here, or only on the practical cover sheet?

## Known app gaps
- **An absentee's result can never become AB** (seen 2026-12-23, app 5d09268): a student marked absent gets no dummy
  number, so no theory mark sheet holds them; Final Mark Review only finalizes results that have marks; Individual
  Mark Entry refuses results that are not finalized. Nothing turns this sheet's "absent" into AB.
- Attendance can still be changed after dummy numbers are given; nothing re-numbers the paper (dev code, 2026-12-23).
- (2026-12-26) The paper list shows "(+1)" after a subject, as if another subject shared the question paper. It is only
  the same subject of a batch that is not writing it (see the known app gaps of EP-07); the student counts are right.

# Consolidated Grade Sheet (UG) (RS-03)

Menu: Results · Dev screen: `apps/client/src/features/grade-sheet`, `apps/server/src/grade-sheet` · Automation: `tests/results/06-consolidated-grade-sheet.spec.ts`, data `test-data/results/grade-sheet.data.ts`

## Purpose
The final document a graduate receives: every course of the programme with its grade, the month and year it was
passed, total credits, CGPA and the class awarded. It is printed once on security stationery with a serial number;
any later copy is a recorded duplicate.

## Who uses it
- **COE office**: checks each student's sheet, prints it, records the serial and folio number.
- **Principal / COE**: sign the printed sheet.

## Before you start
- All the student's results are published (Result Publication); unpublished cycles do not count.
- The final classification scheme for the batch exists (Final Classification Scheme, SH-GRD).
- Institution details and signatures are set (Institution Settings).

## What it keeps
A **register of issued sheets**: student, serial number, folio number, original or duplicate (and which original it
copies), date printed, who printed it. The sheet itself is built from published results each time it is opened.

## Rules
- **RS-03-R1** [DRAFT] Only results of published cycles appear. Each registered course has one line with its passing
  grade and the exam in which it was passed ("Odd semester 2025"); a course not yet passed counts as "not cleared".
- **RS-03-R2** [DRAFT] CGPA = sum of (credits × grade point) ÷ sum of credits over cleared courses, rounded to the
  decimals set in Exam Settings (SH-GRD). Courses marked as not counted in CGPA (ALC) add neither.
- **RS-03-R3** [DRAFT] The classification comes from the CGPA band of the final classification scheme. "First class
  with distinction"-style wording needs every course passed at the first attempt; a student who ever failed or was
  absent gets the "cleared with arrears" wording (SH-GRD, SH-ARR).
- **RS-03-R4** [DRAFT] A sheet is printed only when every registered course is cleared. A student with no cleared
  course has nothing to print.
- **RS-03-R5** [DRAFT] The first print is the original. Printing again needs "duplicate" ticked and is recorded as a
  copy of the original; a duplicate without an original is refused.
- **RS-03-R6** [DRAFT] Serial numbers are unique; left empty, the next serial is used.
- **RS-03-R7** [DRAFT] The sheet shows the student's register number, UMIS number, date of birth, branch, regulation,
  photo, medium of instruction and the last exam they appeared in.
- **RS-03-R8** [CONFIRMED 2026-12-26] The CGPA of a lateral entry student counts semesters 3 to 8 only: they have no
  courses, and so no credits, of semesters 1 and 2.

## Real-time scenarios
- **Student cleared an arrear in the supplementary exam**: the course shows the supplementary exam as month of passing;
  classification uses the "with arrears" wording.
- **Student still has one arrear**: the sheet can be viewed with a warning but not printed.
- **Lost grade sheet**: a duplicate is printed, marked as duplicate, with a new serial linked to the original.
- **A mark corrected after printing**: the results must be unpublished and republished; a fresh sheet should be issued
  and the old one cancelled.
- **Transferred / rejoined student**: courses from both branches as registered; the scheme's rejoin column may apply.

## Open questions for the owner
- **RS-03-Q1** Should a rejoined or transferred student get a different classification (the scheme has a "rejoin categories"
  column the app does not use)?
- **RS-03-Q2** Does "first attempt" count a course failed only because of absence with a medical reason?
- **RS-03-Q3** Can an original be cancelled (for example after a correction), and how is that recorded?
- **RS-03-Q4** Is the sheet also issued semester-wise (semester grade sheets), or only consolidated?
- **RS-03-Q5** May the sheet be printed before the final semester? RS-03-R4 asks only that every registered course is cleared, so the
  app offers Print for a second-year student without arrears. (Suggested: no, only after the last semester.)

## Known app gaps
- (2026-12-23) The final classification scheme's "for rejoin categories" column is not used when classifying.

# Theory Mark Entry (by Dummy No.) (RS-05)

Menu: Results · Dev screen: `apps/client/src/features/external-marks/TheoryMarkEntryPage.tsx`, `QpTemplatePage.tsx`, `apps/server/src/external-marks/theory-marks.service.ts` · Automation: `pages/results/TheoryMarkEntryPage.ts` (full flow only; own spec is a stub)

## Purpose
The valuation camp's screen. Answer scripts of a written paper are valued without the examiner knowing whose script it
is: each script carries only its dummy number. The marks of each script are keyed in question by question, so the
total is worked out, not typed, and can be checked against the question paper.

## Who uses it
- **COE office / valuation camp staff**: key in the marks from the examiner's mark foil, bundle by bundle.
- **Examiner and chief examiner**: named on each sheet as the people who valued and checked the bundle.
- **Holder of the unlock permission** (RS-07): reopens an uploaded sheet when a mistake is found.

## Before you start
- The exam was held, attendance is marked and dummy numbers are given for the Q.P. code (End Semester Attendance,
  Dummy Numbering).
- The paper's question paper template exists (Question Paper Template), or the standard one applies.
- Examiners are known (Examiner Appointments; external examiners are in Staff).

## What it keeps
Per exam cycle and Q.P. code: the **question paper template** (parts, questions, either/or choices, marks of each
question) and **mark sheets**, one per bundle of dummy numbers (from–to). A sheet holds the examiner, chief examiner,
who keyed it, date and session of valuation, the status (Draft or Uploaded) and, per dummy number, the mark of each
question, or AB / WH.

## Rules
- **RS-05-R1** [DRAFT] Only written papers (Theory, Theory-cum-practical) are valued by dummy number. Laboratories,
  projects and vivas are entered by register number (RS-06).
- **RS-05-R2** [DRAFT] A paper is valued out of its valuation maximum (normally 100) and converted to the end semester
  maximum (normally 60) only after upload (SH-MRK). The question paper template must add up to the valuation maximum,
  counting each either/or question once; otherwise marks cannot be entered.
- **RS-05-R3** [DRAFT] The standard template is Part A 10 × 2 marks (answer all) and Part B 5 × 16 marks (either A or
  B) = 100. Engineering Graphics uses 5 × 20 (either/or). Other papers get their own template before valuation.
- **RS-05-R4** [DRAFT] Once any mark is entered against a template, its questions cannot change.
- **RS-05-R5** [DRAFT] One sheet is one bundle of up to 30 scripts of one Q.P. code. A dummy number belongs to only one
  sheet; it must be a dummy number actually given for that Q.P. code.
- **RS-05-R6** [CONFIRMED 2026-12-24] A question's mark cannot exceed that question's maximum. For an either/or question only one
  choice may carry marks. The script total cannot exceed the valuation maximum.
- **RS-05-R7** [DRAFT] A script's status is a mark, **AB** (absent) or **WH** (withheld for malpractice); AB or WH
  carries no question marks (SH-MRK).
- **RS-05-R8** [CONFIRMED 2026-12-24] A sheet can be saved as a draft at any time. Upload needs every script entered, the examiner,
  the date (not in the future) and session of valuation; examiner and chief examiner must be different people.
- **RS-05-R9** [CONFIRMED 2026-12-24] Upload writes each student's valuation mark (VAL) and the converted end semester mark (ESE), and
  locks the sheet. A locked sheet changes only after an unlock with a written reason (RS-07).
- **RS-05-R10** [CONFIRMED 2026-12-24] Re-uploading a corrected sheet cancels the "finalized" state of the affected results, so they
  must be reviewed again on Final Mark Review (RS-04).
- **RS-05-R11** [CONFIRMED 2026-12-24] Once the cycle's results are published, no sheet of that cycle can be saved, uploaded or
  unlocked.
- **RS-05-R12** [DRAFT] Two people keying the same sheet: the second save is refused, so nobody overwrites another's
  marks without knowing.

## Real-time scenarios
- **A totalling error found on the mark foil after upload**: the COE unlocks the sheet with a reason, corrects the
  question mark, uploads again, and the result is re-finalized on Final Mark Review.
- **A script of a student caught in malpractice**: entered as WH; the result is withheld until the committee decides.
- **A theory-cum-practical course**: only the theory part is valued here; the practical part comes from RS-06 and the
  two are combined (theory 70 : practical 30 unless the course says otherwise).
- **A student absent for the exam**: has no dummy number, so no row here at all (see RS-04 Known app gaps).

## Open questions for the owner
- **RS-05-Q1** Are all theory papers really set and valued out of 100 and converted to 60, or are some valued directly out of 60?
- **RS-05-Q2** Is a second valuation (or chief examiner review of a sample) needed before upload, and should the app record it?
- **RS-05-Q3** Revaluation / retotalling on a student's request: who handles it and does it come back through this screen?
- **RS-05-Q4** How many scripts per bundle does the college really use (30 is the app's limit)?

## Known app gaps
- (2026-12-23) An exam absentee has no dummy number, so AB can never be recorded for them here (see RS-04, RS-02).

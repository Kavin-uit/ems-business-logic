# Practical Mark Entry (by Register No.) (RS-06)

Menu: Results · Dev screen: `apps/client/src/features/external-marks/PracticalMarkEntryPage.tsx`, `apps/server/src/external-marks/practical-marks.service.ts` · Automation: `tests/results/02-practical-mark-entry.spec.ts`, data `test-data/results/external-marks.data.ts`

## Purpose
Records the end semester marks of laboratory courses, project work and vivas, and the practical part of
theory-cum-practical courses. These are examined in front of an internal and an external examiner who know the
student, so marks are entered by register number, not dummy number.

## Who uses it
- **COE office**: keys in the marks from the signed practical mark statement.
- **Internal and external examiners**: named on the sheet as the people who conducted and valued the practical.
- **Holder of the unlock permission** (RS-07): reopens an uploaded sheet.

## Before you start
- The student is on the nominal roll for the course in this cycle (Nominal Roll).
- The course has an end semester maximum (Subjects).
- The practical exam was held (Practical Exam Schedules) and examiners are known (Staff).

## What it keeps
Per exam cycle, batch, branch, course and optionally section or register-number range: a **practical mark sheet**
with the internal and external examiner, who keyed it, date and session, the mark mode (**Total** or **Record +
Practical** with each maximum), the status (Draft / Uploaded) and, per student, the mark(s) or AB / WH.

## Rules
- **RS-06-R1** [DRAFT] Practical-only courses (laboratory, project, viva) and the practical part of theory-cum-practical
  courses are entered here; written papers go through RS-05.
- **RS-06-R2** [DRAFT] The mark is either one total, or a record mark plus a practical-exam mark. In the split mode the
  two maxima must add up to the course's valuation maximum and both marks are needed for each student.
- **RS-06-R3** [CONFIRMED 2026-12-24] No mark may exceed its maximum. The total is converted to the end semester maximum on upload
  (SH-MRK).
- **RS-06-R4** [DRAFT] A student's status is a mark, **AB** (absent for the practical) or **WH** (withheld).
- **RS-06-R5** [DRAFT] A student's mark is kept in only one sheet; when sheets are split by section or range, a
  student already in another sheet cannot be entered again.
- **RS-06-R6** [CONFIRMED 2026-12-24] Upload needs every student entered, both examiners, the date (not in the future) and session.
  The internal and external examiners must be different people.
- **RS-06-R7** [CONFIRMED 2026-12-24] Upload writes the end semester mark and locks the sheet; only an unlock with a reason (RS-07)
  reopens it, and a re-upload sends the result back for review on Final Mark Review (RS-04).
- **RS-06-R8** [DRAFT] For a theory-cum-practical course the practical part is combined with the theory part (RS-05)
  in the course's weightage, normally theory 70 : practical 30. Absent or withheld in either part stands for the whole
  course.
- **RS-06-R9** [CONFIRMED 2026-12-24] Published cycles cannot be changed; concurrent saves of one sheet are refused for the second
  person.

## Real-time scenarios
- **A student absent for the lab exam**: entered as AB; the course becomes an arrear (SH-ARR) and is repeated in the next
  practical exam.
- **Two lab batches on different days with different external examiners**: one sheet per section or register range.
- **A record notebook not submitted**: the record mark is 0 (or as the college decides), the practical is still valued.
- **Marks keyed against the wrong student found after upload**: unlock with a reason, correct, upload again.

## Open questions for the owner
- **RS-06-Q1** Lab maxima: is the lab external mark out of 100 converted to 60 (or 40), and what are the record and practical
  maxima in the split mode (for example 20 + 80)?
- **RS-06-Q2** Is project work entered as one total, or as review / report / viva parts?
- **RS-06-Q3** Is the external examiner always from another college for practicals and projects?
- **RS-06-Q4** Can a practical arrear be cleared in a supplementary exam, or only in the next regular practical exam?

## Known app gaps
- (none recorded yet)

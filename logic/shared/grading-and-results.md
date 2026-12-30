# Grading and results (SH-GRD)

Used by: SU-04 Non-Letter Grade Classes, SU-05 Semester Grade Scheme, SU-06 Final Classification Scheme, SU-12 Exam Settings, SU-13 Result Publication, RS-01 Mark Entry, RS-02 Moderation, RS-03 Individual Mark Entry, RS-04 Consolidated Grade Sheet

## Purpose
How the marks of one subject become a result (pass or re-appear), a letter grade and a grade point; how grade points
become GPA and CGPA; and how the CGPA becomes the student's final classification on the degree. Mark scales themselves
(CIA, ESE, VAL) are in SH-MRK; arrears in SH-ARR.

## Rules
- **SH-GRD-R1** [DRAFT] The total of a subject = internal mark (CIA) + end-semester mark (ESE) + any moderation marks.
  Moderation marks count as part of the end-semester mark.
- **SH-GRD-R2** [DRAFT] A subject is **passed** only when all three minimums are met: internal ≥ internal minimum,
  end-semester (with moderation) ≥ end-semester minimum, and total ≥ total minimum. Missing any one is **re-appear**.
  A subject with no internal component (internal maximum 0) is judged on the end-semester and total minimums only.
- **SH-GRD-R3** [DRAFT] Special results, with their grades as set in Exam Settings: absent in the end-semester exam →
  **UA** (grade point 0); re-appear (failed) → **U** (grade point 0); result withheld (malpractice, dues, enquiry) →
  **WH** (no grade point, not counted anywhere until released). A student absent for internals or short of attendance
  (AB / AS in CIA) cannot pass that subject in this attempt: re-appear.
- **SH-GRD-R4** [DRAFT] Until both the internal and the end-semester mark are in, the result is **pending**: no grade,
  no arrear, nothing on the grade sheet.
- **SH-GRD-R5** [DRAFT] A passed subject gets the letter grade and grade point of the band its total falls in, from the
  Semester Grade Scheme that applies to the student's batch (the scheme with the latest "effective from" batch not after
  the student's batch). Bands must not overlap.
- **SH-GRD-R6** [DRAFT] **GPA** of a semester = sum of (credits × grade point) ÷ sum of credits, over that semester's
  subjects. **CGPA** = the same over every subject passed so far, using the grade of the attempt that passed it.
  Subjects marked ALC (additional learning credits) and subjects without credits do not count. Rounded to the decimal
  places set in Exam Settings (2 for batch 2022).
- **SH-GRD-R7** [DRAFT] When an arrear is cleared, the passing attempt's grade replaces the earlier U / UA on the grade
  sheet; the earlier failures stay in the student's attempt history but not in the CGPA.
- **SH-GRD-R8** [DRAFT] The **final classification** comes from the CGPA band of the Final Classification Scheme for
  the batch. Each band has three wordings: **first attempt** (every subject passed at its first appearance), **cleared
  with arrear** (any subject needed more than one attempt, absence included), and **rejoin categories** (students who
  broke their study and rejoined).
- **SH-GRD-R9** [DRAFT] Only results of **published** cycles appear on the grade sheet and count towards CGPA and
  classification. Once a cycle is published its marks cannot be changed except through a formal revaluation / correction.
- **SH-GRD-R10** [DRAFT] A consolidated grade sheet can be printed only when the student has no subject still to clear.

## Worked examples
Batch 2022 grade scheme: 91–100 O (10), 81–90 A+ (9), 71–80 A (8), 61–70 B+ (7), 56–60 B (6), 50–55 C (5), 0–49 U (0).
Theory: CIA 40 (min 20), ESE 60 (min 30), total 100 (min 50).

| CIA | ESE | Total | Result | Grade |
| --- | --- | --- | --- | --- |
| 34 | 52 | 86 | Pass | A+ (9) |
| 28 | 22 | 50 | Re-appear (ESE below 30, though total is 50) | U |
| 18 | 40 | 58 | Re-appear (CIA below 20) | U |
| 25 | AB | — | Absent | UA |
| 25 | 29 + 1 moderation | 55 | Pass (ESE counts as 30) | C (5) |

- GPA: subjects of 3, 3, 4 and 1.5 credits with grade points 9, 8, 7, 10 → (27 + 24 + 28 + 15) ÷ 11.5 = 8.17.
- Classification (batch 2022): CGPA 8.62, every paper passed first time → First Class with Distinction. Same CGPA but
  one arrear (e.g. Bharath Kumar's CS1003 in semester 1, cleared in semester 2) → First Class. CGPA 7.40, first attempt →
  First Class; with an arrear → Second Class. CGPA 5.50 → Pass either way.

## Open questions for the owner
- **SH-GRD-Q1** Does a pass obtained through moderation count as "first attempt" for First Class with Distinction? (The app says yes.)
- **SH-GRD-Q2** Is distinction also limited to completing the programme within the normal 4 years, as in Anna University rules?
- **SH-GRD-Q3** Should the grade of a cleared arrear be capped (some universities cap it), or is it the grade earned?
- **SH-GRD-Q4** Should the "passed on" month be the month the exam was held (APR/MAY 2026) rather than the academic half
  ("Even semester 2025")?

## Known app gaps
- (seen in code 2026-12-23, not yet run) The grade sheet never uses the "rejoin categories" classification: a rejoined
  student is classified as first attempt or cleared-with-arrear only (SH-GRD-R8).

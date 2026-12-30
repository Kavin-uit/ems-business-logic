# Mark scales (SH-MRK)

Used by: SU-02 Subjects, SU-12 Exam Settings, SU-14 Internal Test Settings, EP-14 Internal Marks Processing, RS-01 Mark Entry (Theory / Practical), RS-02 Moderation, RS-03 Individual Mark Entry

## Purpose
Each subject is marked on two parts, internal (CIA) and end-semester (ESE), each with a maximum and a pass minimum.
The answer script is often valued on a different scale from the ESE maximum. These rules say what each column of a
mark sheet means, how a valuation mark becomes the ESE mark, and what may be typed in a mark cell.

## Rules
- **SH-MRK-R1** [DRAFT] Every subject defines, under its regulation: credits; **CIA** max and min (continuous internal
  assessment); **ESE** max and min (end-semester examination); **TOT** max and min (CIA + ESE). Usually CIA max + ESE
  max = TOT max. These come from the Subjects screen and are not changed per exam.
- **SH-MRK-R2** [DRAFT] **VAL** is the mark the examiner gives the answer script, out of the "valued out of" maximum.
  If the subject says "valued out of = Ext. max.", the script is valued out of 100 (or out of the ESE maximum itself
  if that is larger than 100). A subject with no external exam has no VAL.
- **SH-MRK-R3** [DRAFT] **OEX** is an online-exam part of the end-semester mark (often 0). **CON** = VAL + OEX, out of
  the valuation maximum; VAL's own maximum is the valuation maximum less the OEX maximum.
- **SH-MRK-R4** [DRAFT] **ESE** = CON converted to the ESE maximum: CON × ESE max ÷ CON max, rounded to a whole mark,
  halves going up. When CON max equals ESE max, CON is kept as it is (no rounding).
- **SH-MRK-R5** [DRAFT] A **theory cum practical** course's VAL is a weighted mix of its theory part and its practical
  part (each out of the valuation maximum): theory 70 % and practical 30 % unless the course sets its own weightage.
  Absent or withheld in either part stands for the whole course; until both parts are in there is no VAL.
- **SH-MRK-R6** [DRAFT] What may be typed in a CIA cell: a mark, **AB** (absent for the internal assessment) or **AS**
  (shortage of attendance). In a VAL / ESE cell: a mark, **AB** (absent in the end-semester exam) or **WH** (result
  withheld). Lower or upper case is accepted. Anything else is refused: "<text> is not a mark. Enter a number, AB or WH."
- **SH-MRK-R7** [DRAFT] A mark can never be negative or more than its maximum (CIA ≤ CIA max, VAL ≤ VAL max,
  OEX ≤ OEX max).
- **SH-MRK-R8** [DRAFT] Decimal places kept in internal/external marks, totals, grade points, GPA and CGPA are set in
  Exam Settings. Batch 2022: marks and totals 0 decimals, grade point 1, GPA and CGPA 2. A typed mark with more
  decimals is rounded to the allowed places.
- **SH-MRK-R9** [DRAFT] ESE absent (AB) follows the attendance sheet: a student marked absent in End Semester
  Attendance gets AB, not a mark. A student marked present must get a mark (or WH).
- **SH-MRK-R10** [DRAFT] **TOT** = CIA + ESE (+ moderation). Pass rules and grades: see SH-GRD.

## Worked examples
Batch 2022 scales: theory CIA 40 (min 20), ESE 60 (min 30), TOT 100 (min 50); laboratory CIA 60 (min 30), ESE 40
(min 20), TOT 100 (min 50). Both valued out of 100, OEX 0.

| Subject | VAL (of 100) | CON | Calculation | ESE |
| --- | --- | --- | --- | --- |
| Theory | 51 | 51 | 51 × 60 ÷ 100 = 30.6 → round | 31 of 60 (pass) |
| Theory | 49 | 49 | 49 × 60 ÷ 100 = 29.4 → round | 29 of 60 (fail, ESE min 30) |
| Theory | 87.5 | 87.5 | 87.5 × 60 ÷ 100 = 52.5 → halves up | 53 of 60 |
| Laboratory | 38 | 38 | 38 × 40 ÷ 100 = 15.2 | 15 of 40 (fail, ESE min 20) |
| Laboratory | 70 | 70 | 70 × 40 ÷ 100 = 28 | 28 of 40 |
| Theory cum practical | theory 40, practical 91 | 55.3 | 40 × 0.7 + 91 × 0.3 = 55.3, then × 60 ÷ 100 = 33.18 | 33 of 60 |

- VAL typed "ab" → absent (UA). VAL typed "-" or "12a" → refused, nothing saved.
- A paper valued out of 60 itself (CON max = ESE max = 60): no conversion; but with 0 decimal places a typed 45.5 is kept as 46 (SH-MRK-R8).

## Open questions for the owner
- **SH-MRK-Q1** Is "round half up" the college's rule for VAL → ESE, or should the converted mark be kept with decimals until the total?
- **SH-MRK-Q2** Is rounding applied once on the total, or on ESE and again on the total? (Borderline 49.5 totals matter.)
- **SH-MRK-Q3** Are AB in CIA and AS (shortage) treated the same, or does shortage of attendance bar the student from the ESE altogether?
- **SH-MRK-Q4** Is the 70 : 30 theory : practical split the same for every theory cum practical course of regulation 2021?

## Known app gaps
- (none recorded yet)

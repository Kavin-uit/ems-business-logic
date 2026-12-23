# Glossary

Short meanings of the words used across this folder and the EMS screens. Rules are in the other `shared/` files.

## People and offices
- **COE**: Controller of Examinations; the office that runs every exam, from the nominal roll to the grade sheet.
- **HOD**: Head of Department (of a branch).
- **Examiner / valuer**: staff member who values answer scripts. **Q.P. setter**: staff member who sets a question paper.

## Academic structure
- **Programme**: a degree course at a level, e.g. UG B.E. (category ENG).
- **Branch**: a specialisation of a programme with a 3-digit code, e.g. 104 CSE, 106 ECE.
- **Batch**: the students admitted to semester 1 in one year, named by that year (batch 2022).
- **Regulation**: the set of curriculum and grading rules a batch follows (e.g. Regulation 2021); it fixes subjects,
  credits, mark scales and grade schemes.
- **Academic year**: named by its starting year; the 2022 academic year runs mid-2022 to mid-2023 (SH-CAL).
- **Semester**: half an academic year; UG has 8. **Odd / Even**: semesters 1, 3, 5, 7 / 2, 4, 6, 8.
- **Exam cycle**: one exam session (one academic year and half, and a term). **Current cycle**: the one the college is in.
- **End semester exam**: the regular exam of a semester. **Supplementary exam**: an arrears-only exam held after the
  final semester.
- **Subject / course / paper**: one unit of the curriculum with its own code (e.g. CS7001), credits and mark scale.
  **Common (compulsory)** vs **Optional (elective)** subjects.
- **Theory / Practical (laboratory) / Theory cum practical / Project**: kinds of subject, marked differently.
- **Credits**: the weight of a subject in GPA/CGPA (theory usually 3–4, lab 1.5).
- **Lateral entry**: a diploma holder admitted straight to semester 3. **Transfer**: a move to another branch or
  college. **Rejoin**: a return after a break in study. **Mode of admission**: Regular, Lateral, Transfer, Rejoin, ...

## Identity numbers
- **Admission number**: given at admission by the college office.
- **Register number**: the examination number, institution code + year + branch + serial (SH-REG).
- **Dummy number**: a code put on an answer script in place of the register number, so the valuer does not know whose
  script it is.
- **B.R.No.** (bundle / register number on mark sheets): the number of the bundle or cover of answer scripts a mark
  belongs to; used to trace a script back from the valuation. (Meaning not found in the dev code: to be confirmed by
  the owner.)
- **Q.P. code**: the code of one question paper in one exam cycle; an arrear in a later cycle gets a new code (SH-ARR).

## Exam process
- **Nominal roll**: the official list of students and the papers each writes in a cycle.
- **Exam application form**: the student's application to write the papers on the roll, with the fee.
- **Hall ticket**: the admit card listing the student's papers, dates and register number.
- **Seating plan**: who sits where, hall by hall, for each session.
- **Attendance (end semester)**: present / absent per paper and session; absent becomes AB in marks.
- **Internal test**: a test conducted by the department during the semester; feeds the CIA mark.

## Marks (SH-MRK)
- **CIA**: Continuous Internal Assessment, the internal mark. **AS**: shortage of attendance (in CIA).
- **ESE**: End Semester Examination mark, on the subject's external maximum.
- **VAL**: the valuation mark given to the answer script, often out of 100.
- **OEX**: online-exam part of the external mark. **CON**: VAL + OEX, before conversion to ESE.
- **TOT**: total, CIA + ESE (+ moderation).
- **AB**: absent. **WH**: result withheld.
- **Moderation**: a small number of grace marks added by the result committee, within set limits, to let borderline
  candidates pass; counted as ESE marks.
- **Revaluation**: a second valuation of a script on the student's request after results.

## Results (SH-GRD)
- **Pass**: all minimums met. **RA / U**: re-appear (failed). **UA**: absent in the end semester exam. **WH**: withheld.
- **Grade / grade point**: letter and points for the total's band (O = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5, U = 0).
- **GPA**: grade point average of one semester. **CGPA**: cumulative over all passed subjects.
- **Arrear**: a subject failed or missed that must be written again (SH-ARR).
- **First attempt**: every subject passed at its first appearance.
- **Final classification**: First Class with Distinction, First Class, Second Class, Pass, from the CGPA.
- **Non-letter grade class**: a result class for subjects graded without letters (e.g. extra-curricular), pass or re-appear.
- **Result publication**: the act of releasing a cycle's results; after it marks are frozen.
- **Consolidated grade sheet**: the final statement of all subjects, grades, CGPA and classification.
- **ALC**: additional learning credits; subjects whose credits do not count in CGPA.

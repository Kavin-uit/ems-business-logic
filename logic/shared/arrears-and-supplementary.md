# Arrears and supplementary exams (SH-ARR)

Used by: SU-02 Subjects, SU-12 Exam Settings, EP-01 Nominal Roll, EP-02 Exam Application Forms, EP-03 Question Paper Code Assignment, EP-06 Exam Timetable, EP-14 Internal Marks Processing, RS-01 Mark Entry, RS-02 Moderation, RS-04 Consolidated Grade Sheet

## Purpose
A student who does not pass a subject must write it again until they pass. These rules say what makes an arrear, when
it is written again, what marks it carries, and how the supplementary exam after the final semester works.

## Rules
- **SH-ARR-R1** [DRAFT] A subject becomes an **arrear** when the latest decided attempt at it is a re-appear (U) or an
  absence (UA). A pending result or a withheld (WH) result does not make an arrear by itself. A pass clears it.
- **SH-ARR-R2** [DRAFT] Attempts are matched by **subject code**: if the same code is offered again in a later year,
  it is the same paper for arrear purposes.
- **SH-ARR-R3** [DRAFT] An arrear is put on the **very next** cycle's nominal roll automatically, as "Arrear", without
  anyone typing it, and stays on every following roll until it is passed. Exception: a subject marked "re-attempt only
  in its respective odd / even semester" is offered only in end-semester cycles of the same half (an odd-semester
  subject in Odd cycles); it may still be written in a supplementary exam.
- **SH-ARR-R4** [DRAFT] When "enrol regular and arrear subjects mandatorily" is on (Exam Settings), an arrear cannot be
  taken off the roll by hand; when it is off, the COE office may drop it for that cycle.
- **SH-ARR-R5** [DRAFT] An arrear is written on the **arrear fee** of the subject (not the regular exam fee).
- **SH-ARR-R6** [CONFIRMED 2026-12-24] The internal mark (CIA) of an arrear attempt, in a later end-semester exam or
  the supplementary exam, is **carried over automatically** from the student's earlier attempt: nobody re-enters it
  and the student is not assessed again; they write only the end-semester exam.
- **SH-ARR-R6a** [DRAFT] Exam Settings may limit for how many attempts the internal mark is carried; after that the
  student redoes the course internals. (See open questions.)
- **SH-ARR-R7** [DRAFT] A **question paper code belongs to one exam cycle**. An arrear written in a later cycle gets a
  new Q.P. code for that cycle, even when the subject is the same; a code already used in another cycle is refused.
- **SH-ARR-R8** [CONFIRMED 2026-12-24] Moderation is applied only to regular papers of the cycle; an arrear attempt is never moderated.
- **SH-ARR-R9** [DRAFT] A **supplementary exam** is held after the final semester's results for students who still
  have arrears. Its roll holds arrears only, no regular papers. It belongs to the same academic half as the final
  semester (SH-CAL-R3). Students who passed everything are not on it.
- **SH-ARR-R10** [DRAFT] A supplementary exam runs the same chain as any exam (roll, applications, Q.P. code,
  timetable, attendance, dummy numbers, marks, publication), but may skip what does not apply (internal tests,
  seating for very few candidates, moderation). Question paper setting and examiner appointment may reuse the
  arrangements of the paper's earlier exam.
- **SH-ARR-R11** [DRAFT] Clearing an arrear updates the grade sheet with the new grade (SH-GRD-R7) and makes the
  student "cleared with arrear" for classification (SH-GRD-R8).
- **SH-ARR-R12** [CONFIRMED 2026-12-26] When a senior's arrear is a regular paper of a junior batch in the same exam,
  the senior writes it together with the juniors, on the same question paper: one Q.P. code, one date and session. The
  mark and the result still belong to the senior's own batch (SH-CAL-R13).
- **SH-ARR-R12a** [DRAFT] Such a paper has one attendance sheet and one run of dummy numbers, with the students of every
  batch on it.

## Worked examples
From the batch-2022 marks plan:

| Student | Subject | Attempts | What happens |
| --- | --- | --- | --- |
| Bharath Kumar (CSE) | CS1003 | Sem 1 ESE 22 (fail) → Sem 2 ESE 38 (pass) | arrear on the semester-2 roll only |
| Naveen Kumar (ECE) | EC2002 | Sem 2 absent (UA) → Sem 3 ESE 41 (pass) | absence is an arrear like a fail |
| Arun Prasad (CSE) | CS3006 (lab) | Sem 3 ESE 15/40 (fail) → Sem 4 ESE 28 (pass) | labs come back too |
| Gayathri Devi (ECE) | EC5001 | Sem 5 fail → Sem 6 fail → Sem 7 pass | stays on every roll until passed |
| Divya Lakshmi (CSE) | CS7002 | Sem 7 fail → Sem 8 fail → Supplementary JUN/JUL 2026 pass | only candidate of the supplementary exam |

When several batches study together (SH-ARR-R12):

| Student | Subject | Attempts (batch's own semester) | Cleared with |
| --- | --- | --- | --- |
| Bharath Kumar (batch 2022, CSE) | CS2002 | Sem 2 fail → Sem 3 fail → Sem 4 pass | batch 2023, for whom it is a semester 2 paper |
| Balaji Krishnan (batch 2023, ECE) | EC1002 | Sem 1 fail → Sem 2 fail → Sem 3 pass | batch 2024, semester 1 |
| Gokul Nath (batch 2024, CSE) | CS1002 | Sem 1 fail → Sem 2 fail → Sem 3 pass | batch 2025, semester 1 |

- Q.P. codes for one subject: QPCS1003 in semester 1's exam, a new code (e.g. QPCS1003A2) when written as an arrear
  in semester 2's exam, another (QPCS7002S) in the supplementary exam.
- Divya Lakshmi cannot get a printable consolidated grade sheet after semester 8 (one subject not cleared); after the
  supplementary result is published she can.

## Open questions for the owner
- **SH-ARR-Q1** Does a paper that seniors and juniors write together have one attendance sheet and one run of dummy numbers for
  everybody (SH-ARR-R12a)? (The app does so; suggested: yes.)
- **SH-ARR-Q2** For how many attempts is the internal mark carried (Anna University: until passed)? Is there an "improvement of
  internals" option?
- **SH-ARR-Q3** Who may sit a supplementary exam: only final-semester students, or any student with arrears? How many arrears at most?
- **SH-ARR-Q4** If the syllabus/regulation changes, does an arrear student write the old paper or an equivalent new one?
- **SH-ARR-Q5** Is there a maximum period (e.g. programme length + 3 years) after which arrears can no longer be written?

## Known app gaps
- (seen in code 2026-12-23) The app does not carry internal marks: an arrear attempt reads internal marks of its own
  cycle only, so they must be entered again. The Exam Settings value "Attempts to carry internal marks" is not used
  anywhere in the server (SH-ARR-R6).
- (seen 2026-12-24, app 5d09268) **A supplementary candidate can never get a result.** The internal mark is not
  carried, and Internal Marks Processing lists semester cycles only, never a supplementary cycle, so the CIA cannot be
  entered either. The result stays blank: Final Mark Review will not finalize it and Individual Mark Entry refuses
  results not finalized. Seen on Divya Lakshmi (731222104004, CS7002, SUPPLEMENTARY JUN/JUL 2026): VAL 67, ESE 40,
  CIA empty. She can therefore never clear the paper or graduate.

# Academic calendar and exam cycles (SH-CAL)

Used by: SU-03 Students, SU-08 Transfer / Rejoin, SU-12 Exam Settings, EP-01 Nominal Roll, EP-02 Exam Application Forms, EP-06 Exam Timetable, EP-07 Internal Test Timetable, RS-01 Mark Entry, RS-04 Consolidated Grade Sheet, RP-01 Student Strength Abstract

## Purpose
Every exam in the college belongs to an **exam cycle**: one half of one academic year. The cycle decides which
semester each batch is in, and therefore which students and papers are on the roll. These rules say how the calendar
is counted, so every module agrees on "who writes what, when".

## Rules
- **SH-CAL-R1** [DRAFT] An academic year is named by the year it starts in (the 2022 academic year runs from about
  June 2022 to May 2023). It has two halves: the **Odd** half (semesters 1, 3, 5, 7; exams in NOV/DEC of the same
  year) and the **Even** half (semesters 2, 4, 6, 8; exams in APR/MAY of the next calendar year).
- **SH-CAL-R2** [DRAFT] The semester a batch is in during a cycle is: (cycle's academic year − batch year) × 2, plus
  1 for an Odd cycle or plus 2 for an Even cycle. The batch year is the year the students were admitted to semester 1.
- **SH-CAL-R3** [DRAFT] An exam cycle has a term: **End semester** (the regular exam of every semester, regular papers
  plus arrears) or **Supplementary** (an extra exam for arrears only, see SH-ARR). A supplementary cycle belongs to the
  same academic year and half as the end-semester exam it follows, so the batch's semester does not change in it.
- **SH-CAL-R4** [DRAFT] Cycles are ordered in time: by academic year, then Odd before Even, then the end-semester exam
  before its supplementary. "Earlier cycle" and "next cycle" in every other rule mean this order.
- **SH-CAL-R5** [DRAFT] Exactly one cycle is the **current** cycle at any time. The COE office makes a cycle current
  when the college moves into it; screens open on the current cycle by default. Making a cycle current does not change
  any marks or results of other cycles.
- **SH-CAL-R6** [DRAFT] A cycle, once created, is permanent history: it is not edited or deleted, because rolls,
  marks and results hang from it.
- **SH-CAL-R7** [DRAFT] A UG (B.E./B.Tech.) programme has 8 semesters. A cycle that would put a batch past its last
  semester (semester 9 or later) has no regular papers for that batch; its students appear only on supplementary or
  arrear rolls until they clear everything.
- **SH-CAL-R8** [DRAFT] A student who joined later than semester 1 sits with the batch they joined: a **lateral
  entry** student (diploma holders) is admitted to semester 3; a **transfer** or **rejoin** student is admitted to the
  semester recorded on the movement. They are on the rolls only from the cycle in which their batch reaches their
  admitted semester, never on earlier ones.
- **SH-CAL-R9** [DRAFT] A transfer or rejoin is a real-time event: it is recorded when the batch actually reaches that
  semester, not in advance, because recording it changes the student's admitted semester (SH-CAL-R8).

## Worked examples
Batch 2022, UG, 8 semesters (SH-CAL-R2):

| Semester | Cycle (academic year, half) | Exam held | Calculation |
| --- | --- | --- | --- |
| 1 | 2022 Odd | NOV/DEC 2022 | (2022 − 2022) × 2 + 1 = 1 |
| 2 | 2022 Even | APR/MAY 2023 | (2022 − 2022) × 2 + 2 = 2 |
| 3 | 2023 Odd | NOV/DEC 2023 | (2023 − 2022) × 2 + 1 = 3 |
| 4 | 2023 Even | APR/MAY 2024 | 4 |
| 5 | 2024 Odd | NOV/DEC 2024 | 5 |
| 6 | 2024 Even | APR/MAY 2025 | 6 |
| 7 | 2025 Odd | NOV/DEC 2025 | 7 |
| 8 | 2025 Even | APR/MAY 2026 | (2025 − 2022) × 2 + 2 = 8 |
| (supplementary) | 2025 Even, Supplementary | JUN/JUL 2026 | still semester 8; arrears only |
| 9 (none) | 2026 Odd | NOV/DEC 2026 | past semester 8: no regular papers |

- A lateral-entry student of batch 2022 (admitted to semester 3) is first on the roll of the 2023 Odd cycle.
- Meena Kumari (CSE) is transferred CSE → ECE → CSE and rejoined at semester 7 (July–August 2025). She is on every
  roll of semesters 1 to 6 as a regular student; the moves are recorded only when the batch reaches semester 7.

## Open questions for the owner
- Is a lateral entry student's batch the year they joined semester 3 (e.g. 2023) or the batch they sit with (2022)?
  Register numbers and reports depend on it.
- Can two cycles be "current" at once (for example a supplementary exam running while the next semester has begun)?
- Is a cycle's name (e.g. "END SEMESTER NOV/DEC 2022") free text, or must it follow a fixed pattern from year and half?
- A rejoin student who breaks for a year: do they join the next batch (and its regulation) or keep their own?

## Known app gaps
- [FIXED 2026-12-21] (2026-12-18) Internal Test Timetable looked subjects up by the cycle's year instead of the batch
  year, so from semester 3 on no batch could timetable internal tests (reported; see SH-CAL-R2). The devs fixed it:
  it now uses the batch year.
- The grade sheet's "passed on" text uses the academic year of the cycle ("Even semester 2025") although that exam was
  held in APR/MAY 2026; see the open question in SH-GRD.

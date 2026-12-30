# Register numbers (SH-REG)

Used by: SU-01 Programmes & Branches, SU-03 Students, SU-08 Transfer / Rejoin, SU-11 Institution Settings, EP-01 Nominal Roll, EP-08 Seating Plans, EP-13 Dummy Numbering, RS-01 Mark Entry, RS-04 Consolidated Grade Sheet

## Purpose
The register number is the student's examination identity: it is printed on the hall ticket, the nominal roll, the
seating plan, every mark sheet and the grade sheet. It is given once, by the COE office, after admission, and it never
changes for the rest of the student's life in the college.

## Rules
- **SH-REG-R1** [DRAFT] A register number is built from four parts, all digits:
  institution code (4 digits, from Institution Settings) + batch year (last 2 digits) + branch code (3 digits) +
  serial (at least 3 digits, zero-padded). The whole number is 12 to 14 digits long.
- **SH-REG-R2** [DRAFT] Register numbers cannot be generated until the institution code is set, and only for a branch
  whose code is exactly 3 digits. The COE office sees the prefix (institution + year + branch) and confirms it before
  anything is saved; if the prefix has changed since it was confirmed, the run is refused.
- **SH-REG-R3** [DRAFT] Numbers are given per batch and branch, in one run per mode of admission. Within a run the
  students are taken in the chosen order: by default student name A to Z, and for equal names, admission number. (The
  office may instead choose admission-number order, or descending order.)
- **SH-REG-R4** [DRAFT] Each mode of admission has its own range of serials so the groups never mix: Regular 001–200,
  Lateral entry 301–500, Rejoin 501–700, Transfer 701–900, Transfer cum rejoin 901 onwards. A run starts at one more
  than the highest serial already used in that range (or at the start of the range).
- **SH-REG-R5** [DRAFT] A student who already has a register number is never renumbered by a run. Students admitted
  later are numbered after the existing ones, continuing the serial.
- **SH-REG-R6** [DRAFT] A register number is unique across the whole college. A number may be typed by hand (for a
  special case) only if it is 12 to 14 digits and not already in use.
- **SH-REG-R7** [DRAFT] A transfer to another branch does not change the register number; the student keeps the
  number they were first given. (See open questions.)
- **SH-REG-R8** [DRAFT] Lists for exams (nominal roll, attendance, seating, mark sheets, grade sheet lists) are shown
  in register-number order unless a screen says otherwise.
- **SH-REG-R9** [CONFIRMED 2026-12-26] A lateral entry student's number carries the year of the batch they sit with, not
  the year they joined (22 for one who joins batch 2022 in its second year), and its serial starts at 301.
- **SH-REG-R10** [CONFIRMED 2026-12-26] A student who rejoins keeps the register number they had, also when they come back
  into a junior batch: the year part then still shows the batch they were first in.

## Worked examples
Institution code 7312, batch 2022, branch CSE code 104, ECE code 106.

| Student (CSE, name order) | Register number | Parts |
| --- | --- | --- |
| 1st by name | 731222104001 | 7312 · 22 · 104 · 001 |
| 2nd by name | 731222104002 | 7312 · 22 · 104 · 002 |
| 6th by name | 731222104006 | 7312 · 22 · 104 · 006 |

- ECE's first student is 731222106001: the serial restarts for each branch.
- Two students both named "Arun Kumar": the one with the smaller admission number gets the smaller serial.
- A lateral entry student joining CSE gets 731222104301; a second one, 731222104302.
- A student admitted late in semester 1 after the regular run: their serial is the next free regular number (e.g. 007),
  even if their name sorts earlier; existing numbers are not shifted.
- Run attempted before Institution Settings has an institution code: refused, nothing is numbered.

## Open questions for the owner
- **SH-REG-Q1** When a student transfers to another branch, do they keep their register number or get a new one in the new branch
  (with the Transfer range 701+)? The app gives a Transfer range, which suggests a new number.
- **SH-REG-Q2** When does anyone get a number from the Rejoin range (501–700, SH-REG-R4), if a student who rejoins keeps the old one
  (SH-REG-R10)?
- **SH-REG-Q3** Is the Regular range limit of 200 per branch enough, and what happens when a branch has more than 200 students?
- **SH-REG-Q4** Must the name order follow the name as on the school certificate (initials first or last)?

## Known app gaps
- (none recorded yet)

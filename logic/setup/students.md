# Students (SU-03)

Menu: Setup · Dev screen: `apps/client/src/features/students`, `apps/server/src/students` · Automation: `tests/setup/03-students.spec.ts`

## Purpose
Students is the admission register of the college for exams: every student of every batch and branch, with the
identity, admission and status details that decide which exams they write and what is printed on their hall ticket,
mark statement and grade sheet.

## Who uses it
- **Admission / COE office**: enters or imports the batch after admission, generates register numbers, keeps status up
  to date (break, discontinued).
- **Class advisor**: corrects names and personal details.
- **Read-only users**: see the record, but not parent contact or government ID numbers.

## Before you start
- The branch exists for the batch (SU-01), and the batch and regulation are listed (SU-17).
- The institution code is set (Institution Settings, SU-12) before register numbers are generated (SH-REG).

## What it keeps
One record per student: batch, branch, admission number and date, roll number, section, register number, name,
initial, name in Tamil, gender, date of birth, blood group, community, parent / guardian and address, phone, email,
Aadhaar, EMIS, UMIS and ABC ID, boarding, admission quota (Management, Government merit, 7.5, Sports, ...), mode of
admission (Regular, Lateral, Transfer, Rejoin, Transfer cum rejoin), semester admitted, regulation, status (Alive,
Break, Discontinued) with the semester it applies from, NCRF eligibility, photo and remarks.

## Rules
- **SU-03-R1** [DRAFT] The admission number is unique across the college, and is stored in capitals.
- **SU-03-R2** [DRAFT] The register number is unique across the college; it is the institution code + batch (2 digits)
  + branch code (3 digits) + serial, 12 to 14 digits in all (SH-REG). It is generated per branch in name order (then
  admission number), only for students who do not have one yet.
- **SU-03-R3** [DRAFT] A student's batch and branch never change by editing: a move is a transfer or rejoin (SU-09),
  which keeps history.
- **SU-03-R4** [DRAFT] The semester admitted decides the first exam cycle the student appears in: a lateral entrant
  (semester 3) or a rejoiner is not on earlier rolls (EP-01-R2).
- **SU-03-R5** [DRAFT] Only students whose status is Alive are on nominal rolls. Break and Discontinued apply from the
  status semester.
- **SU-03-R6** [DRAFT] A student with registrations or results cannot be deleted; set the status to Discontinued
  instead.
- **SU-03-R7** [DRAFT] The date of birth is a real date between 1940 and today; Aadhaar is 12 digits; email must be
  valid.
- **SU-03-R8** [CONFIRMED 2026-12-30] Parent and contact details (parent name and relation, address, phone, email) and ID
  numbers (Aadhaar, EMIS, UMIS, ABC ID) are seen, changed and exported only by users with Full access to Students. A user
  with Read access sees the rest of the record, but not these.
- **SU-03-R9** [DRAFT] A "regular" student is one admitted in semester 1 by Regular mode; Transfer, Rejoin and Lateral
  students are counted as non-regular in strength reports (RP-01).
- **SU-03-R10** [CONFIRMED 2026-12-24] A lateral entry student is entered in the batch they sit with, semester admitted 3:
  one who joins the second year in 2023 goes into batch 2022 (SH-CAL-R11), and gets a register number of that batch
  (SH-REG-R9).
- **SU-03-R11** [CONFIRMED 2026-12-26] Each department admits 100 students in every batch.
- **SU-03-R12** [CONFIRMED 2026-12-30] A student's photo may be any picture, also a large one from a phone: it is made
  passport size and saved small. A file that is not a picture is refused.

## Real-time scenarios
- **Name correction after semester 2 (spelling as per the 10th certificate)**: the name is corrected here; every future
  mark statement and the grade sheet print the new name; already printed statements are re-issued on request.
- **Late admission in September**: the student is added to the batch; register numbers already issued do not change,
  so the latecomer gets the next free number, not one in name order.
- **A student discontinues in semester 4**: status Discontinued from semester 4; they drop off rolls from then on, and
  their results so far stay.
- **Lateral entry from a diploma**: mode Lateral, semester admitted 3, NCRF eligibility Diploma.

## Open questions for the owner
- **SU-03-Q1** Are the 100 students of a department split into two sections of 50, and how are they put into sections? (The
  automation data uses sections A and B of 50.)
- **SU-03-Q2** When register numbers are generated after a late admission, should the latecomer take the next free number, or must
  numbers stay in strict name order (renumbering others)? Renumbering after hall tickets are issued seems unsafe.
- **SU-03-Q3** Is "regular student" decided by the mode of admission alone, or by "admitted in semester 1 and never moved"?
- **SU-03-Q4** Who may correct a name after the grade sheet is printed, and must the old name be kept for audit?

## Known app gaps
- (reported) On an empty system the Academic year filter offers only the current year plus years that already have
  students, so the first student of an older batch cannot be added from the form (Excel import works).
- (2026-12-16) The form shows no field message when Full name, Admission no., Email or Aadhaar is refused; the save just
  does not happen.

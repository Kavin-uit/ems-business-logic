# Nominal Roll (EP-01)

Menu: Exam Preparation · Dev screen: `apps/client/src/features/nominal-roll`, `apps/server/src/nominal-roll` · Automation: `tests/exam-preparation/01-nominal-roll.spec.ts`

## Purpose
The nominal roll is the official list of who writes which papers in one exam cycle: every eligible student of a batch
and branch, with the subjects they are registered for (their own semester's subjects, and any arrears they carry).
Everything after it (application forms, Q.P. codes, timetable, seating, attendance, dummy numbers, marks, results)
works only on the students and papers on the roll.

## Who uses it
- **COE office**: builds and saves the roll of each batch and branch for the cycle, before the exam application forms.
- **HOD / class advisor**: checks that the students and electives listed are right.

## Before you start
- The exam cycle exists and is the current one (Exam Settings, SH-CAL).
- Students exist with their batch, branch and register numbers (Students).
- The batch's subjects for the semester exist (Subjects), including electives.
- Transfers and rejoins that affect the semester are recorded (Transfer / Rejoin Handling).

## What it keeps
One roll per exam cycle, batch and branch. Each line of the roll is a student, with each subject they are registered
for and how: **Regular** (the subject of their current semester) or **Arrear** (a subject of an earlier semester not
yet passed).

## Rules
- **EP-01-R1** [DRAFT] A student is on a cycle's roll only if the cycle is one of their programme's semesters: the
  semester is worked out from the batch and the cycle (SH-CAL-R2). A batch past its last semester (8 for UG) has an
  empty roll.
- **EP-01-R2** [DRAFT] A student who joined later than semester 1 (lateral entry, transfer, rejoin) appears only from
  the semester they were admitted to; they are not on the rolls of earlier cycles.
- **EP-01-R3** [DRAFT] Every compulsory subject of the student's current semester is registered as Regular. An
  elective (Optional) subject is registered only for the students who chose it.
- **EP-01-R4** [DRAFT] Every subject the student has not yet passed from an earlier semester is added to the next
  roll as an Arrear, by itself, without anyone typing it (SH-ARR-R1).
- **EP-01-R5** [DRAFT] A supplementary exam's roll holds arrears only (no regular subjects).
- **EP-01-R6** [DRAFT] A student who has moved to another batch or branch since the roll was opened cannot be saved
  on it; the roll must be reloaded. Two people editing the same roll: the second save is refused, so nobody overwrites
  another's changes without knowing.
- **EP-01-R7** [CONFIRMED 2026-12-24] The saved roll of a past exam stays viewable: every exam cycle that has a roll can
  be chosen and its roll opened, however far the batch has moved on.

## Real-time scenarios
- **A student fails one paper in semester 1**: in the semester 2 cycle they are on the roll with their semester 2
  subjects as Regular and the failed paper as Arrear.
- **A student was absent for a paper**: the same as a failure: the paper comes back as an arrear in the next cycle.
- **A student transfers in at semester 7**: they are on the semester 7 and 8 rolls only.
- **Regular vs non-regular students**: a student whose mode of admission is Transfer or Rejoin is counted as
  non-regular in strength reports, but is still on the roll like everyone else.

## Open questions for the owner
- **EP-01-Q1** When a student has an arrear and the subject's syllabus changed (new regulation), do they write the old paper or the
  new equivalent?
- **EP-01-Q2** Can a student be kept off the roll for a cycle (detained for attendance shortage, fee not paid), and who decides?

## Known app gaps
- (2026-12-24) Past rolls cannot be opened (EP-01-R7): "For the exam held" offers only the batches' years and the current
  cycle's year (2022 and 2025), so the saved 2023 and 2024 rolls (semesters 3 to 6) are out of reach. Seen on screen,
  app main 5d09268. With batches 2023 and 2024 in the college their years are on the list too, which hides the gap
  without fixing it.
- (2026-12-26) **The batch jumps to the newest one by itself.** When the major is chosen while the roll of a batch just
  chosen is still loading, the screen drops that batch and shows the newest batch's roll. Seen with batch 2022 and then
  ECE: batch 2023's ECE roll came up, ready for Auto and Save. It takes two batches and a quick choice, or a slow
  network. App main 5d09268.

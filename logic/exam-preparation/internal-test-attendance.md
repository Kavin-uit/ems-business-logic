# Internal Test Attendance (EP-12)

Menu: Exam Preparation · Dev screen: `apps/client/src/features/test-attendance`, `apps/server/src/test-attendance` · Automation: `tests/exam-preparation/11-internal-test-attendance.spec.ts` (stub; covered in the full flow)

## Purpose
Records who was present and who was absent at each paper of an internal test (CIA-I, CIA-II, model), so absentees get
AB for that test's mark and can be considered for a retest.

## Who uses it
- **Invigilator / class advisor**: marks absentees on the printed attendance sheet in the hall.
- **COE office / internal exam cell**: enters the sheet, prints the absentee list for the HOD.

## Before you start
- The paper is on the internal test timetable with a date and session (EP-08).
- A seating plan for the test session is optional; when saved, the sheet shows each student's hall and seat (EP-09).

## What it keeps
For each cycle, test and subject: each student's Present / Absent, who entered it and when.

## Rules
- **EP-12-R1** [CONFIRMED 2026-12-24] Attendance is taken only for papers on the test's timetable (written papers: Theory and
  Theory-cum-practical, EP-08-R2). A subject taken off the timetable can no longer take attendance.
- **EP-12-R2** [CONFIRMED 2026-12-24] The students on the sheet are those who write the subject: the students of the branch in that
  semester (for an elective, those who chose it). A student who does not write the subject cannot be marked.
- **EP-12-R3** [CONFIRMED 2026-12-24] Everyone is present until marked absent; saving replaces the whole sheet of that paper.
- **EP-12-R4** [DRAFT] An absent student's test mark is AB, not zero (SH-MRK). Whether AB counts as zero in the CIA
  average is decided by the internal mark rules (EP-15).
- **EP-12-R5** [DRAFT] A student absent on medical or on-duty grounds (sports, symposium) is still recorded absent;
  the reason and any retest are handled outside this sheet (see questions).

## Real-time scenarios
- **Student on OD for an inter-college event**: marked absent; the HOD may allow a retest, whose mark replaces AB.
- **Student arrives 40 minutes late**: present if allowed to write (college rule on late entry).
- **Test postponed by a day after attendance sheets were printed**: the paper is re-dated (EP-08); the sheet is
  taken on the new date.
- **Student wrongly marked absent**: the COE re-enters the sheet; the change replaces the old one.

## Open questions for the owner
- **EP-12-Q1** Is there a retest for students absent from an internal test (medical / OD), and how is its mark recorded?
- **EP-12-Q2** Does internal test attendance count towards the attendance percentage that decides eligibility (AS, shortage)?
- **EP-12-Q3** How late may a student enter an internal test and still be marked present?
- **EP-12-Q4** MODEL has no attendance in Internal Test Settings, yet this screen still lists its papers and lets attendance be
  taken. Should a test without attendance be offered here at all? (seen 2026-12-24)

## Known app gaps
- The sheet lists every student of the branch and semester (no nominal roll is used), so an elective's sheet also
  holds students who did not choose it (EP-12-R2; seen 2026-12-23 in the dev code, confirmed on screen 2026-12-24: the CS5004 sheet lists all 6 CSE
  students though nobody registered for it).
- (2026-12-26, app main 5d09268) **A past sheet shows the class as it is today, not who wrote the test** (EP-12-R2).
  After the four-year run, 66 of the 404 saved sheets show other students: Vasanth Kumar, who joined in semester 3, is on
  semester 1's sheets as present; Manoj Prabhu, now with batch 2024, is missing from batch 2023's sheets and shown as
  present on batch 2024's. The attendance saved at the time is still stored, but Save would replace it with what the
  sheet shows (dev code).

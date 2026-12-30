# Internal Test Settings (SU-15)

Menu: Setup · Dev screen: `apps/client/src/features/internal-tests`, `apps/server/src/internal-tests` · Automation: `tests/setup/14-internal-test-settings.spec.ts`

## Purpose
During a semester, students write internal tests (CAT 1, CAT 2, model exam) that make up the internal (CIA) mark. This
module defines which tests the college holds for a programme level, what each test has (marks, TQA, attendance), and
the maximum marks for theory, practical and project papers.

## Who uses it
- **COE office / academic coordinator**: defines the tests at the start of a regulation.
- **Internal Test Timetable, Attendance and Internal Marks Processing** (EP-08, EP-12, EP-15) use them.

## Before you start
- The programme level exists (Programmes & Branches, SU-01).

## What it keeps
For each programme level, a list of tests: code, name, whether it has marks, TQA (teacher quality assessment /
assignment), attendance; for theory, practical and project papers, the test maximum, TQA maximum and hours-per-mark;
the attendance closure date and prescribed hours; and a general code and name.

## Rules
- **SU-15-R1** [DRAFT] A test code is unique within its programme level.
- **SU-15-R2** [DRAFT] A test belongs to one programme level for good; it does not move by editing.
- **SU-15-R3** [DRAFT] Maximum marks are whole numbers from 0 to 1000; a test is written on its own scale and the
  internal mark of a subject is worked out on the subject's scale (SH-MRK).
- **SU-15-R4** [DRAFT] A test that has attendance is used for test attendance; after its attendance closure date no
  attendance may be entered or changed.
- **SU-15-R5** [DRAFT] A test cannot be deleted once marks or attendance have been entered for it.
- **SU-15-R6** [DRAFT] The same tests serve every semester of the level; each cycle dates them separately in the
  Internal Test Timetable.

## Real-time scenarios
- **Regulation adds a third CAT**: a new test is added for the level; earlier semesters' marks are untouched.
- **A test is cancelled because of a strike**: no marks are entered; the internal mark is computed from the remaining
  tests as the regulation allows.
- **A student misses CAT 1 for medical reasons**: a retest is held; the retest mark replaces the absent one (see open
  questions).

## Open questions for the owner
- **SU-15-Q1** How are test marks converted into the subject's internal mark (best two of three, average, weightage)? The app
  currently takes the internal mark as typed.
- **SU-15-Q2** Is a retest a separate test record, or a second attempt on the same test?
- **SU-15-Q3** What does "hours / mark" mean in this college: attendance hours that earn one internal mark?

## Known app gaps
- (none recorded yet)

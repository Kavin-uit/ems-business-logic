# Student Strength Abstract (RP-01)

Menu: Reports · Dev screen: `apps/client/src/features/strength-report`, `apps/server/src/strength-report` · Automation: `tests/reports/01-student-strength-abstract.spec.ts`, data `test-data/reports/student-strength.data.ts`

## Purpose
A one-page count of how many students write the exams of a cycle, per degree, branch and batch, split into male and
female, with totals. It is sent to the university and used to plan halls, question paper copies and answer booklets.

## Who uses it
- **COE office**: prints or exports it after the nominal rolls are saved, and sends it on.
- **Principal / university**: read it.

## Before you start
- The nominal rolls of the cycle are saved (Nominal Roll).
- Students' gender is recorded (Students).

## What it keeps
Nothing; it is worked out from the saved nominal rolls each time. Columns: S.No, Degree / Branch, Batch, M, F, Not
stated, Total, and a grand total line. Excel export.

## Rules
- **RP-01-R1** [DRAFT] It counts students on the saved nominal rolls of the chosen cycle; a branch or batch with no saved
  roll does not appear. With no rolls it says "No students are on the nominal rolls of this exam cycle."
- **RP-01-R2** [DRAFT] A student is counted once per roll, however many papers (regular and arrear) they write.
- **RP-01-R3** [DRAFT] Every student on the roll counts, regular or not (transfer, rejoin, lateral entry).
- **RP-01-R4** [DRAFT] Students whose gender is not recorded are counted under "Not stated", never dropped.
- **RP-01-R5** [DRAFT] Lines are in the order of the programme tree, newest batch first within a branch.
- **RP-01-R6** [DRAFT] The cycle defaults to the current one; any earlier cycle can be chosen.

## Real-time scenarios
- **A student transfers from CSE to ECE in semester 7**: from the semester 7 cycle they count in ECE, not CSE.
- **Supplementary exam**: only students with arrears are on its roll, so the abstract is small.
- **A student discontinued after the roll was saved**: they still count until the roll is corrected.

## Open questions for the owner
- **RP-01-Q1** Should the abstract also split regular and non-regular (transfer, rejoin, lateral) students, or by category (OC, BC,
  MBC, SC/ST) as the university form asks?
- **RP-01-Q2** Should arrear-only candidates be shown separately from students writing their current semester?
- **RP-01-Q3** Is the abstract per cycle enough, or is a per-day (per-session) strength needed for hall planning?

## Known app gaps
- (none recorded yet)

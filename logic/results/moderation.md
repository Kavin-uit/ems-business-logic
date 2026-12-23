# Moderation Marks (RS-01)

Menu: Results · Dev screen: `apps/client/src/features/moderation/ModerationPage.tsx`, `apps/server/src/moderation` · Automation: `pages/results/ModerationPage.ts`, data `test-data/results/moderation.data.ts` (full flow only; own spec is a stub)

## Purpose
After the results are reviewed, the result passing board may give a few grace marks to students who failed a paper
narrowly, within limits set by the board. This module works out who is eligible and how many marks each needs, shows
the pass percentage before and after, and applies or reverses the moderation as one recorded decision.

## Who uses it
- **COE**: runs the analysis with the board's limits, applies it after the board meeting, reverses it if needed.
- **Result passing board / Principal**: decides the limits and approves the list.

## Before you start
- Results of the semester are finalized on Final Mark Review (RS-04).
- The semester grade scheme exists (SH-GRD).

## What it keeps
**Moderation runs**: cycle, batch, degree (level), semester, the limits used (marks per semester, marks per subject),
number of students, total marks given, who applied it and when, and if reversed, who and when. On each student-paper
result: the moderation marks added and the run they came from.

## Rules
- **RS-01-R1** [DRAFT] Moderation is decided per cycle, batch, degree and semester, with a maximum of marks per student
  per semester (1 to 50, the app suggests 5) and optionally a maximum per subject.
- **RS-01-R2** [DRAFT] A student is eligible only if they failed exactly one subject of that semester, and the marks
  needed to pass that subject are within the limits.
- **RS-01-R3** [DRAFT] The marks needed are the larger of what the end semester minimum and the total minimum still
  require. Moderation cannot help when the internal mark is missing, absent or below its minimum, or when the student
  was absent or withheld in the end semester exam.
- **RS-01-R4** [DRAFT] Moderation marks count as end semester marks: they are added to ESE and to the total, and the
  grade is worked out again (SH-GRD).
- **RS-01-R5** [DRAFT] Only finalized results count. A student with any subject of the semester not finalized yet is
  left out, and the screen says how many were left out.
- **RS-01-R6** [DRAFT] Moderation applies to the semester's own (regular) subjects; arrear papers are not moderated.
- **RS-01-R7** [DRAFT] One applied run per scope. To apply again with other limits, the last run must be reversed first;
  reversing removes exactly the marks that run gave.
- **RS-01-R8** [DRAFT] The screen shows pass percentage before and after moderation, by course, by subject and overall,
  for the board's report.
- **RS-01-R9** [DRAFT] After publication moderation cannot be applied or reversed.

## Real-time scenarios
- **Board meeting allows up to 5 marks**: a student with 47 total (needs 50) in one subject gets 3 marks and passes; a
  student who failed two subjects gets nothing.
- **Board changes its mind to 3 marks**: reverse the run, apply again with 3.
- **A student was absent for the failed subject**: not eligible.
- **A mark is corrected after moderation**: the result must be re-finalized; the moderation run should be reviewed.

## Open questions for the owner
- What is this college's moderation policy: marks per semester, per subject, only one failed subject, or more?
- Are arrear and supplementary candidates ever moderated?
- Can moderation lift a grade (for example from C to B) or only turn a fail into a pass?
- Is moderation given on the end semester minimum, on the total, or on both?

## Known app gaps
- (none recorded yet; the app calls its rules "the first version", to be confirmed against the policy above)

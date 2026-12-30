# Result Publication (SU-14)

Menu: Setup · Dev screen: `apps/client/src/features/results/ResultPublicationPage.tsx`, `apps/server/src/results` · Automation: `tests/setup/13-result-publication.spec.ts`

## Purpose
Result Publication decides when the results of an exam cycle become visible to students. The COE marks a cycle as
published and gives the publication date; from that date students can see their results and grades.

## Who uses it
- **Controller of Examinations**: publishes each cycle after results are passed by the result passing board.
- **Exam office staff**: may be allowed to publish for a limited time through a privilege override (SU-16).

## Before you start
- The exam cycle exists (Exam Settings, SU-13).
- Results of the cycle are processed and checked (Results menu).

## What it keeps
One line per exam cycle: year, Odd/Even, term, name, whether it is published, and the publication date. A cycle with
no line saved is not published.

## Rules
- **SU-14-R1** [DRAFT] A published cycle must have a publication date.
- **SU-14-R2** [DRAFT] Results are visible to students only when the cycle is published **and** the publication date
  has arrived ("live"). A future date holds them back until that day.
- **SU-14-R3** [DRAFT] A cycle should be published only after every result of the cycle is final (marks entered,
  moderation done, results processed).
- **SU-14-R4** [DRAFT] Publishing affects only what students see; the office still sees every result before and after.
- **SU-14-R5** [DRAFT] Results published become the basis of the next cycle's arrears (SH-ARR); a change after
  publication is a correction (revaluation, malpractice decision) and must be recorded.
- **SU-14-R6** [DRAFT] Several cycles can be saved in one step; if any of them no longer exists, nothing is saved.

## Real-time scenarios
- **Results ready on 10 January, to be announced on 15 January**: published with date 15 January; students see nothing
  until that morning.
- **A mistake found an hour after publication**: the cycle is unpublished, the result corrected, then published again.
- **A student's result is withheld for malpractice**: the cycle is still published; that student's paper shows WH.
- **Supplementary results (Jun/Jul)**: published separately from the regular cycle.

## Open questions for the owner
- **SU-14-Q1** Can a published cycle be unpublished after students have seen it, and who may do so?
- **SU-14-Q2** Should publication be refused while any paper of the cycle still has marks missing?
- **SU-14-Q3** Is the publication date a date only, or should it include a time (results often go live at a set hour)?

## Known app gaps
- (none recorded yet)

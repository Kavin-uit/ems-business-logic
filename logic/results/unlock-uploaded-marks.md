# Unlock Uploaded Marks (RS-07)

Menu: Results (a permission, not a screen) · Dev screen: the Unlock button on `TheoryMarkEntryPage.tsx` and `PracticalMarkEntryPage.tsx`; `apps/server/src/external-marks` (`unlock`) · Automation: the "opened again" tests of `tests/results/02-practical-mark-entry.spec.ts`; the supplementary sheet in `tests/results/01-theory-mark-entry.spec.ts`

## Purpose
Uploaded marks are locked so that nobody can quietly change a student's mark. This permission lets a trusted person
reopen an uploaded theory or practical sheet when a genuine mistake is found, leaving a reason on record.

## Who uses it
- **COE (or whoever the COE names)**: given this permission under User Privileges; unlocks a sheet with a reason.
- **Everyone else at the camp**: can save drafts and upload, but cannot unlock.

## Before you start
- The sheet has been uploaded (RS-05 or RS-06).
- The user has the "Unlock Uploaded Marks" permission (User Privileges).

## What it keeps
Per unlock: the sheet, who unlocked it, when, and the reason (5 to 300 characters). The sheet goes back to Draft.

## Rules
- **RS-07-R1** [DRAFT] Only users given this permission can unlock; others do not see the action.
- **RS-07-R2** [DRAFT] An unlock always needs a written reason (at least 5 characters), kept in the audit history.
- **RS-07-R3** [DRAFT] Only an uploaded sheet can be unlocked; a draft is already open.
- **RS-07-R4** [DRAFT] Unlocking reopens the sheet for correction; the corrected marks count only after they are
  uploaded again, and re-uploaded results must be finalized again on Final Mark Review (RS-04).
- **RS-07-R5** [DRAFT] Once the cycle's results are published, nothing can be unlocked; results must be unpublished
  first, which is itself a controlled act (Result Publication).

## Real-time scenarios
- **Wrong mark uploaded, found the same week**: the COE unlocks with "mark foil re-totalled, Q12 entered as 6 not 16",
  the clerk corrects and uploads again.
- **Found after publication**: the results must be unpublished (or a revaluation route used), then unlock and correct.
- **A staff member asks to unlock to "adjust" a mark without a reason on paper**: refused; the reason is mandatory and
  the audit shows who did it.

## Open questions for the owner
- **RS-07-Q1** Who should hold this permission: only the COE, or also the Deputy COE / camp officer?
- **RS-07-Q2** Should an unlock need a second person's approval (maker-checker)?
- **RS-07-Q3** Should the student's old and new marks be printed in an amendment report for the board?

## Known app gaps
- (none recorded yet)

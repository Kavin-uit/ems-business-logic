# Final Mark Review (Consolidated) (RS-04)

Menu: Results · Dev screen: `apps/client/src/features/mark-entry/MarkEntryPage.tsx`, `apps/server/src/mark-entry` · Automation: `pages/results/MarkEntryPage.ts`, data `test-data/results/mark-entry.data.ts` (full flow only; own spec is a stub)

## Purpose
The one place where the COE sees, for a batch and branch in an exam cycle, every paper of every student with all its
marks together: internal (CIA), valuation (VAL), converted end semester mark (ESE), total, grade and result. After
checking, the COE **finalizes** the results; only finalized results go on to moderation, corrections and publication.

## Who uses it
- **COE / Deputy COE**: reviews the consolidated sheet, exports it for the result passing board, and finalizes.
- **Result passing board**: reads the exported sheet.

## Before you start
- Internal marks are processed (Internal Marks Processing).
- Theory and practical marks are uploaded (RS-05, RS-06).
- The semester grade scheme for the batch exists (Semester Grade Scheme, SH-GRD).

## What it keeps
Nothing new except the **finalized** mark (who finalized, when) on each student-paper result. The columns are read
from other modules: dummy no., register no., Q.P. code, subject, credits, CIA max/min/mark, ESE max/min, OEX (online
exam), VAL, CON (VAL + OEX), ESE, moderation, TOT, result (PASS / RA / AB / WH), grade, grade point. Filters: cycle,
batch, branch, regular / arrear / both, Q.P. code.

## Rules
- **RS-04-R1** [DRAFT] ESE = CON converted to the end semester maximum, rounded to a whole mark, halves up
  (51 of 100 → 30.6 → 31 of 60). When the two maxima are the same the mark is kept as it is (SH-MRK).
- **RS-04-R2** [DRAFT] TOT = CIA + ESE + moderation marks. A pass needs CIA, ESE (with moderation) and TOT each at or
  above their minimum; the grade comes from the semester grade scheme on the total (SH-GRD).
- **RS-04-R3a** [CONFIRMED 2026-12-23] A student marked absent in End Semester Attendance (EP-13-R5) gets AB
  automatically: VAL shows AB, result AB, grade UA, grade point 0, with no mark typed anywhere. Such a result is
  complete (not pending) and is finalized by Update like any other.
- **RS-04-R3** [DRAFT] Withheld gives WH (no grade until decided); internal AB or AS (attendance shortage) cannot pass
  (SH-MRK).
- **RS-04-R4** [CONFIRMED 2026-12-24] A result with a mark still missing is **pending** and cannot be finalized.
- **RS-04-R5** [CONFIRMED 2026-12-24] **Update** finalizes every result shown that is complete and not yet finalized; already
  finalized ones are left alone. Nothing to finalize is refused with a message.
- **RS-04-R6** [CONFIRMED 2026-12-24] Any later change to a result's internal mark or uploaded end semester mark removes its finalized
  mark: it must be reviewed and finalized again.
- **RS-04-R7** [DRAFT] Only finalized results are used by Moderation (RS-01) and can be corrected on Individual Mark
  Entry (RS-02).
- **RS-04-R8** [CONFIRMED 2026-12-24] Once the cycle's results are published, nothing here can be finalized or changed; the results
  must be unpublished first (Result Publication).
- **RS-04-R9** [DRAFT] Marks are not typed on this screen; it is a review, with an Excel export of the same sheet.

## Real-time scenarios
- **A student failed one paper**: RA shows; after review it is finalized and the paper becomes an arrear (SH-ARR).
- **Wrong VAL spotted during review**: the theory sheet is unlocked (RS-07), corrected and re-uploaded; the row comes
  back unfinalized and is finalized again.
- **A late CIA correction after finalizing**: the row loses its finalized mark and must be finalized again.
- **A student absent for a theory paper**: should show AB, UA — but see Known app gaps.

## Open questions for the owner
- **RS-04-Q1** Is the ESE rounding (halves up, to a whole mark) the university's rule, or should ESE keep decimals?
- **RS-04-Q2** Who may finalize: COE alone, or also the Deputy COE? Is a result passing board approval recorded?
- **RS-04-Q3** Revaluation / retotalling: there is no screen for it; should a revalued mark come through here, and does it replace
  or only raise the old mark?

## Known app gaps
- (2026-12-23) A student marked absent in the end semester attendance has no dummy number, so no theory sheet row and
  no VAL. This screen will not finalize a result without marks, and Individual Mark Entry refuses non-finalized
  results, so an absentee can never be given AB for a written paper. Seen on app main 5d09268.

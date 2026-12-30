# Transfer and Rejoin Handling (SU-09)

Menu: Setup · Dev screen: `apps/client/src/features/movements`, `apps/server/src/movements` · Automation: `tests/setup/08-transfer-rejoin-handling.spec.ts`

## Purpose
Students move: a branch change after the first year, a transfer to a later batch, or a return after a break
(medical, financial). This module records each move as permanent history and places the student in their new batch and
branch from a stated semester, so the rolls, results and classification treat them correctly.

## Who uses it
- **COE office / Principal's office**: records the move once the order is issued, with the order reference.

## Before you start
- The student exists (Students, SU-03).
- The target batch and branch exist (SU-01), and the batch is listed (SU-17).

## What it keeps
For each move: type (Transfer or Rejoin), date, from batch and branch, to batch and branch, the semester joined,
regulation, reference (e.g. the order number) and remarks. The student's own record then shows the new batch and
branch, mode of admission (Transfer / Rejoin) and semester admitted.

## Rules
- **SU-09-R1** [DRAFT] Only an active (Alive) student can be transferred. Only a student on Break or Discontinued can
  rejoin. After either move the student is Alive in the new batch and branch.
- **SU-09-R2** [DRAFT] A move to the same batch and branch the student is already in is refused.
- **SU-09-R3** [DRAFT] A recorded move is permanent: it cannot be deleted, and the student can no longer be deleted.
- **SU-09-R4** [DRAFT] The move sets the student's semester admitted to the semester joined; the student is then on
  rolls only from that semester (EP-01-R2), so a move is recorded when it happens, never backdated before semesters
  already conducted.
- **SU-09-R5** [DRAFT] The move changes the mode of admission, so the student counts as non-regular in strength
  reports from then on (RP-01), but stays on rolls like everyone else.
- **SU-09-R6** [DRAFT] Results earned before the move stay with the student. Subjects of the old branch that have an
  equivalent in the new one are carried; others become courses to clear (equivalence, see open questions).
- **SU-09-R7** [DRAFT] A rejoined student is classified under the rejoin column at graduation (SU-06-R5).
- **SU-09-R8** [DRAFT] The register number normally stays the same after a move (SH-REG). For a rejoin this is
  confirmed (SH-REG-R10).
- **SU-09-R9** [CONFIRMED 2026-12-24] A student who comes back after a year's break rejoins with the junior batch, in the
  semester that batch is starting (SH-CAL-R12).

## Real-time scenarios
- **Branch change after year 1 (ECE → CSE) on merit**: Transfer, semester 3, same batch; ECE semester 1–2 results stay.
- **A student takes a year off for illness after semester 4**: status Break; next year Rejoin into the next batch at
  semester 5, so they sit semester 5 with the juniors.
- **Batch 2022 test case**: Meena Kumari (22CSE006) moves CSE → ECE → CSE and rejoins after a break, all in semester 7
  (references E2E-TR-001, E2E-TR-002, E2E-RJ-001).
- **Batch 2023 test case**: Manoj Prabhu (23CSE005) goes on a break after semester 2, stays away for the 2024 academic
  year, and rejoins in July 2025 with batch 2024, which is starting semester 3 (reference E2E-RJ-23CSE005).

## Open questions for the owner
- **SU-09-Q1** Should the register number change when a student moves to another branch, since it holds the branch code? (After a
  rejoin it stays: SH-REG-R10.)
- **SU-09-Q2** How are subjects matched when a rejoiner's new batch follows a different regulation (credit transfer / equivalence)?
- **SU-09-Q3** Should a rejoin be refused when the student has been away longer than the university allows?

## Known app gaps
- (none recorded yet)

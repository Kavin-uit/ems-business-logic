# Exam Halls (SU-10)

Menu: Setup · Dev screen: `apps/client/src/features/halls`, `apps/server/src/exam-halls` · Automation: `tests/setup/09-exam-halls.spec.ts`

## Purpose
Exam Halls is the list of rooms used for exams, with their seat layout: how many rows and columns of benches, how many
candidates the hall takes, how seats are numbered and which seats are broken. Seating plans (EP-09) fill these seats.

## Who uses it
- **COE office**: enters each hall once and updates it when furniture changes or seats are damaged.

## Before you start
- Nothing; halls stand on their own.

## What it keeps
One record per hall: name, number of rows and columns (1 to 50 each), number of occupants, numbering order
(Vertical = down each column, Horizontal = along each row), direction (Straight, or Curved = snake order), and the
damaged seats by their row and column.

## Rules
- **SU-10-R1** [DRAFT] A hall name is unique.
- **SU-10-R2** [DRAFT] The number of occupants cannot be more than rows × columns.
- **SU-10-R3** [DRAFT] Seats are numbered 1 to occupants in the chosen order and direction; curved numbering reverses
  every other column (or row) so numbering continues where the last one ended.
- **SU-10-R4** [DRAFT] A damaged seat is kept by its physical position, not its number, so it stays the same seat when
  the numbering changes. A damaged seat is never given to a candidate; the other seats keep their numbers.
- **SU-10-R5** [DRAFT] The seats a hall can offer are its occupants minus its damaged seats.
- **SU-10-R6** [DRAFT] A hall used by a seating plan cannot be deleted.
- **SU-10-R7** [DRAFT] If a hall is made smaller, damaged seats that fall outside the new grid are dropped.

## Real-time scenarios
- **Two benches break the night before the exam**: they are marked damaged; seating for the next session skips them,
  and the hall's capacity drops by two.
- **A hall is converted into a lab**: if it was used before it is kept (history), but no longer chosen for new plans.
- **Only 1 candidate for a supplementary paper**: one hall is enough; the rest are not used.

## Open questions for the owner
- **SU-10-Q1** Should there be a rule for how far apart candidates of the same paper sit (alternate seats, alternate subjects)?
- **SU-10-Q2** Should a hall be marked inactive (not offered) rather than deleted, since used halls cannot be deleted?
- **SU-10-Q3** When a hall's layout is changed after a seating plan is printed, should that plan be refused or re-made?

## Known app gaps
- (reported) The right-hand panel title reads "Dashboard" instead of the module's name.

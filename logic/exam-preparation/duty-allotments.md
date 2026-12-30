# Duty Allotments and Claims (EP-11)

Menu: Exam Preparation · Dev screen: `apps/client/src/features/duty-allotments`, `apps/server/src/duty-allotments` · Automation: `tests/exam-preparation/10-duty-allotments-claims.spec.ts` (stub; not covered yet)

## Purpose
Allots exam duties (chief superintendent, hall superintendent / invigilator, squad, scribe, valuation, typing, ...) to
staff for each date and session of the cycle, and works out what each person can claim for them (remuneration and
daily allowance).

## Who uses it
- **COE office / chief superintendent**: allots duties, prints duty orders and the duty abstract.
- **Staff**: see their duties; collect their claim.
- **Accounts**: pays the claims from the claim statement.

## Before you start
- Duty types and their remuneration rates are set up (Exam Settings → Remuneration rates: per half / full day, per
  script, per batch, per scheme, per paper, fixed; and DA).
- Staff exist; halls exist; for hall duties, the seating plan of the session is saved (EP-09).

## What it keeps
One allotment per person, duty, date and session: cycle, duty, staff member, hall (for hall duties), subject (for
subject duties), quantity (for per-unit duties, e.g. scripts valued). A range of dates can be allotted at once.

## Rules
- **EP-11-R1** [CONFIRMED 2026-12-24] A person has at most one duty in a date and session.
- **EP-11-R2** [CONFIRMED 2026-12-24] Allotting a duty over a range of dates skips Sundays and full-day holidays; a range made only of
  those is refused.
- **EP-11-R3** [CONFIRMED 2026-12-24] A per-unit duty needs a quantity (at least 1). A per-day duty is paid the half-day rate for one
  session, the full-day rate when the same duty is done in both sessions of a day (twice the half-day rate when no
  full-day rate is set). DA follows the same half / full day rule.
- **EP-11-R4** [CONFIRMED 2026-12-24] A duty without a rate counts as zero in the claim and is listed as "missing rate", so accounts
  never pay a guessed amount.
- **EP-11-R5** [DRAFT] For each hall the screen shows how many students the seating plan puts in it and how many duties
  are already given, so the number of invigilators matches the hall strength.
- **EP-11-R6** [CONFIRMED 2026-12-24] A duty stays in its cycle. The claim statement lists, per person, each date, duty, hall,
  subject, quantity, claim and allowance, with totals and a grand total.

## Real-time scenarios
- **Invigilator reports sick on the exam morning**: the duty is moved to a reserve staff member for that session; the
  sick person's allotment is removed so they are not paid for it.
- **Hall with 60 students**: two invigilators (per college norm); a hall of 30 gets one.
- **Flying squad visits three halls**: one squad duty per session, not per hall.
- **External valuer values 120 scripts**: per-unit duty with quantity 120; claim = 120 × rate.

## Open questions for the owner
- **EP-11-Q1** What is the college's invigilator ratio (one per 30 students? per hall?) and should the app warn below it?
- **EP-11-Q2** Can a teacher invigilate the paper of a subject they teach, or a hall holding their own department's students?
- **EP-11-Q3** Who approves a claim before accounts pays it, and should approval be recorded here?

## Known app gaps
- EP-11-R1: a second duty for the same person in the same date and session is refused only within one exam cycle;
  through another cycle it is saved (seen 2026-12-24 on screen).

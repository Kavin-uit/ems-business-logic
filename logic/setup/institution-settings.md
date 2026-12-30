# Institution Settings (SU-12)

Menu: Setup · Dev screen: `apps/client/src/features/settings/InstitutionSettingsPage.tsx`, `apps/server/src/settings` · Automation: `tests/setup/11-institution-settings.spec.ts`

## Purpose
Institution Settings holds the facts about the college itself that are printed on every hall ticket, mark statement,
grade sheet and letter (name, code, address, logos, signatures), plus the attendance calendar, the fees paid to
question-paper setters and valuers, the remuneration rates for exam duties, and the switches that turn portals on or
off.

## Who uses it
- **COE / Principal**: sets the institution details once, and the rates and switches as decided each year.

## Before you start
- Nothing; this is usually the first thing set up.

## What it keeps
Groups of settings: **Institution details** (name, 4-digit institution code, short name, affiliation, approval,
accreditation, address, PIN, contacts, mail account, year of establishment, registration), **configuration**
(co-education / women's, category, how student photos are matched, admission starting month, names of the Principal
and the Controller of Examinations), **logos** and **signatures** (and whether each signature is printed on mark
statements), **attendance calendar** (academic year, odd/even, dates, day order, working days, hours per day, days
allowed to enter attendance), **Q.P. and valuation fees** (UG/PG), **remuneration rates** per exam duty (half/full
day, per script, DA), and **module switches** (staff mark entry, student login, revaluation, hall ticket and
application links).

## Rules
- **SU-12-R1** [DRAFT] The institution code is exactly 4 digits and starts every register number (SH-REG); register
  numbers cannot be generated until it is set.
- **SU-12-R2** [DRAFT] The short name (letters and digits, up to 12) starts the reference number of every letter, e.g.
  SRIET/COE/2026/417; if empty, the initials of the institution name are used.
- **SU-12-R3** [DRAFT] The PIN code is exactly 6 digits. Numbers stay within their stated range; amounts are never
  negative.
- **SU-12-R4** [DRAFT] A saved mail password is never shown again; leaving it untouched keeps it.
- **SU-12-R5** [CONFIRMED 2026-12-30] The Controller of Examinations' signature is printed on the grade sheet unless it is
  switched off; the Principal's only when its box is ticked.
- **SU-12-R5a** [DRAFT] The same holds for the semester mark statements.
- **SU-12-R6** [DRAFT] Remuneration claims (EP-11) are paid at the rates in force on the day of the duty.
- **SU-12-R7** [DRAFT] A switched-off module or link is not available to anyone, whatever their privileges (e.g.
  revaluation apply link off after the last date).
- **SU-12-R8** [DRAFT] Changing the institution code after register numbers are issued must not renumber existing
  students.

## Real-time scenarios
- **A new Controller of Examinations takes charge**: the name and signature are changed; mark statements printed from
  then on carry the new signature, old ones are not reprinted.
- **NAAC accreditation renewed**: the accreditation text is updated for future prints.
- **Valuation rate raised from the April/May session**: rates are changed before that session's claims are made.
- **Revaluation window closes**: the revaluation link switch is turned off.

## Open questions for the owner
- **SU-12-Q1** Should a changed rate apply to claims of duties done before the change but claimed after?
- **SU-12-Q2** Should the institution code be locked once any register number exists?
- **SU-12-Q3** Who may turn the student portal switches on and off: COE only, or the Principal too?

## Known app gaps
- (none recorded yet)

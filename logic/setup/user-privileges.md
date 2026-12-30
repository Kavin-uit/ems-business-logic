# User Privileges (SU-16)

Menu: Setup · Dev screen: `apps/client/src/features/users`, `apps/server/src/users` · Automation: `tests/setup/15-user-privileges.spec.ts`

## Purpose
User Privileges controls who can sign in to the EMS and what each person may see or change. Access is given through
roles (Controller of Examinations, Exam Office Staff, ...), and can be adjusted per person and per module for a limited
time, with a reason.

## Who uses it
- **Super Administrator / Controller of Examinations**: creates accounts, gives roles, grants or withdraws temporary
  access.

## Before you start
- Staff records exist for people who also do exam work (Staff, SU-07), so the login ID matches.

## What it keeps
One account per person: login ID, name, password, active or not, start and expiry dates, whether sign-in is limited
to certain IP addresses or subnets, "must change password", roles, and per-module overrides (level, until when, reason).
Each module is either **levelled** (No access / Read / Full) or a **switch** (Allow / Deny).

## Rules
- **SU-16-R1** [DRAFT] A login ID is unique, at least 3 characters, letters, digits, dots, dashes and underscores only.
  A password has at least 8 characters.
- **SU-16-R2** [DRAFT] A person's access to a module is the highest level any of their roles gives, unless an override
  for that module says otherwise; an override can raise or lower it.
- **SU-16-R3** [DRAFT] An override ends on its expiry date; after that the role's level applies again. Each override
  carries a reason, for audit.
- **SU-16-R4** [DRAFT] A switch module (e.g. Result Publication, Exam Settings) is Allow or Deny only; there is no Read.
- **SU-16-R5** [CONFIRMED 2026-12-30] Read access shows a record without the sensitive parts (student parent contact and ID
  numbers, SU-03-R8; staff contact and bank details, SU-07-R7); only Full access shows and changes them.
- **SU-16-R6** [DRAFT] An account can sign in only between its start and expiry dates and while active. A restricted
  account signs in only from its listed IP addresses or subnets.
- **SU-16-R7** [DRAFT] There is always at least one active Super Administrator; the last one cannot be deactivated or
  lose the role.
- **SU-16-R8** [DRAFT] A password change or deactivation signs the person out everywhere at once. Five wrong passwords
  in a row lock the account.
- **SU-16-R9** [DRAFT] An account marked "must change password" must set a new password at the next sign-in before
  doing anything else.

## Real-time scenarios
- **An exam office clerk must publish semester 1 results while the COE is away**: an override gives Result Publication
  Allow until 31 December, reason recorded; it ends by itself.
- **Settings frozen during the session**: an override denies Exam Settings to the COE office role holder until the
  session ends.
- **A staff member leaves the college**: the account is deactivated the same day; sessions end at once.
- **A guest faculty for one semester**: account with an expiry date at the semester's end.

## Open questions for the owner
- **SU-16-Q1** Which modules should each seeded role get by default (e.g. should Exam Office Staff ever have Full on Students)?
- **SU-16-Q2** Should every change of privileges be approved by a second person (maker-checker)?
- **SU-16-Q3** After a lock-out (5 wrong passwords), who unlocks the account and after how long?

## Known app gaps
- (reported) The "Must change password" flag appears not to be enforced: the person can carry on without changing it
  (SU-16-R9).

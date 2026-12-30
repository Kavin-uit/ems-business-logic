# Staff (SU-07)

Menu: Setup · Dev screen: `apps/client/src/features/staff`, `apps/server/src/staff` · Automation: `tests/setup/07-staff.spec.ts`

## Purpose
Staff is the list of everyone who does exam work: the college's own teachers (Internal) and teachers from other
colleges (External) who set question papers, value scripts, conduct practicals and vivas. It also records which
subjects each teacher handles, so internal marks and attendance come from the right person.

## Who uses it
- **COE office**: adds internal and external staff, their exam preferences and bank details for remuneration.
- **HOD**: assigns the subjects and sections each teacher handles (here or on Subjects).

## Before you start
- Departments and boards are listed (Entity Setting, SU-17).
- Subjects exist if handling subjects are to be given (Subjects, SU-02).

## What it keeps
One record per person: category (Internal / External), name, staff code, gender, date of birth and of retirement,
qualification, designation, experience, department, board, institution and location (externals), travel fare and
distance, college and residential contact, preferred contact, exam preferences for UG and PG (valuation, practical,
Q.P. setting, viva), bank details, login ID, status (Active, Relieved, Retired), mark-entry and attendance-entry mode,
and the subjects handled with section.

## Rules
- **SU-07-R1** [DRAFT] The login ID, when given, belongs to one staff member only, and is the user account they sign in
  with (User Privileges, SU-16).
- **SU-07-R2** [DRAFT] A person who handles subjects, or has question paper or examiner appointments, cannot be deleted;
  their status is set to Relieved or Retired instead, so history keeps their name.
- **SU-07-R3** [DRAFT] Only Active staff are offered for new appointments (Q.P. setting, valuation, practical, duty).
- **SU-07-R4** [DRAFT] Exam preferences decide what a person may be appointed for: someone not marked for PG valuation
  is not offered as a PG valuer.
- **SU-07-R5** [DRAFT] The same subject and section cannot be listed twice for one person; several people may share a
  subject in different sections.
- **SU-07-R6** [DRAFT] The retirement date cannot be before the date of birth; emails must be valid.
- **SU-07-R7** [CONFIRMED 2026-12-30] Contact and bank details are seen, changed and exported only by users with Full access
  to Staff. A user with Read access sees the rest of the record, but not these.
- **SU-07-R8** [DRAFT] An external examiner should not value scripts of the college they belong to (conflict of
  interest).

## Real-time scenarios
- **A professor retires in the middle of semester 5**: status Retired with the date; their subjects are handed to
  another teacher for the rest of the semester; marks already entered stay credited to them.
- **A teacher resigns and joins another college**: status Relieved; next year the college may add them back as External
  for valuation.
- **New faculty joins in July**: added as Internal, Active; given subjects by the HOD before internal tests start.
- **Remuneration claim**: fare, distance and bank details are what the duty claim (EP-11) pays against.

## Open questions for the owner
- **SU-07-Q1** Should a staff member with status Relieved or Retired be refused as handling staff automatically, or is it just a
  warning?
- **SU-07-Q2** Must a staff code be unique? The app checks only the login ID.
- **SU-07-Q3** Is "same college" for externals decided by the institution field, and should the app block such an appointment?

## Known app gaps
- (reported) The right-hand panel title reads "Dashboard" instead of the module's name.

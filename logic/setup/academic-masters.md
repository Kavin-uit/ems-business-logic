# Entity Setting (SU-17)

Menu: Setup · Dev screen: `apps/client/src/features/masters`, `apps/server/src/lookups` · Automation: no own spec yet (used by every Setup spec through `pages/setup/EntitySettingPage.ts`)

## Purpose
Entity Setting keeps the short lists every other screen chooses from: **batches** (admission years), **regulations**
(the years a syllabus scheme starts), **boards** and **departments**. Keeping them in one place means a batch or a
department is spelt the same everywhere.

## Who uses it
- **COE office**: adds the new batch each year before admissions, a new regulation when the university announces one,
  and boards/departments as they are formed.

## Before you start
- Nothing; this is the first list to fill.

## What it keeps
Four lists. Batches and regulations are years (2000 to 2100); boards and departments are names (up to 120 characters).
Each entry shows where it is used (e.g. "12 students, 40 subjects").

## Rules
- **SU-17-R1** [DRAFT] A batch must be in the list before any batch drop-down offers it (Programmes, Subjects, Students,
  Staff, Transfer / Rejoin); a regulation likewise before any regulation drop-down offers it.
- **SU-17-R2** [DRAFT] A year or name appears only once in its list.
- **SU-17-R3** [DRAFT] An entry in use cannot be deleted; the list says what uses it.
- **SU-17-R4** [DRAFT] A batch is the year of admission (2022 = students who joined in 2022). A regulation is not tied
  to one batch: several batches follow the same regulation (usually for about four years), and a batch never follows
  a regulation that starts after it (SU-01-R4).
- **SU-17-R5** [DRAFT] Boards (boards of studies) and departments are what subjects and staff belong to; departments
  and boards added from other screens appear here too.
- **SU-17-R6** [DRAFT] A value already stored on a record stays shown on that record even if it is no longer in the
  list.

## Real-time scenarios
- **New academic year, June 2026**: batch 2026 is added before the admission office enters students.
- **University announces Regulation 2025**: 2025 is added to regulations; batches from 2025 are set to follow it.
- **A new department of AI & DS is formed**: added here (or with "+" on Staff/Subjects), then chosen for its staff and
  subjects.
- **A batch year typed wrongly (2062)**: it can be deleted while nothing uses it.

## Open questions for the owner
- Should a department be renamed in place (e.g. "IT" to "Information Technology") and the new name carried to every
  record, or added as a new entry?
- Should lateral-entry students form their own batch entry, or belong to the batch of the class they join?

## Known app gaps
- (none recorded yet). To check: the automation notes say departments and boards added through "+" on Staff or
  Subjects cannot be deleted from the UI; it is not yet confirmed whether this screen removes them when unused.

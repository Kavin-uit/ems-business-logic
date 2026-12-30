# Faculty Dashboard, Attendance and Marks (IS-01)

Menu: Internal Staff · Dev screen: not built (only the menu entry `faculty-workspace` in `packages/shared/src/modules.ts`) · Automation: none

## Purpose
A workspace for teaching staff: see the subjects and classes they handle, mark class attendance, and enter internal
assessment (CIA) marks of their own subjects, so that Internal Marks Processing gets its inputs from the people who
teach rather than from the COE office.

## Who uses it
- **Faculty**: sees only their own subjects and classes.
- **HOD**: sees and approves the faculty of the department.

## Before you start
- Staff exist and are mapped to the subjects they handle (Staff).
- Internal test settings and timetable exist (Internal Test Settings, Internal Test Timetable).

## What it keeps
Nothing yet: the dev app has no screen or server module for it (checked 2026-12-23).

## Rules
- **IS-01-R1** [DRAFT] A faculty member sees and enters data only for the subjects and classes assigned to them.
- **IS-01-R2** [DRAFT] Marks and attendance entered by faculty feed Internal Marks Processing (CIA) and the attendance
  percentage used to decide attendance shortage (AS, SH-MRK).
- **IS-01-R3** [DRAFT] Once internal marks are processed and sent to the COE, faculty can no longer change them without
  the COE reopening them.

## Real-time scenarios
- **Faculty on leave**: another staff member handling the class enters on their behalf (needs a rule).
- **Student below the attendance limit**: flagged early so the HOD can warn the student before the exam.

## Open questions for the owner
- **IS-01-Q1** Is this module wanted now, and what is its first scope: attendance, internal marks, or both?
- **IS-01-Q2** Is class attendance taken per hour (period) or per day, and what is the shortage limit (for example 75%)?
- **IS-01-Q3** Must the HOD approve marks before they reach the COE?
- **IS-01-Q4** Can faculty see end semester results of their subjects (result analysis)?

## Known app gaps
- (2026-12-23) The module is not built; only its menu entry and permission exist.

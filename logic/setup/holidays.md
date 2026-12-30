# Holidays (SU-11)

Menu: Setup · Dev screen: `apps/client/src/features/holidays`, `apps/server/src/holidays` · Automation: `tests/setup/10-holidays.spec.ts`

## Purpose
Holidays is the college's calendar of days (or periods) with no classes or exams: Sundays, government holidays,
festival days and sudden closures. The exam and internal test timetables avoid these days, and attendance does not
count them as working periods.

## Who uses it
- **COE office / Principal's office**: enters the year's holidays at the start, adds all Sundays in one step, and adds
  sudden holidays when declared.

## Before you start
- Nothing; holidays stand on their own.

## What it keeps
One record per date: the date (its weekday is shown), the nature of the holiday (e.g. "Pongal", "Sunday", "Rain
holiday"), and whether it is a full day or only some periods (I to VIII).

## Rules
- **SU-11-R1** [DRAFT] A date has at most one holiday record; to change it, the existing record is edited.
- **SU-11-R2** [DRAFT] A holiday is either Full day or covers at least one period; it cannot be neither.
- **SU-11-R3** [DRAFT] The date must be a real calendar date (no 31 February).
- **SU-11-R4** [DRAFT] Adding Sundays for a year adds every Sunday of that year that is not already a holiday, and
  leaves existing holidays as they are.
- **SU-11-R5** [DRAFT] No end-semester exam or internal test is timetabled on a full-day holiday (EP-07, EP-08).
- **SU-11-R6** [DRAFT] Periods covered by a partial holiday do not count as working hours for attendance.

## Real-time scenarios
- **Government declares a holiday for heavy rain on an exam day**: the holiday is added; the exam of that day is
  rescheduled in the timetable, and the new date must not be another holiday.
- **A half-day holiday for a college function**: periods V to VIII are marked; forenoon classes run.
- **Start of the year**: Sundays of 2026 are added in one step, then the government list is entered.
- **A festival date shifts by a day (lunar calendar)**: the record is edited to the new date.

## Open questions for the owner
- **SU-11-Q1** Should adding a holiday on a date that already has an exam be refused, warned about, or should it move the exam?
- **SU-11-Q2** Are second Saturdays (or all Saturdays) holidays in this college, and should there be a one-step add like Sundays?
- **SU-11-Q3** Do holidays differ by programme (e.g. PG works on a UG holiday)? The app keeps one calendar for the whole college.

## Known app gaps
- (reported) The right-hand panel title reads "Dashboard" instead of the module's name.

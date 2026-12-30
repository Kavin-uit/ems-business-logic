# EMS business logic, in plain words

This folder is the **business logic of the EMS (Examination Management System)**, written as plain text instead of code.
The dev team's application (`srinivasansuit/ems`) writes these rules in TypeScript; here the same rules are written
the way a Controller of Examinations would explain them. It exists so that any person or AI can understand how a real
college runs its exams and results **without reading the dev code**, and can check the dev code and the test
automation against it.

The dev code is what is under test, not the source of truth: it can be wrong. When this folder and the dev app
disagree on a CONFIRMED rule, the app has a bug.

## Structure (mirrors the dev application)

| Dev application (logic in code) | This folder (logic in text) |
| --- | --- |
| `packages/shared/src/*.ts`: rules used by many screens | `shared/*.md`: academic calendar, register numbers, grading, arrears, mark scales, ... |
| `apps/client/src/features/<module>` + `apps/server/src/<module>`: one module per menu item | `<menu>/<module>.md`: one file per menu module, same key and code (SU-01, EP-01, ...) |
| `packages/shared/src/modules.ts`: the menu | `../src/modules.js`: the same menu, used by the viewer app |

Menus: `setup/`, `exam-preparation/`, `results/`, `reports/`, `internal-staff/`.

## Format of a module file

Every module file has the same headings, in this order:

```
# <Module name> (<code>)

Menu: <menu> · Dev screen: <path in the dev repo> · Automation: <spec in the automation repo>

## Purpose
What the module is for, in one or two sentences, in the college's own terms.

## Who uses it
The roles (COE office, HOD, faculty, examiner, ...) and what each does here.

## Before you start
What must already exist (other modules) before this one can be used.

## What it keeps
The records and their fields, in words.

## Rules
- **<CODE>-R1** [DRAFT] One rule per line, as a plain statement. Say what is allowed, what is refused and why.
- **<CODE>-R2** [CONFIRMED 2026-12-23] A rule the owner has confirmed (date of confirmation).

## Real-time scenarios
- Situations that happen in a real college (late admission, absentee, arrear, re-exam, correction after upload, ...)
  and what should happen in each.

## Open questions for the owner
- **<CODE>-Q1** Doubts that only the owner can settle, each with a code of its own and an entry in
  `../questions/questions.js` (the page "Questions for the college" asks it as multiple choice). Once answered, the answer becomes a rule above marked CONFIRMED, and the
  question is removed.

## Known app gaps
- Where the dev app does not follow a rule above (with the date seen), so it can be reported to the dev team.
```

## Rule status

- **[DRAFT]**: written from the dev app, the automation or common college practice, not yet confirmed by the owner.
  Treat it as likely, not certain.
- **[CONFIRMED yyyy-mm-dd]**: the owner confirmed it. This is the truth; automation is written from it.
- **[FIXED yyyy-mm-dd]** (at the start of a Known app gaps entry): the devs fixed that bug on that date. The entry is
  kept as history; the "App bugs found" page lists it under "Fixed", apart from the open bugs.

Rule codes are stable (`EP-01-R3`): never renumber a rule, so other files and test names can refer to it. A rule that
no longer applies is struck out with a note, not deleted.

## How to change a rule

1. Edit the module's `.md` file (plain text; the viewer app shows it as soon as it is saved).
2. When the owner answers a question (here or on the page "Questions for the college"), move it from **Open questions** to
   **Rules** as `[CONFIRMED <date>]`, and give the question its `rule` in `questions/questions.js`.
3. Shared rules (used by several modules) go in `shared/`; module files refer to them by code (e.g. `SH-CAL-R1`).

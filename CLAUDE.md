# EMS business logic: guide for AI sessions

This repository holds the **business logic of the EMS (Examination Management System)** in plain words. It is not an
implementation: there is no exam logic in code here. The React app in `src/` only displays the text files.

## Why it exists

- The dev team's app (`srinivasansuit/ems`) writes the rules in code, and that code can be wrong: it often has logic
  bugs and misses real-time college scenarios.
- The test automation (`dev-sheik/EMS-AUTOMATION`) must test against **how a real college works**, not against what
  the dev code happens to do.
- So the real rules live here, readable by people and by any AI, and both the dev app and the automation are checked
  against them.

## Where things are

| Need | Look in |
| --- | --- |
| The format of a logic file, rule codes, DRAFT vs CONFIRMED | `logic/README.md` |
| Rules used by many modules (calendar, register numbers, grading, arrears, mark scales, glossary) | `logic/shared/*.md` |
| One module of the EMS menu | `logic/<menu>/<module>.md` (menus: setup, exam-preparation, results, reports, internal-staff) |
| The menu itself (same keys and codes as the dev app's `packages/shared/src/modules.ts`) | `src/modules.js` |

Read the logic files directly; you do not need to run the app.

## Connected to the test automation

The EMS test automation (`dev-sheik/EMS-AUTOMATION`, folder `ems automation`) is written **from these files**. Before
anyone writes or changes automation for a module, they read its logic file here (`npm run logic -- <module>` in the
automation repo prints it with the shared rules it refers to; `npm run logic:check` maps every automated spec to its
file here). Answers the owner gives while automating are recorded **here**, as CONFIRMED rules, never only in the
automation. Keep module keys and codes stable: the automation's `scripts/business-logic.mjs` maps its specs to
`logic/<menu>/<key>.md`.

## Rules for AI sessions

1. **CONFIRMED rules are the truth.** `[CONFIRMED yyyy-mm-dd]` means the owner confirmed it. If the dev app or the
   automation disagrees, they are wrong: report it, do not change the rule.
2. **DRAFT rules are likely, not certain.** They were written from the dev app, the automation or common college
   practice. Do not build important test expectations on a DRAFT rule without asking the owner.
3. **When in doubt about business logic, ask the owner first.** Add the doubt to the module's "Open questions for the
   owner". When the owner answers, write the answer as a rule marked `[CONFIRMED <date>]` and remove the question.
4. **Never copy dev code behaviour into a rule** just because the code does it. Describe what the college does.
5. **Rule codes are stable** (`EP-01-R3`): never renumber; strike out a rule that no longer applies, with a note.
6. **Plain words.** No code, no UI click-paths (except an exact app message when it helps). One rule per bullet.
7. Keep the menu in `src/modules.js` in step with the dev app's menu when modules are added or renamed.
8. Treat the owner's personal details (names, emails) as private: never put them in these files.

## Running the viewer

`npm install` once, then `npm run dev` (http://localhost:5173 by default; use another port with `npm run dev -- --port 5180`
if the EMS app already uses 5173). `npm run build` and `npm run lint` must stay clean.

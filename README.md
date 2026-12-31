# EMS business logic

The business rules of the EMS (Examination Management System), written in plain words, one file per menu module, so
that people and AI tools can understand how the college runs its exams and results without reading the dev code.

- **The rules**: `logic/` (start with `logic/README.md`). Plain markdown files; edit them directly.
- **The viewer**: a small React app that shows the rules with the EMS menu, a search box and the status of each rule
  (DRAFT or CONFIRMED by the owner), the app bugs found, and the questions for the college.
- **Questions for the college**: the open questions as multiple choice (`#/questions` in the viewer). Each answer is saved at
  once: online in the app's database, on this PC in `questions/answers.json`. `npm run questions` brings the online answers
  here and lists those still to be written into the rules.
- **Online**: `npm run deploy` publishes it as a Cloudflare Worker with a D1 database, which everyone may read; answering needs the full link (see CLAUDE.md).

```
logic/
  README.md               format of a logic file, rule codes, statuses
  shared/                 rules used by many modules (like the dev app's packages/shared)
  setup/                  one file per Setup module (SU-01 ...)
  exam-preparation/       one file per Exam Preparation module (EP-01 ...)
  results/                one file per Results module (RS-01 ...)
  reports/, internal-staff/
src/                      the viewer (modules.js is the menu)
```

Run the viewer: `npm install`, then `npm run dev` (add `-- --port 5180` if the EMS app is already on 5173).

AI sessions: read `CLAUDE.md` first.

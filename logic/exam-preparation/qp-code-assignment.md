# Question Paper Code Assignment (EP-04)

Menu: Exam Preparation · Dev screen: `apps/client/src/features/exam-schedule/QpCodesPage.tsx`, `apps/server/src/exam-schedule` · Automation: `tests/exam-preparation/03-question-paper-code-assignment.spec.ts`

## Purpose
Every paper written in an exam cycle gets a question paper (Q.P.) code. The Q.P. code, not the subject code, is what
the setter, the printer, the hall, the answer-script bundle and the valuation camp know the paper by. It also hides
which batch or department a script belongs to.

## Who uses it
- **COE office**: gives every registered subject of the cycle a Q.P. code (by hand or with "auto codes"), before
  question paper setting and the timetable.

## Before you start
- The cycle's nominal rolls are saved (EP-01): only subjects students registered for need a code.
- Subjects have their serial number within the semester (Subjects), used by the automatic code pattern.

## What it keeps
For each subject of the cycle: its Q.P. code. The screen lists every subject once per batch and department that
registered for it, marked Regular, Arrear or Improvement, with "units" (students registered / students who could
register).

## Rules
- **EP-04-R1** [DRAFT] A Q.P. code belongs to ONE exam cycle. A code used in an earlier cycle is refused ("Every exam
  cycle needs new question paper codes"); nothing carries over. An arrear paper therefore gets a new code in the cycle
  it is rewritten in.
- **EP-04-R2** [DRAFT] Within a cycle, one Q.P. code belongs to one subject code, and one subject code has one Q.P.
  code. A common subject offered in several departments (mathematics, English) shares one code, so it is one paper
  written by all of them at the same time.
- **EP-04-R3** [DRAFT] Codes are compared without regard to capital letters or spaces; up to 30 characters.
- **EP-04-R4** [DRAFT] Automatic pattern: two-digit year, O (odd) or E (even), department code, semester, subject
  serial, e.g. `26O10311`; a supplementary cycle adds `S`. A clash gets a letter (`...A`, `...B`). A subject with no
  serial number is left blank for the COE to fill.
- **EP-04-R5** [DRAFT] Every paper gets a Q.P. code, written or practical: labs, projects and viva keep a code so they
  appear in attendance and mark processing, even though only written papers are timetabled (EP-07).
- **EP-04-R6** [DRAFT] A code cannot be changed once attendance or dummy numbers are recorded against it, and cannot be
  cleared while setters are appointed to it (give a new code instead, or remove the appointments first).
- **EP-04-R7** [DRAFT] A paper must have a Q.P. code before it can be given a date, a setter, a template or a seat.

## Real-time scenarios
- **Question paper leaked before the exam**: the paper is withdrawn; the COE gives the subject a new Q.P. code, a
  new set is used (EP-05) and the old code is never reused.
- **Arrear student from an older regulation**: their subject has another subject code, so it gets its own Q.P. code
  even if the title matches the current batch's subject.
- **Supplementary exam for a semester-7 arrear**: the paper gets a fresh code with `S`, not the code of the November
  exam.
- **Two departments' common subject typed with two codes by mistake**: refused, because one subject code has one
  Q.P. code.

## Open questions for the owner
- Should labs, projects and viva voce really carry a Q.P. code, or should they be identified by subject code and
  register number only (they are not dummy-numbered in most colleges)?
- Is the automatic pattern (year, O/E, department, semester, serial) the college's real pattern, or does the COE use
  another one?
- When the same subject is written as regular by one batch and arrear by an older batch in the same cycle, is it one
  Q.P. (one paper) or two?
- The app keeps ONE Q.P. code per subject and replaces it when a later arrear or supplementary exam gives the subject
  a new code, so an earlier cycle's screens (e.g. semester 1 Internal Test Attendance) now show the later code
  (CS1003 shows QPCS1003A2). Should a past cycle keep showing the code it was written under? (EP-04-R1; seen 2026-12-24)

## Known app gaps
- (none recorded yet)

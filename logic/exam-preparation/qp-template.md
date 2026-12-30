# Question Paper Template (EP-16)

Menu: Exam Preparation · Dev screen: `apps/client/src/features/external-marks/QpTemplatePage.tsx`, `apps/server/src/external-marks/qp-template.service.ts` · Automation: `tests/exam-preparation/15-question-paper-template.spec.ts` (edits on a temporary paper only; the default template is also used by theory mark entry)

## Purpose
Describes the structure of each written question paper of the cycle: its parts (sections), questions, either / or
choices and the marks of each. The template gives Theory Mark Entry its columns, so valuers enter marks question by
question and the app adds them up correctly.

## Who uses it
- **COE office**: checks or edits the template of each Q.P. code before valuation starts.
- **Valuers / mark entry staff**: enter question-wise marks against it (Theory Mark Entry).

## Before you start
- The paper has a Q.P. code and is a written paper on the cycle's timetable (EP-04, EP-07).
- The subject's valuation maximum is set (SH-MRK, VAL).

## What it keeps
For each cycle and Q.P. code: its sections (number, title) and questions (section, question number, choice A / B or
compulsory, sub-division, maximum mark, and optionally Bloom's level, CO and PO mapping).

## Rules
- **EP-16-R1** [DRAFT] Only written papers (Theory, Theory-cum-practical) of the cycle have a template; labs and
  projects are marked as a total by register number.
- **EP-16-R2** [DRAFT] A paper valued out of 100 uses the standard template until another is saved: Part A, 10
  compulsory questions of 2 marks; Part B, 5 either / or questions of 16 marks (11-A or 11-B, ..., 15-A or 15-B).
- **EP-16-R3** [DRAFT] A second ready layout exists for engineering graphics: 5 either / or questions of 20 marks. Any
  other layout is built by hand.
- **EP-16-R4** [DRAFT] The template must add up to the paper's valuation maximum, counting each either / or question
  once (the larger choice). Otherwise it is refused ("The questions add up to N ...").
- **EP-16-R5** [DRAFT] A question is either compulsory or an either / or with both choices A and B; all its parts are in
  one section; no question is listed twice; every question's section exists; each mark is above 0.
- **EP-16-R6** [DRAFT] On a script, no part may get more than its maximum, and only one choice (A or B) of an either /
  or question may be marked.
- **EP-16-R7** [DRAFT] Once marks are entered against a template, its questions cannot change and it cannot be
  deleted. Deleting a saved template sends a 100-mark paper back to the standard layout.

## Real-time scenarios
- **Setter's paper has Part C (1 × 15, compulsory)**: the COE builds the template by hand (10×2 + 5×13 + 1×15 = 100)
  before valuation.
- **Valuer marks both 12-A and 12-B**: refused; only the choice the student answered counts.
- **Mistake in the template found after valuation started**: the marks entered must be removed (or the sheet
  unlocked) before the template can be corrected.
- **Paper valued out of 75**: no default; the COE must save a template before marks can be entered.

## Open questions for the owner
- **EP-16-Q1** Is Part A 10 × 2 + Part B 5 × 16 the college's real pattern under Regulation 2021, or is it 10 × 2 + 5 × 13 + 1 × 15
  (Anna University R2021)?
- **EP-16-Q2** Should the template come from the setter's paper (EP-05) rather than be typed at the valuation stage?
- **EP-16-Q3** Are Bloom's level and CO / PO mapping required for accreditation (NBA) reports, and must they be filled for every
  question?

## Known app gaps
- (none recorded yet)

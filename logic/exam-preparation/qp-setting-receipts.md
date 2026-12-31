# Question Paper Setting and Receipts (EP-05)

Menu: Exam Preparation · Dev screen: `apps/client/src/features/qp-setting`, `apps/server/src/qp-setting` · Automation: `tests/exam-preparation/04-question-paper-setting-receipts.spec.ts`

## Purpose
For every Q.P. code of the cycle the COE asks one or more question paper setters (internal or external staff) to set
the paper, sends them an appointment order, records when each set arrives, and finally decides which set is used.

## Who uses it
- **COE office**: picks setters, prints request letters / appointment orders, records receipts and which set was used.
- **Question paper setter**: receives the order, sends the sets (and answer scheme) back by the expected date.

## Before you start
- The subject has a Q.P. code in the cycle (EP-04); the timetable is not needed.
- Setters exist in Staff, marked as eligible for Q.P. setting (UG and/or PG), with their board or department.

## What it keeps
One request per setter per set of a paper: cycle, Q.P. code and subject, set name (A, B, ...), setter, reference
number, date of the request, expected date, maximum marks, number of sets and of answer schemes, whether a
translation is needed, date received, Used / Not used, remarks, and (optionally) the earlier paper it reuses.

## Rules
- **EP-05-R1** [DRAFT] A paper can be requested only when its subject is on the cycle's nominal rolls under that Q.P.
  code. A paper with no Q.P. code yet is refused ("Give it one on the exam schedule first").
- **EP-05-R2** [DRAFT] A request names one setter chosen from Staff; the first setters offered are those of the
  subject's own board (or department).
- **EP-05-R3** [DRAFT] The expected date cannot be before the request date; a paper cannot be received before it was
  requested.
- **EP-05-R4** [DRAFT] A set can be marked Used or Not used only after it is received. Normally exactly one received
  set of a paper is used.
- **EP-05-R5** [DRAFT] Each request has a reference number such as `<INST>/COE/<year>/<nnn>`, unique within the cycle;
  left empty it is made up when saved.
- **EP-05-R6** [DRAFT] A request stays in its cycle; it cannot be moved to another one. A paper may reuse a set from an
  earlier cycle (never itself), recorded as "reused from".
- **EP-05-R7** [DRAFT] The history of a subject (earlier setters and sets) and of a setter (earlier papers) is shown,
  so the COE avoids giving the same setter the same subject again and again.
- **EP-05-R8** [DRAFT] Setter identity is confidential: only the COE office sees who set which paper.

## Real-time scenarios
- **Setter does not send the paper by the expected date**: the COE requests another setter for a new set (set B);
  the late set, if it arrives, is marked Not used.
- **Paper leaked**: the used set is marked Not used with a remark, a reserve set is used, and the Q.P. code is changed
  (EP-04).
- **Tamil-medium translation needed**: the request is marked "translation", so the setter also sends a translated
  version.
- **The subject's Q.P. code changes after requests were made**: the request is refused until the screen is reloaded;
  a code with setters appointed cannot be cleared (EP-04-R6).

## Open questions for the owner
- **EP-05-Q1** How many setters / sets does the college ask for per paper (one internal and one external? two sets each)?
- **EP-05-Q2** Must a setter be external for end-semester papers, and may a staff member set a paper for a subject they teach?
- **EP-05-Q3** What remuneration is paid per paper set and per answer scheme, and is it claimed here or under Duty Claims?

## Known app gaps
- (2026-12-24) A request under a reference number already used in the cycle is refused with the wrong message: "This set
  of the paper already has a request. Choose another set name or edit that request." instead of "That reference number is
  already used in this cycle." (EP-05-R5). Same mistake as in Examiner Appointments (EP-06-R5). Seen on screen, app main
  5d09268.
- (2026-12-31) "This subject in earlier cycles" also lists exams held later: opened for the NOV/DEC 2022 exam, CS1003
  shows its request for the APR/MAY 2023 one. Seen on screen, app main 5d09268.

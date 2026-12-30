# Exam Application Forms (EP-03)

Menu: Exam Preparation · Dev screen: `apps/client/src/features/exam-applications`, `apps/server/src/exam-applications` · Automation: `tests/exam-preparation/02-exam-application-forms.spec.ts`

## Purpose
The exam application form is each student's printed application to sit the cycle's examination: their personal
details, the papers they will write (regular and arrear) and the fee they must pay. The college collects the signed
form and the fee before the hall tickets are issued.

## Who uses it
- **COE office**: prints the forms of a batch and branch, checks the fee totals, collects the signed forms.
- **Class advisor / HOD**: hands the forms to students, checks the paper list, returns them signed.
- **Accounts**: reconciles the fee collected with the form totals.

## Before you start
- The nominal roll of the cycle, batch and branch is saved (Nominal Roll, EP-01). No roll, no forms.
- Each subject has its exam fee and arrear fee (Subjects); the programme level has its application, grade sheet and
  certificate fees (Programmes & Branches).
- Institution Settings hold the college name, address, logos and the Principal's and COE's signatures.

## What it keeps
Nothing of its own: a form is worked out from the saved roll each time. One form per student, with the student's
details, a list of papers (code, title, semester, Regular / Arrear / Improvement, First appearance or Re-appearance,
fee), and the "Fee payment particulars": part A (regular papers and fixed fees), part B (arrear and improvement
papers) and the total.

## Rules
- **EP-03-R1** [DRAFT] A form exists only for a student on the saved nominal roll, and lists exactly the papers the
  roll registers for that student. Changing papers means changing the roll, not the form.
- **EP-03-R2** [DRAFT] A regular paper is a first appearance; an arrear or improvement paper is a re-appearance
  (SH-ARR).
- **EP-03-R3** [DRAFT] A regular or improvement paper costs the subject's exam fee; an arrear paper costs the
  subject's arrear fee. A subject with no fee set counts as zero and is flagged, never silently charged.
- **EP-03-R4** [DRAFT] The application fee and the semester grade sheet fee are charged once per form, also for a
  student who writes only arrears. In the programme's final semester a student with regular papers also pays the
  consolidated grade sheet and university certificates fees.
- **EP-03-R5** [DRAFT] A student admitted under the Tamil Nadu 7.5% government school quota pays no part-A fee
  (regular papers, application, grade sheet). They still pay for arrear papers, at the programme's "additional fee to
  arrears per paper".
- **EP-03-R6** [DRAFT] NPTEL / SWAYAM courses and extension activities appear on the form but carry no fee. A form whose
  papers are all SWAYAM pays no application fee.
- **EP-03-R7** [DRAFT] The form can be printed for Regular papers, Arrear papers or Both. Aadhaar, address and contact
  details print only for users with full access; read-only users get the form without them.
- **EP-03-R8** [DRAFT] The heading names the examination: "APPLICATION FOR THE END SEMESTER (or SUPPLEMENTARY)
  EXAMINATION - NOVEMBER/DECEMBER (odd) or APRIL/MAY (even) - <year>" (SH-CAL).

## Real-time scenarios
- **Student with two arrears and five regular papers**: one form, papers listed together; part A holds the regular
  fees, part B the two arrear fees; classification "Regular & Arrear".
- **Final-year student who cleared everything earlier**: semester 8 form with consolidated grade sheet and
  certificate fees added.
- **A fee was set up wrong on a subject**: the COE corrects the subject's fee and reprints; forms already paid must be
  adjusted by hand (the app keeps no payment record).
- **Late submission**: the programme has a late fee, but the form does not add it by itself (see questions).

## Open questions for the owner
- **EP-03-Q1** When and how is the late fee charged: per form after a cut-off date, entered by hand, or not at all?
- **EP-03-Q2** A form mixing SWAYAM and ordinary papers is charged the application fee once (the devs marked this PROVISIONAL):
  is that right?
- **EP-03-Q3** Should the app record that a form was submitted and the fee paid, so a student without a paid form is kept off the
  hall ticket / attendance?
- **EP-03-Q4** Does a 7.5% quota student pay the arrear fee of the subject or the programme's flat "additional fee per paper"?

## Known app gaps
- (none recorded yet)

# Examiner Appointments (EP-06)

Menu: Exam Preparation · Dev screen: `apps/client/src/features/examiner-appointments`, `apps/server/src/examiner-appointments` · Automation: `tests/exam-preparation/05-examiner-appointments.spec.ts` (stub; covered in the full flow)

## Purpose
Appoints the examiners who value the answer scripts (theory) or conduct and mark the practical / project exams of each
subject of the cycle, and prints their appointment letters with the valuation dates.

## Who uses it
- **COE office**: chooses examiners, fixes valuation dates and script counts, prints the letters.
- **Examiner**: receives the letter, attends the valuation camp or practical exam on the given dates.

## Before you start
- The cycle's nominal rolls are saved; only subjects with registered students can get examiners.
- Examiners exist in Staff (internal staff or external staff of another institution), marked as eligible for
  valuation and/or practical exams, UG and/or PG.

## What it keeps
One appointment per examiner per subject: cycle, subject, mode (Theory, Practical, or Theory and practical), examiner,
reference number, letter date, up to five valuation dates (each FN or AN), and the number of scripts (empty: all).

## Rules
- **EP-06-R1** [CONFIRMED 2026-12-24] An examiner can be appointed only for a subject with students registered in the cycle
  ("Nobody has registered for that subject in this cycle").
- **EP-06-R2** [DRAFT] The mode follows the subject: theory papers are valued (Theory), labs and projects are examined
  (Practical), theory-cum-practical subjects may need both.
- **EP-06-R3** [CONFIRMED 2026-12-24] At most five valuation dates per appointment, no date and session twice, none before the letter
  date (the letter's own day is allowed).
- **EP-06-R4** [DRAFT] The scripts given to the examiners of a subject should add up to the scripts to be valued:
  the students who appeared, not the absentees. Empty means the examiner values every script of the subject.
- **EP-06-R5** [CONFIRMED 2026-12-24] The reference number reads `<INST>/COE/<board>/<THRY|PRAC|THPR>/<year>/<nnn>`, with `SUPPL/`
  before the year in a supplementary cycle; it is a running number, unique in the cycle.
- **EP-06-R6** [DRAFT] An appointment stays in its cycle. Contact details of examiners show only to users allowed to
  see them.
- **EP-06-R7** [DRAFT] A practical exam is conducted by one internal and one external examiner, named on its sitting
  (EP-10); the external examiner's appointment letter for that subject is issued here.
- **EP-06-R8** [CONFIRMED 2026-12-24] The same examiner cannot be appointed twice for one subject in a cycle.

## Real-time scenarios
- **Examiner falls ill on the valuation day**: the COE appoints another examiner for the remaining scripts (script
  count split between the two), with a new reference number.
- **Too many scripts for one examiner**: two or more examiners of the same board get a share each.
- **Supplementary exam with one candidate**: one examiner, one script; the letter says "SUPPL".
- **External examiner from another college**: their institution prints on the letter; travel allowance is claimed
  under Duty Allotments and Claims (EP-11).

## Open questions for the owner
- **EP-06-Q1** Is there a maximum number of scripts an examiner may value per day (Anna University uses a daily limit)?
- **EP-06-Q2** Must every theory paper have at least one external examiner, or can internal staff value alone?
- **EP-06-Q3** Should a teacher be stopped from valuing scripts of a subject they taught this semester?
- **EP-06-Q4** When seniors write a paper as an arrear with the juniors (SH-ARR-R12), the screen lists the subject once for each batch.
  Is one appointment for the whole paper enough, or one for each batch's scripts? (The test plan makes one for each: the
  same examiner, on the same day.)
- **EP-06-Q5** May one examiner be appointed for two papers in the same session? The app does not check it; the test plan avoids it.

## Known app gaps
- The script count shown is every registered student's, not those who attended; the devs plan to subtract
  absentees later (seen 2026-12-23).
- A reference number already used in the cycle is refused, but with the wrong message: "This examiner is already
  appointed for this subject." instead of "That reference number is already used in this cycle." (EP-06-R5; seen
  2026-12-24 on screen, a different examiner with the plan's reference number). Nothing is saved.

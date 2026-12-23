# Programmes & Branches (SU-01)

Menu: Setup · Dev screen: `apps/client/src/features/programmes`, `apps/server/src/programmes` · Automation: `tests/setup/01-programmes-branches.spec.ts`

## Purpose
Programmes & Branches is the college's tree of what it offers: a **level** (UG, PG), the **categories** under it
(Engineering, Technology, ...) and the **branches** under each category (CSE, ECE, ...). Each level, category and branch
carries its own details for a batch: duration, number of semesters, exam fees, the default mark split and the captions
printed on exam reports. Every other module picks a branch from this tree.

## Who uses it
- **COE office**: builds the tree once, then brings it forward for each new batch and each new regulation.
- **Principal / academic council**: decides which branches are offered and under which regulation (outside the app).

## Before you start
- The batch (admission year) and the regulation are listed in Entity Setting (SU-17).

## What it keeps
A tree of records: level → category → branch. Each record has a code, full name and short name, and, for every batch
it applies to, a set of details: years and semesters of study, the default fee structure (application, theory,
practical, project, arrear per paper, mark sheet, late fee, ...), the default valuation scheme (internal, external and
total maximum and minimum, with captions such as CIA / ESE), the captions of the odd/even regular and supplementary
terms, and the regulation that batch follows.

## Rules
- **SU-01-R1** [DRAFT] The tree has exactly three levels: a level holds categories, a category holds branches, and a
  branch holds nothing.
- **SU-01-R2** [DRAFT] Codes are unique among the records under the same parent. A branch code is the number used in
  register numbers and must be 3 digits (e.g. `104` CSE, `106` ECE; SH-REG).
- **SU-01-R3** [DRAFT] Details are kept per batch: a batch uses the newest details saved for its own year or an
  earlier one. Changing the details for a new batch never changes what an older batch follows.
- **SU-01-R4** [DRAFT] A batch follows a regulation, which is the same or an earlier year; it can never follow a
  regulation that starts later than the batch.
- **SU-01-R5** [DRAFT] A batch can be chosen only after it is listed in Entity Setting (SU-17).
- **SU-01-R6** [DRAFT] In the valuation scheme, the internal maximum plus the external maximum equals the total maximum,
  and no minimum is more than its maximum (SH-MRK).
- **SU-01-R7** [DRAFT] Fees are never negative. A fee left empty means "not charged at this level", not zero by mistake.
- **SU-01-R8** [DRAFT] A category or branch's details for a batch must be saved under its parent's details first: a
  child cannot start in a batch its parent does not exist in.
- **SU-01-R9** [DRAFT] A record cannot be deleted while it has categories or branches under it, or while subjects or
  students use it. A batch's details cannot be removed if something exists only from that batch and is in use.
- **SU-01-R10** [DRAFT] A branch's code and name are fixed once students carry register numbers made from it;
  renaming the display name is allowed, renumbering is not.

## Real-time scenarios
- **A new branch (AI & DS) opens for batch 2025**: it is added under Engineering with details from 2025; batches 2022
  to 2024 do not see it.
- **The university announces Regulation 2025**: the 2025 batch's records are brought down under the new regulation; the
  2022 batch keeps Regulation 2021 until it graduates.
- **The exam fee is raised from the 2024 batch**: new details are saved for 2024; 2022 and 2023 keep the old fee.
- **A branch is closed (no admission from 2026)**: it stays in the tree for the batches still studying; it is simply not
  brought forward to 2026.

## Open questions for the owner
- Can one branch be offered with different codes in different regulations, or is the branch code permanent for the
  college's whole life?
- If fees are set both on the branch and on each subject (SU-02 requires exam and arrear fee per subject), which one
  wins on the exam application form?
- Should a lateral-entry intake (direct semester 3) be a separate batch, or the same batch with a different semester
  admitted?

## Known app gaps
- (2026-12-16) A refused save (for example a missing code) shows no message beside the field: the screen never passes
  the field errors to the form. The automation only checks "still editing, nothing saved" until fixed.

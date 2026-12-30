# Subjects (SU-02)

Menu: Setup · Dev screen: `apps/client/src/features/subjects`, `apps/server/src/subjects` · Automation: `tests/setup/02-subjects.spec.ts`

## Purpose
Subjects is the curriculum of each batch and branch: every paper a student must take in each semester, with its credits,
hours, mark split, fees and the staff who teach it. Nominal rolls, timetables, mark entry, GPA and the grade sheet all
read their papers from here.

## Who uses it
- **COE office**: loads the whole curriculum of a batch (usually by Excel import, one workbook per branch), corrects it,
  and carries it forward to the next batch.
- **HOD**: checks the semester-wise list and assigns handling staff per section.

## Before you start
- The branch exists for the batch (Programmes & Branches, SU-01).
- The regulation, boards and departments are listed (Entity Setting, SU-17).
- Staff exist if handling staff are to be assigned (Staff, SU-07).

## What it keeps
One record per subject, per batch and branch: semester, code, name, type (**Common** = compulsory, **Optional** =
elective), category (Theory, Practical, Theory cum practical, Project / viva voce, Internship, Extension activities,
NPTEL/SWAYAM), regulation, L-T-P-C (lecture, tutorial, practical hours and credits), internal / external / total
maximum and minimum marks, exam fee and arrear fee, re-attempt rule, board, department, course outcomes (CO with PO
mapping and Bloom's level) and handling staff with section.

## Rules
- **SU-02-R1** [DRAFT] A subject code is unique within one batch and branch. The same code may appear in another
  branch (a common paper) or another batch.
- **SU-02-R2** [DRAFT] Every subject belongs to exactly one semester of its programme (1 to 8 for UG).
- **SU-02-R3** [DRAFT] Internal maximum + external maximum = total maximum; no minimum is more than its maximum (SH-MRK).
  A new subject starts with the default split of its branch's level.
- **SU-02-R4** [DRAFT] Every subject has an exam fee and an arrear fee (zero is allowed, blank is not); these are what
  a paper costs on the exam application form.
- **SU-02-R5** [DRAFT] Credits drive the GPA (SH-GRD). A subject marked ALC, or "ignore in semester", does not count in
  GPA/CGPA; Extension activities carry no marks.
- **SU-02-R6** [DRAFT] An Optional (elective) subject is written only by the students who chose it; a Common subject by
  every student of the branch in that semester (EP-01-R3).
- **SU-02-R7** [DRAFT] The re-attempt rule says when an arrear can be written: every semester, or only in the same
  odd/even term it was first offered (SH-ARR).
- **SU-02-R8** [DRAFT] A saved subject's code is locked; changing it needs a deliberate confirmation, because results
  and grade sheets print it.
- **SU-02-R9** [DRAFT] A subject cannot be deleted once students are registered for it. A subject's batch and branch
  never change by editing; carrying subjects to a new batch is done by migration, under new codes if needed.
- **SU-02-R10** [DRAFT] The same staff member and section cannot be listed twice for one subject.

## Real-time scenarios
- **Curriculum of a new batch**: the COE migrates last batch's subjects to the new batch (handling staff left behind,
  since they usually change) and edits only what the new regulation changed.
- **A wrong credit is found after semester 1 results**: correcting it changes every GPA of that semester; results
  already published must be re-processed and the correction recorded.
- **A staff member leaves mid-semester**: the HOD replaces them in the subject's handling staff; past marks stay
  credited to whoever entered them.
- **A laboratory has 1.5 credits**: decimal credits are allowed (e.g. 0-0-3-1.5).

## Open questions for the owner
- **SU-02-Q1** Is the subject code unique per regulation (the university's rule) rather than per batch and branch? The app checks
  only year + branch.
- **SU-02-Q2** After results are published, may credits or the mark split still be edited, and if so who approves it?
- **SU-02-Q3** For an arrear under a changed syllabus, which code does the student write (see EP-01 open question)?

## Known app gaps
- (reported) On an empty system the Academic year filter only offers the current year plus years that already have
  subjects, so the first subject of an older batch cannot be created from the form; it has to come in by Excel import.

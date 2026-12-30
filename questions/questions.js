/**
 * The open questions for the client, as multiple choice. The "Open questions" page shows them and saves the answers in
 * `answers.json` next to this file.
 *
 *   id         the code of the question in its logic file ("Open questions for the owner"), e.g. EP-09-Q1
 *   also       codes of the same question asked in other modules: one answer settles them all
 *   ask        the question, in plain words
 *   now        what the app or the test plan does today, where that is known (optional)
 *   options    the choices; "Other" (write your own answer) and a note are always offered too
 *   suggested  the number of the option suggested in the logic file, counting from 0 (optional)
 *   multi      true when more than one option may be ticked
 *   first      true when the test automation is waiting for the answer: listed under "Answer these first"
 *   rule       set once the answer has been written into the logic files: the code of the rule it became
 *
 * An answer is stored with the wording of the option, so reword or reorder options only while a question is unanswered.
 */
export const QUESTIONS = [
  /* ---------- Shared rules ---------- */
  {
    id: 'SH-CAL-Q1',
    ask: 'Can two exam cycles be "current" at the same time, for example a supplementary exam running after the next semester has begun?',
    now: 'The app allows only one current cycle.',
    options: ['No, only one cycle is current at a time', 'Yes, a supplementary exam and the next semester can both be current'],
  },
  {
    id: 'SH-CAL-Q2',
    ask: 'How is an exam cycle named, for example "END SEMESTER NOV/DEC 2022"?',
    options: ['A fixed pattern made from the year and the semester half', 'Free text: the office types any name'],
  },
  {
    id: 'SH-CAL-Q3',
    first: true,
    suggested: 0,
    ask: 'Several batches write the same exam. Are arrears and pass percentages counted for each batch separately?',
    options: ['Yes, each batch separately', 'No, all batches together', 'Both: each batch, and a total for the whole exam'],
  },
  {
    id: 'SH-REG-Q1',
    also: ['SU-09-Q1'],
    ask: 'When a student transfers to another branch, what happens to the register number? (It contains the branch code.)',
    now: 'The app has a separate number range for transfers (from 701), which suggests a new number.',
    options: ['A new number in the new branch, from the transfer range', 'The old number is kept until graduation'],
  },
  {
    id: 'SH-REG-Q2',
    ask: 'A student who rejoins keeps the old register number. Who then gets a number from the rejoin range (501 to 700)?',
    options: [
      'Nobody: the range is not needed',
      'Only a student who comes back under a different regulation',
      'Only a student who comes from another college',
    ],
  },
  {
    id: 'SH-REG-Q3',
    ask: 'The regular range has 200 numbers for each branch. Is that enough?',
    options: ['Yes, a branch never has more than 200 regular students in a batch', 'No, a bigger range is needed', 'Continue into the next free range when it is full'],
  },
  {
    id: 'SH-REG-Q4',
    ask: 'Register numbers are given in name order. Which form of the name decides the order?',
    options: ['The name as on the school certificate, initials last', 'The name as on the school certificate, initials first', 'The name only, without initials'],
  },
  {
    id: 'SH-GRD-Q1',
    ask: 'A student passed a paper only because of moderation marks. Does it still count as a first-attempt pass for First Class with Distinction?',
    now: 'The app counts it as a first-attempt pass.',
    options: ['Yes, it counts as a first attempt', 'No, a moderated pass rules out Distinction'],
  },
  {
    id: 'SH-GRD-Q2',
    also: ['SU-06-Q2'],
    ask: 'Must a student finish within the normal 4 years to get First Class with Distinction?',
    options: [
      'Yes, within 4 years, and the app must check it',
      'Within 4 years, but an approved break of one year is allowed',
      'No, passing every paper at the first attempt is enough',
    ],
  },
  {
    id: 'SH-GRD-Q3',
    ask: 'When a student clears an arrear, which grade is given?',
    options: ['The grade earned, like any other student', 'The grade is limited to a maximum', 'Always the lowest pass grade'],
  },
  {
    id: 'SH-GRD-Q4',
    ask: 'How should the grade sheet show when a paper was passed?',
    now: 'The app prints the academic half, for example "Even semester 2025".',
    options: ['The month of the exam, for example APR/MAY 2026', 'The academic half, for example Even semester 2025'],
  },
  {
    id: 'SH-ARR-Q1',
    first: true,
    suggested: 0,
    ask: 'Seniors write an arrear together with the juniors, on the same question paper. Do they share one attendance sheet and one run of dummy numbers?',
    now: 'The app puts everybody on one sheet.',
    options: ['Yes, one sheet and one run of dummy numbers for everybody', 'No, a separate sheet and separate dummy numbers for each batch'],
  },
  {
    id: 'SH-ARR-Q2',
    ask: 'For how many attempts is the internal mark of an arrear paper carried over?',
    options: ['Until the paper is passed', 'For a fixed number of attempts, then the internals are done again', 'Until passed, but the student may choose to improve the internals'],
  },
  {
    id: 'SH-ARR-Q3',
    ask: 'Who may write a supplementary exam?',
    options: ['Only final-semester students with arrears', 'Any student with an arrear', 'Only final-semester students, up to a maximum number of arrears'],
  },
  {
    id: 'SH-ARR-Q4',
    also: ['EP-01-Q1', 'SU-02-Q3'],
    ask: 'The syllabus has changed since a student failed a paper. Which paper does the student write?',
    options: ['The old paper, with the old subject code', 'The equivalent paper of the new syllabus, with the new subject code', 'The old paper for a fixed time, then the new one'],
  },
  {
    id: 'SH-ARR-Q5',
    ask: 'Is there a last date after which old arrears can no longer be written?',
    options: ['Yes, 7 years from admission (4 years + 3)', 'Yes, 8 years from admission', 'No, there is no limit'],
  },
  {
    id: 'SH-MRK-Q1',
    also: ['RS-04-Q1'],
    ask: 'The exam mark out of 100 is converted, for example to 60. Is the converted mark rounded?',
    now: 'The app rounds it to a whole mark, with halves going up.',
    options: ['Yes, to a whole mark, and a half goes up', 'No, decimals are kept until the total', 'Always rounded up to the next whole mark'],
  },
  {
    id: 'SH-MRK-Q2',
    also: ['SU-05-Q2'],
    ask: 'When are marks rounded for the final grade? This matters for totals such as 49.5.',
    options: ['Exam mark and total are both rounded; the grade uses the rounded total', 'Only the total is rounded, once; the grade uses it', 'Nothing is rounded: the grade uses the exact total'],
  },
  {
    id: 'SH-MRK-Q3',
    ask: 'What happens to a student with a shortage of attendance in a subject (AS)?',
    options: ['They may not write the end-semester exam of that subject', 'They may write it, and the internal mark counts as zero', 'They may write it after paying a condonation fee'],
  },
  {
    id: 'SH-MRK-Q4',
    ask: 'For a "theory cum practical" subject, is the split 70 % theory and 30 % practical for every such subject?',
    options: ['Yes, 70 : 30 for all of them', 'No, it is set for each subject', 'It is 50 : 50'],
  },

  /* ---------- Setup ---------- */
  {
    id: 'SU-01-Q1',
    ask: 'Can the same branch have a different branch code under a new regulation?',
    options: ['No, a branch code never changes', 'Yes, a new regulation may bring a new code'],
  },
  {
    id: 'SU-01-Q2',
    ask: 'Exam fees can be set on the branch and also on each subject. Which one is charged on the exam application form?',
    options: ['The fee of the subject', 'The fee of the branch', 'The fee of the subject, and the fee of the branch when the subject has none'],
  },
  {
    id: 'SU-01-Q3',
    first: true,
    suggested: 0,
    ask: 'A batch already has students or subjects. Should the app refuse to delete that batch\'s details of a level, category or branch?',
    now: 'From its code, the app does not check this when there are several batches.',
    options: ['Yes, refuse it', 'No, allow it', 'Allow it only for the administrator, after a clear warning'],
  },
  {
    id: 'SU-02-Q1',
    ask: 'Where must a subject code be unique?',
    now: 'The app checks only inside the same batch and branch.',
    options: ['In the whole regulation', 'Inside the same batch and branch', 'In the whole college, always'],
  },
  {
    id: 'SU-02-Q2',
    ask: 'After results are published, may the credits or the mark split of a subject still be changed?',
    options: ['No, never', 'Yes, with the approval of the Controller of Examinations', 'Yes, by anyone who may edit subjects'],
  },
  {
    id: 'SU-03-Q1',
    first: true,
    ask: 'A department admits 100 students. How are they put into sections?',
    now: 'The test plan uses sections A and B of 50, by roll number.',
    options: ['Two sections of 50, by roll number', 'Two sections of 50, by rank or marks', 'Two sections of 50, mixed by the department', 'One section of 100'],
  },
  {
    id: 'SU-03-Q2',
    ask: 'A student is admitted late, after register numbers were given. Which number does the student get?',
    options: ['The next free number, at the end', 'A number in name order: the others are renumbered', 'In name order before the first exam, the next free number after it'],
  },
  {
    id: 'SU-03-Q3',
    ask: 'Who counts as a "regular" student in reports?',
    options: ['Admitted in semester 1 and never moved', 'Everyone whose mode of admission is Regular', 'Everyone except students who rejoined'],
  },
  {
    id: 'SU-03-Q4',
    ask: 'A name must be corrected after the grade sheet was printed. Who may do it, and is the old name kept?',
    options: ['Only the Controller of Examinations, and the old name is kept in the record', 'The admission office, and the old name is kept in the record', 'Only the Controller of Examinations; the old name need not be kept'],
  },
  {
    id: 'SU-04-Q1',
    ask: 'For subjects without a letter grade: does every student who does not pass have to write again?',
    options: ['Yes, everyone who does not pass re-appears', 'No, some fail for good and do not re-appear'],
  },
  {
    id: 'SU-04-Q2',
    ask: 'Do subjects without a letter grade earn credits for the degree, although they are not in the CGPA?',
    options: ['Yes, they earn credits', 'No, they earn no credits', 'It depends on the subject'],
  },
  {
    id: 'SU-05-Q1',
    ask: 'Should the app refuse a grade scheme with a gap between two grades, for example nothing for 49.5?',
    options: ['Yes, refuse it', 'Only warn', 'No check is needed: totals are always whole marks'],
  },
  {
    id: 'SU-05-Q3',
    ask: 'May a grade scheme be deleted after it was used for results?',
    now: 'The app allows it.',
    options: ['No, refuse it', 'Yes, results already published keep their grades'],
  },
  {
    id: 'SU-06-Q1',
    ask: 'For the final class, is a student who transferred treated the same as a student who rejoined?',
    options: ['Yes, the same', 'No, a transfer is treated like a regular student'],
  },
  {
    id: 'SU-06-Q3',
    ask: 'A student withdrew from an exam with permission and passed it the next time. Is that a first attempt?',
    options: ['Yes, a permitted withdrawal is not counted as an attempt', 'No, it counts as an attempt', 'Yes, but only once during the course'],
  },
  {
    id: 'SU-07-Q1',
    ask: 'A staff member is relieved or retired. Can they still be chosen to handle a subject?',
    options: ['No, refuse it', 'Yes, but show a warning', 'Yes, without a warning'],
  },
  {
    id: 'SU-07-Q2',
    ask: 'Must every staff code be unique?',
    now: 'The app checks only the login ID.',
    options: ['Yes, two staff can never have the same code', 'No, the login ID is enough'],
  },
  {
    id: 'SU-07-Q3',
    ask: 'Should the app stop an external examiner from being appointed when they belong to this same college?',
    options: ['Yes, refuse it when the institution is the same', 'Only warn', 'No check is needed'],
  },
  {
    id: 'SU-09-Q2',
    ask: 'A student rejoins a batch that follows a newer regulation. What happens to the subjects already passed?',
    options: ['The office maps each old subject to an equivalent new one', 'They all count as they are; only the remaining subjects are new', 'The student must also pass the new subjects of the earlier semesters'],
  },
  {
    id: 'SU-09-Q3',
    ask: 'Should the app refuse a rejoin when the student was away longer than the university allows?',
    options: ['Yes, refuse it', 'Only warn: the college decides', 'No check is needed'],
  },
  {
    id: 'SU-10-Q1',
    ask: 'How far apart must students who write the same paper sit?',
    options: ['Never next to each other on the same bench', 'At least one empty or different-paper seat on every side', 'No fixed rule'],
  },
  {
    id: 'SU-10-Q2',
    ask: 'A hall is no longer used, but old seating plans still refer to it. What should be possible?',
    options: ['Mark it inactive, so it is not offered any more', 'Leave it in the list', 'Delete it, with its old plans'],
  },
  {
    id: 'SU-10-Q3',
    ask: 'The layout of a hall is changed after its seating plan was printed. What should happen to the plan?',
    options: ['The change is refused until the plan is removed', 'The plan is marked out of date and must be made again', 'The old plan stays valid'],
  },
  {
    id: 'SU-11-Q1',
    ask: 'A holiday is added on a date that already has an exam. What should the app do?',
    options: ['Refuse it until the exam is moved', 'Warn, and let the office decide', 'Move the exam to the next working day'],
  },
  {
    id: 'SU-11-Q2',
    ask: 'Which Saturdays are holidays?',
    options: ['No Saturday', 'Every second Saturday of the month', 'The second and the fourth Saturday', 'All Saturdays'],
  },
  {
    id: 'SU-11-Q3',
    ask: 'Is there one holiday calendar for the whole college?',
    now: 'The app keeps one calendar for everybody.',
    options: ['Yes, one calendar for everybody', 'No, UG and PG can have different holidays'],
  },
  {
    id: 'SU-12-Q1',
    ask: 'The payment rate for a duty is changed. Which rate is paid for a duty done before the change but claimed after it?',
    options: ['The rate on the day of the duty', 'The rate on the day of the claim'],
  },
  {
    id: 'SU-12-Q2',
    ask: 'Should the institution code be locked once students have register numbers? (Every register number starts with it.)',
    options: ['Yes, lock it', 'No, but show a clear warning', 'No, it may be changed freely'],
  },
  {
    id: 'SU-12-Q3',
    ask: 'Who may turn the student portal switches on and off (student login, revaluation, hall ticket links)?',
    options: ['Only the Controller of Examinations', 'The Controller of Examinations or the Principal', 'Anyone with access to Institution Settings'],
  },
  {
    id: 'SU-13-Q1',
    ask: 'An exam cycle was added by mistake and has no data. May it be deleted?',
    now: 'The app never deletes a cycle.',
    options: ['Yes, while it has no data', 'No, a cycle stays for ever'],
  },
  {
    id: 'SU-13-Q2',
    ask: 'A later exam cycle has already started. May the office make an older cycle current again?',
    options: ['No, refuse it', 'Yes, but ask for confirmation first', 'Yes, freely'],
  },
  {
    id: 'SU-13-Q3',
    ask: 'Some arrears may be written only in the matching odd or even semester. What applies to a supplementary exam?',
    options: ['Arrears of both odd and even semesters may be written', 'Only arrears of the semester half it follows', 'It is decided for each supplementary exam'],
  },
  {
    id: 'SU-14-Q1',
    ask: 'May published results be taken back after students have seen them?',
    options: ['Yes, only by the Controller of Examinations', 'Yes, by the Controller with the approval of the Principal', 'No, corrections are made student by student'],
  },
  {
    id: 'SU-14-Q2',
    ask: 'Some marks of the exam are still missing. Should publishing be refused?',
    options: ['Yes, refuse it until every mark is in', 'Warn, and publish the finished results', 'Publish; the missing ones show as withheld'],
  },
  {
    id: 'SU-14-Q3',
    ask: 'Is a time needed for publishing results, or only a date?',
    options: ['Only a date', 'A date and a time'],
  },
  {
    id: 'SU-15-Q3',
    ask: 'What does "hours / mark" in Internal Test Settings mean in this college?',
    options: ['The attendance hours that earn one internal mark', 'It is not used in this college'],
  },
  {
    id: 'SU-16-Q1',
    ask: 'What may the Exam Office Staff do with student records?',
    now: 'The app gives them Read access.',
    options: ['Only read them', 'Read and change them', 'No access'],
  },
  {
    id: 'SU-16-Q2',
    ask: 'Must a second person approve a change of someone\'s access rights?',
    options: ['No, one authorised person is enough', 'Yes, always', 'Yes, only for the higher roles'],
  },
  {
    id: 'SU-16-Q3',
    ask: 'An account is locked after 5 wrong passwords. How is it unlocked?',
    options: ['The administrator unlocks it', 'By itself after some minutes', 'Both: by itself, or earlier by the administrator'],
  },
  {
    id: 'SU-17-Q1',
    ask: 'A department gets a new name. How is that recorded?',
    options: ['It is renamed, and every record shows the new name', 'The new name is a new entry; old records keep the old name'],
  },

  /* ---------- Exam Preparation ---------- */
  {
    id: 'EP-01-Q2',
    ask: 'For which reasons may a student be kept off the exam roll? Tick all that apply.',
    multi: true,
    options: ['Shortage of attendance', 'Exam fee not paid', 'Disciplinary action', 'None: every student is on the roll'],
  },
  {
    id: 'EP-03-Q1',
    ask: 'How is the late fee for an exam application charged?',
    options: ['Automatically after a last date', 'Typed in by the office for each form', 'There is no late fee'],
  },
  {
    id: 'EP-03-Q2',
    ask: 'A form has both SWAYAM (online) subjects and ordinary subjects. How often is the application fee charged?',
    now: 'The app charges it once.',
    options: ['Once for the form', 'Once for each kind'],
  },
  {
    id: 'EP-03-Q3',
    ask: 'Should the app record that the exam fee was paid?',
    options: ['Yes, and without payment there is no hall ticket', 'Yes, but only for information', 'No, fees are handled elsewhere'],
  },
  {
    id: 'EP-03-Q4',
    ask: 'What does a student of the 7.5 % government school quota pay for an arrear paper?',
    options: ['Nothing', 'The arrear fee of the subject', 'The flat additional fee per paper of the programme'],
  },
  {
    id: 'EP-04-Q1',
    ask: 'Do labs, projects and viva need a question paper code?',
    now: 'The app gives them one.',
    options: ['No, the subject code is enough', 'Yes, every subject has one', 'Only labs, not projects and viva'],
  },
  {
    id: 'EP-04-Q2',
    ask: 'How does the college make its question paper codes?',
    options: ['Pattern: year, odd/even, department, semester, serial number', 'The Controller\'s office types its own codes', 'The university gives the codes'],
  },
  {
    id: 'EP-04-Q4',
    first: true,
    ask: 'A subject gets a new question paper code in a later exam. What should the screens of the earlier exam show?',
    now: 'The app shows the newest code everywhere, also for old exams.',
    options: ['The code that was used in that earlier exam', 'The newest code'],
  },
  {
    id: 'EP-05-Q1',
    ask: 'How many question papers are asked for each subject?',
    options: ['One set from one setter', 'Two sets from one setter', 'One internal and one external setter, one set each', 'Two setters, two sets each'],
  },
  {
    id: 'EP-05-Q2',
    ask: 'Who may set an end-semester question paper?',
    options: ['Only an external setter', 'Internal or external, but not the teacher of the subject', 'Anyone qualified, also the teacher of the subject'],
  },
  {
    id: 'EP-05-Q3',
    ask: 'Where is the payment for setting a question paper claimed? (Please write the amounts in the note.)',
    options: ['On the question paper setting screen', 'Together with the other duty claims', 'Outside this software'],
  },
  {
    id: 'EP-06-Q1',
    ask: 'How many answer scripts may one examiner value in a day?',
    options: ['No limit', 'Up to 50 a day', 'Up to 60 a day', 'Up to 100 a day'],
  },
  {
    id: 'EP-06-Q2',
    ask: 'Must a theory paper have an external examiner?',
    options: ['No, internal staff may value alone', 'Yes, at least one external examiner for each paper', 'Yes, all valuation is external'],
  },
  {
    id: 'EP-06-Q3',
    ask: 'May a teacher value the scripts of a subject they taught this semester?',
    options: ['Yes', 'No, refuse it', 'Yes, but show a warning'],
  },
  {
    id: 'EP-06-Q4',
    first: true,
    ask: 'Seniors write a paper as an arrear together with the juniors. How is the examiner appointed?',
    now: 'The app lists the paper once for each batch, and the test plan appoints the same examiner for each.',
    options: ['One appointment for the whole paper', 'One appointment for each batch\'s scripts'],
  },
  {
    id: 'EP-06-Q5',
    ask: 'May one examiner be appointed for two papers in the same session?',
    now: 'The app does not check it.',
    options: ['No, refuse it', 'Yes', 'Yes, but show a warning'],
  },
  {
    id: 'EP-07-Q1',
    ask: 'Regular papers in the forenoon and arrear papers in the afternoon: is this a fixed rule?',
    options: ['Yes, always', 'It is preferred, but may be changed', 'No, any session may be used'],
  },
  {
    id: 'EP-07-Q2',
    ask: 'What are the exam times? (For other times, write them under Other.)',
    options: ['Forenoon 9:30 to 12:30, afternoon 1:30 to 4:30', 'Forenoon 10:00 to 1:00, afternoon 2:00 to 5:00'],
  },
  {
    id: 'EP-07-Q3',
    ask: 'A "theory cum practical" subject has a written paper. Is its practical part scheduled separately as well?',
    options: ['Yes, as a practical exam of its own', 'No, only the written paper is scheduled'],
  },
  {
    id: 'EP-08-Q1',
    ask: 'Which internal tests are held in a semester?',
    options: ['Two internal tests and one model exam', 'Three internal tests', 'Two internal tests only'],
  },
  {
    id: 'EP-08-Q2',
    ask: 'How is the internal test of a "theory cum practical" subject held?',
    options: ['As a written test', 'In the lab', 'Both'],
  },
  {
    id: 'EP-08-Q3',
    ask: 'For which students is an elective shown on the internal test timetable?',
    options: ['Only those who chose it', 'The whole branch'],
  },
  {
    id: 'EP-09-Q1',
    first: true,
    suggested: 0,
    ask: 'May students of different years sit on the same bench? They write different papers, and they may already share a hall.',
    now: 'The app and the test plan seat them this way.',
    options: ['Yes', 'No, they may share only the hall'],
  },
  {
    id: 'EP-09-Q2',
    ask: 'Must a hall mix students of different departments?',
    options: ['Yes, always', 'When possible', 'No, one department per hall is fine'],
  },
  {
    id: 'EP-09-Q3',
    ask: 'Where does a student with a scribe or extra time sit?',
    options: ['In a separate hall, and the app records it', 'In a separate hall, arranged outside the app', 'In the normal hall'],
  },
  {
    id: 'EP-09-Q4',
    ask: 'When do students see the seating plan?',
    options: ['The day before, on the notice board or online', 'On the exam morning, on the notice board', 'Only at the hall door'],
  },
  {
    id: 'EP-10-Q2',
    ask: 'When are practical exams held?',
    options: ['Always before the theory exams', 'Always after the theory exams', 'Before or after, as planned each time'],
  },
  {
    id: 'EP-10-Q3',
    ask: 'How does a student write an arrear practical?',
    options: ['Together with the regular batch', 'In a separate sitting'],
  },
  {
    id: 'EP-11-Q1',
    ask: 'How many invigilators does a hall need?',
    options: ['One for each hall', 'One for every 25 students', 'One for every 30 students', 'Two for each hall'],
  },
  {
    id: 'EP-11-Q2',
    ask: 'Which halls may a teacher not invigilate? Tick all that apply.',
    multi: true,
    options: ['Where their own subject is written', 'Where students of their own department sit', 'No restriction'],
  },
  {
    id: 'EP-11-Q3',
    ask: 'Who approves a duty claim before it is paid?',
    options: ['The Controller of Examinations, recorded in the app', 'The Principal, recorded in the app', 'Approval is done on paper, outside the app'],
  },
  {
    id: 'EP-12-Q1',
    also: ['SU-15-Q2'],
    ask: 'A student missed an internal test for a good reason (medical, on duty). Is there a retest?',
    options: ['Yes, its mark replaces the missed one', 'Yes, as a separate test with its own date', 'No retest'],
  },
  {
    id: 'EP-12-Q2',
    ask: 'Does attendance in internal tests count towards the student\'s attendance percentage?',
    options: ['Yes', 'No, only class attendance counts'],
  },
  {
    id: 'EP-12-Q3',
    ask: 'How late may a student enter an internal test and still be present?',
    options: ['Up to 15 minutes', 'Up to 30 minutes', 'Not at all'],
  },
  {
    id: 'EP-12-Q4',
    first: true,
    ask: 'Attendance is switched off for the model exam in the settings. Should the attendance screen still list it?',
    now: 'The app lists it and lets attendance be taken.',
    options: ['No, do not list it', 'Yes, attendance may still be taken', 'Attendance of the model exam should be switched on'],
  },
  {
    id: 'EP-13-Q1',
    ask: 'Should exam attendance be locked once dummy numbers are given?',
    options: ['Yes, lock it', 'No, but the dummy numbers must then be made again', 'No, it may be changed freely'],
  },
  {
    id: 'EP-13-Q2',
    ask: 'Where is attendance taken for labs and project viva?',
    options: ['On the same attendance screen as written papers', 'Only on the practical cover sheet'],
  },
  {
    id: 'EP-14-Q1',
    ask: 'Do labs, projects and viva get dummy numbers?',
    options: ['No, they are marked by register number', 'Yes, like written papers'],
  },
  {
    id: 'EP-14-Q2',
    ask: 'Where must a dummy number be unique?',
    options: ['In the whole exam', 'Only inside one paper: every paper starts again'],
  },
  {
    id: 'EP-15-Q1',
    also: ['SU-15-Q1'],
    ask: 'How is the internal mark (CIA) worked out?',
    now: 'The app takes one final mark, typed by hand.',
    options: ['Average of all internal tests', 'Best two of three tests', 'Tests, assignments and attendance together, each with a weight', 'It is worked out elsewhere and typed in'],
  },
  {
    id: 'EP-15-Q2',
    ask: 'Below which attendance is a student short of attendance (AS)?',
    options: ['Below 75 %, for each subject', 'Below 75 %, for the whole semester', 'Below 75 %, but 65 to 74 % can be condoned', 'Below 65 %'],
  },
  {
    id: 'EP-15-Q3',
    first: true,
    ask: 'Internal marks are whole numbers. Somebody types 35.5. What should the app do?',
    now: 'The app saves it as 36.',
    options: ['Refuse it and ask for a whole number', 'Round it to 36'],
  },
  {
    id: 'EP-15-Q4',
    also: ['RS-01-Q3'],
    ask: 'What must stand at the top of a printed internal marks list or moderation list?',
    now: 'The internal marks list has no title at all. The moderation list says the batch and semester, but not the exam.',
    options: ['The college name, exam, batch, department and semester', 'The exam, batch, department and semester', 'Nothing more than now'],
  },
  {
    id: 'EP-16-Q1',
    ask: 'What is the pattern of a 100-mark question paper?',
    now: 'The app uses Part A 10 × 2 and Part B 5 × 16.',
    options: ['Part A 10 × 2, Part B 5 × 16', 'Part A 10 × 2, Part B 5 × 13, Part C 1 × 15'],
  },
  {
    id: 'EP-16-Q2',
    ask: 'Where does the question pattern used for mark entry come from?',
    options: ['From the question paper setter', 'It is typed when valuation starts', 'One standard pattern for all papers'],
  },
  {
    id: 'EP-16-Q3',
    ask: 'Must Bloom\'s level and the CO / PO mapping be filled in for every question?',
    options: ['Yes, for every question', 'They are optional', 'They are not needed'],
  },

  /* ---------- Results ---------- */
  {
    id: 'RS-05-Q1',
    ask: 'Are all theory papers valued out of 100 and then converted, for example to 60?',
    options: ['Yes, all of them', 'No, some are valued directly out of 60'],
  },
  {
    id: 'RS-05-Q2',
    ask: 'Is a second valuation needed before the marks are uploaded?',
    options: ['No, one valuation is enough', 'The chief examiner checks a sample', 'Yes, every script is valued twice'],
  },
  {
    id: 'RS-05-Q4',
    ask: 'How many answer scripts are in one bundle?',
    now: 'The app allows at most 30.',
    options: ['30', '25', '50'],
  },
  {
    id: 'RS-06-Q1',
    ask: 'How is the external lab mark given?',
    options: ['Out of 100, then converted', 'Directly out of the subject\'s maximum', 'Record and practical separately, then added'],
  },
  {
    id: 'RS-06-Q2',
    ask: 'How is the mark for project work entered?',
    options: ['As one total', 'In parts: review, report and viva'],
  },
  {
    id: 'RS-06-Q3',
    also: ['EP-10-Q1'],
    ask: 'Must the external examiner of a practical come from another college?',
    options: ['Yes, for every practical and project', 'Only for final-year labs and the project viva', 'No, another department is enough'],
  },
  {
    id: 'RS-06-Q4',
    ask: 'When can a student clear a practical arrear?',
    options: ['In a supplementary exam or in the next regular practical exam', 'Only in the next regular practical exam'],
  },
  {
    id: 'RS-04-Q2',
    ask: 'Who may finalize the marks of an exam?',
    options: ['Only the Controller of Examinations', 'The Controller or the Deputy Controller', 'The Controller, after the results passing board has approved (date recorded)'],
  },
  {
    id: 'RS-04-Q3',
    also: ['RS-02-Q2', 'RS-05-Q3'],
    ask: 'A student asks for revaluation. Which mark counts afterwards?',
    now: 'The app has no revaluation screen.',
    options: ['The higher of the two marks', 'The new mark, even when it is lower', 'There is no revaluation, only a recount of the total'],
  },
  {
    id: 'RS-07-Q1',
    ask: 'Who may unlock marks that were already uploaded?',
    options: ['Only the Controller of Examinations', 'The Controller or the Deputy Controller', 'The Controller or the camp officer'],
  },
  {
    id: 'RS-07-Q2',
    ask: 'Must a second person approve unlocking marks?',
    options: ['No, one person with a written reason is enough', 'Yes, a second person must approve'],
  },
  {
    id: 'RS-07-Q3',
    ask: 'After unlocked marks are changed, is a report of the old and new marks printed for the board?',
    options: ['Yes', 'No, the record in the app is enough'],
  },
  {
    id: 'RS-01-Q1',
    ask: 'What may moderation marks do?',
    options: ['Only turn a fail into a pass', 'Also raise a grade, for example from C to B'],
  },
  {
    id: 'RS-01-Q2',
    ask: 'To which mark are moderation marks added?',
    options: ['The end-semester exam mark', 'The total', 'Whichever is needed to pass'],
  },
  {
    id: 'RS-02-Q1',
    ask: 'Who approves the correction of one student\'s mark?',
    options: ['The Controller, and a letter number must be entered', 'The Controller; a written reason is enough', 'The Principal, and a letter number must be entered'],
  },
  {
    id: 'RS-02-Q3',
    ask: 'A result is withheld for malpractice, and the student is then debarred. What happens to the result?',
    options: ['That paper is cancelled and becomes an arrear', 'All papers of that exam are cancelled', 'It stays withheld until the punishment ends'],
  },
  {
    id: 'RS-03-Q1',
    ask: 'Does a student who rejoined or transferred get a different final class?',
    options: ['No, the same rules as everybody', 'Yes, they cannot get First Class with Distinction'],
  },
  {
    id: 'RS-03-Q2',
    ask: 'A student missed an exam for a medical reason and passed the next time. Is that a first attempt?',
    options: ['Yes, with an accepted medical certificate', 'No, every absence counts as an attempt'],
  },
  {
    id: 'RS-03-Q3',
    ask: 'A printed original grade sheet has a mistake. What happens?',
    options: ['It is cancelled with a reason, and a new original is printed', 'It stays; a corrected duplicate is printed', 'It cannot be cancelled'],
  },
  {
    id: 'RS-03-Q4',
    ask: 'Which grade sheets does the college give?',
    options: ['One for each semester and a consolidated one at the end', 'Only the consolidated one at the end'],
  },
  {
    id: 'RS-03-Q5',
    first: true,
    suggested: 0,
    ask: 'May the consolidated grade sheet be printed before the last semester?',
    now: 'The app offers Print to a second-year student who has no arrears.',
    options: ['No, only after the last semester', 'Yes, at any time for a student without arrears'],
  },

  /* ---------- Reports ---------- */
  {
    id: 'RP-01-Q1',
    ask: 'What else should the student strength report show? Tick all that apply.',
    multi: true,
    options: ['Regular students and others (transfer, rejoin, lateral) separately', 'Community (OC, BC, MBC, SC/ST)', 'Nothing more: it is fine as it is'],
  },
  {
    id: 'RP-01-Q2',
    ask: 'Should students who write only arrears be counted separately in the strength report?',
    options: ['Yes, in a column of their own', 'No, together with the others'],
  },
  {
    id: 'RP-01-Q3',
    ask: 'Is one strength report for the whole exam enough?',
    options: ['Yes', 'No, also one for each day and session, for planning the halls'],
  },

  /* ---------- Internal Staff ---------- */
  {
    id: 'IS-01-Q1',
    ask: 'Is the faculty module wanted now? If so, with what first?',
    options: ['Yes, class attendance first', 'Yes, internal marks first', 'Yes, both together', 'Not now'],
  },
  {
    id: 'IS-01-Q2',
    ask: 'How is class attendance taken?',
    options: ['For each period', 'Once a day', 'Twice a day, forenoon and afternoon'],
  },
  {
    id: 'IS-01-Q3',
    ask: 'Must the head of the department approve internal marks before they reach the exam office?',
    options: ['Yes', 'No'],
  },
  {
    id: 'IS-01-Q4',
    ask: 'May teachers see the end-semester results of their own subjects?',
    options: ['Yes, after the results are published', 'Yes, but only totals and pass percentage', 'No'],
  },
]

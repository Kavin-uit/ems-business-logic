-- The client's answers to the questions of questions/questions.js, one row for each answered question.
CREATE TABLE answers (
  id TEXT PRIMARY KEY,
  choices TEXT NOT NULL,
  other TEXT NOT NULL,
  note TEXT NOT NULL,
  answered_on TEXT NOT NULL
);

import { QUESTIONS } from './questions.js'

const MAX_TEXT = 2000
export const MAX_BODY = 20_000

/**
 * The answer as it is stored, or a message saying why it is refused. An empty answer comes back as null.
 * Used by the local server (store.js) and by the online app (worker/index.js).
 */
export function checkAnswer(id, body) {
  const question = QUESTIONS.find((q) => q.id === id)
  if (!question) return { problem: 'There is no such question.' }
  if (question.rule) return { problem: `This question is settled: its answer is rule ${question.rule}.` }
  const { choices = [], other = '', note = '' } = body ?? {}
  if (!Array.isArray(choices) || !choices.every((c) => question.options.includes(c))) return { problem: 'Choose from the options shown.' }
  if (typeof other !== 'string' || typeof note !== 'string' || other.length > MAX_TEXT || note.length > MAX_TEXT) return { problem: `Write at most ${MAX_TEXT} characters.` }
  const clean = { choices: question.options.filter((o) => choices.includes(o)), other: other.trim(), note: note.trim() }
  if (!question.multi && clean.choices.length + (clean.other ? 1 : 0) > 1) return { problem: 'Choose one answer.' }
  const empty = clean.choices.length === 0 && !clean.other && !clean.note
  return { answer: empty ? null : { ...clean, answeredOn: new Date().toISOString().slice(0, 10) } }
}

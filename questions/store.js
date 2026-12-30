import fs from 'node:fs'
import path from 'node:path'
import { checkAnswer, MAX_BODY } from './check.js'
import { QUESTIONS } from './questions.js'

/**
 * Keeps the client's answers in `questions/answers.json`, so they are part of the repository:
 *   GET /api/answers         every answer, by question code
 *   PUT /api/answers/<code>  saves one answer; an empty one removes it
 * Used by both `npm run dev` and `npm run preview`; the online app has its own (worker/index.js, `npm run questions` brings
 * its answers here). A copy of the built page on a plain web server has no such address:
 * the page then keeps the answers in the browser and offers them as a file.
 */
const FILE = path.resolve(import.meta.dirname, 'answers.json')

export const readAnswers = () => (fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : {})

/** Writes every answer to the file, in the order of the questions: one answer changed = one place changed in the file. */
export function writeAnswers(answers) {
  const ordered = Object.fromEntries(QUESTIONS.filter((q) => answers[q.id]).map((q) => [q.id, answers[q.id]]))
  fs.writeFileSync(`${FILE}.tmp`, `${JSON.stringify(ordered, null, 2)}\n`)
  fs.renameSync(`${FILE}.tmp`, FILE)
}

function save(id, answer) {
  const answers = readAnswers()
  if (answer) answers[id] = answer
  else delete answers[id]
  writeAnswers(answers)
}

const reply = (res, status, body) => {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(body))
}

function handle(req, res, next) {
  const [, id] = /^\/api\/answers(?:\/([A-Z0-9-]+))?\/?$/.exec((req.url ?? '').split('?')[0]) ?? [null, null]
  if (!/^\/api\/answers(\/|\?|$)/.test(req.url ?? '')) return next()
  if (req.method === 'GET' && !id) return reply(res, 200, readAnswers())
  if (req.method !== 'PUT' || !id) return reply(res, 405, { problem: 'Not possible.' })
  // Only this page may save: another website open in the same browser cannot.
  const { origin, host } = req.headers
  if ((origin && new URL(origin).host !== host) || !/^application\/json/.test(req.headers['content-type'] ?? '')) return reply(res, 403, { problem: 'Not allowed.' })
  let text = ''
  req.setEncoding('utf8')
  req.on('data', (part) => {
    text += part
    if (text.length > MAX_BODY) req.destroy()
  })
  req.on('end', () => {
    try {
      const { answer, problem } = checkAnswer(id, JSON.parse(text))
      if (problem) return reply(res, 400, { problem })
      save(id, answer)
      reply(res, 200, { answer })
    } catch (e) {
      reply(res, 500, { problem: e instanceof SyntaxError ? 'The answer could not be read.' : 'The answer could not be saved.' })
    }
  })
}

/** The Vite plugin that adds the two addresses above. */
export const answersApi = () => ({
  name: 'answers-api',
  configureServer: (server) => void server.middlewares.use(handle),
  configurePreviewServer: (server) => void server.middlewares.use(handle),
})

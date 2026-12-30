/**
 * The client's questions and answers, on the command line.
 *   npm run questions          brings the answers of the online app into answers.json, then lists the answers given but not yet written into the logic files, each with the places to change
 *   npm run questions:local    the same list without the online app
 *   npm run questions:check    every open question of the logic files is asked once, and nothing else is; the answers fit
 */
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { QUESTIONS } from '../questions/questions.js'
import { readAnswers, writeAnswers } from '../questions/store.js'
import { MENUS } from '../src/modules.js'

const root = path.resolve(import.meta.dirname, '..')
const modules = MENUS.flatMap((menu) => menu.modules.map((m) => ({ code: m.code, file: `logic/${menu.key}/${m.key}.md` })))
const fileOf = (id) => modules.find((m) => m.code === id.replace(/-Q\d+$/, ''))?.file
let answers = readAnswers()

/** Brings the client's answers from the online database (needs `npx wrangler login` once on this PC). */
function pull() {
  const wrangler = path.join(root, 'node_modules', 'wrangler', 'bin', 'wrangler.js')
  let rows
  try {
    const out = execFileSync(process.execPath, [wrangler, 'd1', 'execute', 'DB', '--remote', '--json', '--command', 'SELECT id, choices, other, note, answered_on FROM answers'], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, WRANGLER_HIDE_BANNER: 'true' } })
    rows = JSON.parse(out)[0].results
  } catch (e) {
    console.error(`The answers of the online app could not be read; this list may be old.\n${e.stdout || e.stderr || e.message}`)
    process.exitCode = 1
    return
  }
  const online = Object.fromEntries(rows.map((r) => [r.id, { choices: JSON.parse(r.choices), other: r.other, note: r.note, answeredOn: r.answered_on }]))
  const onlyHere = Object.keys(answers).filter((id) => !online[id])
  if (rows.length > 0) writeAnswers({ ...answers, ...online })
  answers = readAnswers()
  console.log(`${rows.length} answers in the online app.`)
  if (onlyHere.length > 0) console.log(`Only in answers.json, not online (cleared there, or given on this PC): ${onlyHere.join(', ')}`)
  console.log('')
}

function check() {
  const problems = []
  const written = new Set()
  for (const { code, file } of modules) {
    const full = path.join(root, file)
    if (!fs.existsSync(full)) continue
    const section = fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n').split(/^## Open questions for the owner\s*$/m)[1]?.split(/^## /m)[0] ?? ''
    for (const line of section.match(/^- (?!\(none).*$/gm) ?? []) {
      const id = /^- \*\*([A-Z]+-[A-Z0-9]+-Q\d+)\*\*/.exec(line)?.[1]
      if (!id) problems.push(`${file}: an open question has no code: ${line.slice(0, 80)}`)
      else if (!id.startsWith(`${code}-Q`) || written.has(id)) problems.push(`${file}: ${id} is a wrong or repeated code`)
      else written.add(id)
    }
  }
  const asked = new Set()
  for (const q of QUESTIONS) {
    for (const id of [q.id, ...(q.also ?? [])]) {
      if (asked.has(id)) problems.push(`${id} is asked twice in questions.js`)
      asked.add(id)
      if (!fileOf(id)) problems.push(`${id}: no such module`)
      if (!q.rule && !written.has(id)) problems.push(`${id} is in questions.js, but not an open question of ${fileOf(id)}; when it is settled, give it its "rule"`)
      if (q.rule && written.has(id)) problems.push(`${id} is settled (${q.rule}), but still an open question of ${fileOf(id)}`)
    }
    if (q.options.length < 2 || new Set(q.options).size !== q.options.length) problems.push(`${q.id}: needs two or more different options`)
    if (q.suggested !== undefined && !q.options[q.suggested]) problems.push(`${q.id}: the suggested option does not exist`)
  }
  for (const id of written) if (!asked.has(id)) problems.push(`${id} is an open question of ${fileOf(id)}, but not in questions.js`)
  for (const [id, a] of Object.entries(answers)) {
    const q = QUESTIONS.find((x) => x.id === id)
    if (!q) problems.push(`answers.json: ${id} is not a question`)
    else if (!a.choices.every((c) => q.options.includes(c))) problems.push(`answers.json: ${id} was answered with an option that has been reworded since`)
  }
  if (problems.length > 0) {
    console.error(problems.join('\n'))
    process.exit(1)
  }
  console.log(`${QUESTIONS.length} questions cover the ${written.size} open questions of the logic files.`)
}

function waiting() {
  const list = QUESTIONS.filter((q) => !q.rule && answers[q.id])
  for (const q of list) {
    const a = answers[q.id]
    const given = [...a.choices, ...(a.other ? [`Other: ${a.other}`] : [])]
    console.log(`${q.id}  (${a.answeredOn})  ${q.ask}`)
    console.log(given.length > 0 ? given.map((g) => `  -> ${g}`).join('\n') : '  -> no answer yet, only a note')
    if (a.note) console.log(`  note: ${a.note}`)
    console.log(`  in: ${[q.id, ...(q.also ?? [])].map((id) => `${fileOf(id)} (${id})`).join(', ')}\n`)
  }
  const open = QUESTIONS.filter((q) => !q.rule && !answers[q.id]).length
  console.log(`${list.length} answered and waiting to be written into the rules, ${open} not answered yet, ${QUESTIONS.length - list.length - open} settled.`)
}

if (process.argv[2] === 'check') check()
else {
  if (process.argv[2] !== 'local') pull()
  waiting()
}

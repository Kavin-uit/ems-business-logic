import { useMemo, useState } from 'react'
import { QUESTIONS } from '../../questions/questions.js'
import { downloadAnswers, isAnswered } from '../lib/answers.js'
import { MENUS } from '../modules.js'

const EMPTY = { choices: [], other: '', note: '' }

/** The module a question belongs to, from its code: "EP-09-Q1" is a question of EP-09. */
const MODULES = new Map(MENUS.flatMap((menu) => menu.modules.map((m) => [m.code, { ...m, menu }])))
const moduleOf = (id) => MODULES.get(id.replace(/-Q\d+$/, ''))

function QuestionCard({ question: q, number, count, answer, readOnly, onSave }) {
  const [draft, setDraft] = useState({ ...EMPTY, ...answer })
  const [otherOpen, setOtherOpen] = useState(Boolean(answer?.other))
  const [noteOpen, setNoteOpen] = useState(Boolean(answer?.note))
  const [state, setState] = useState({ busy: false, problem: '' })
  const module = moduleOf(q.id)
  const settled = Boolean(q.rule)
  const closed = settled || readOnly

  const save = async (next) => {
    setDraft(next)
    setState({ busy: true, problem: '' })
    try {
      await onSave(q.id, { choices: next.choices, other: next.other, note: next.note })
      setState({ busy: false, problem: '' })
    } catch (e) {
      setState({ busy: false, problem: e.message })
    }
  }
  const pick = (option) => {
    if (q.multi) return save({ ...draft, choices: draft.choices.includes(option) ? draft.choices.filter((c) => c !== option) : [...draft.choices, option] })
    setOtherOpen(false)
    return save({ ...draft, choices: [option], other: '' })
  }
  const pickOther = () => {
    const open = q.multi ? !otherOpen : true
    setOtherOpen(open)
    const next = { ...draft, choices: q.multi ? draft.choices : [], other: open ? draft.other : '' }
    if (next.choices.length !== draft.choices.length || next.other !== draft.other) save(next)
    else setDraft(next)
  }
  // Text is saved when the box is left, and only when it changed.
  const saveText = (key) => draft[key].trim() !== (answer?.[key] ?? '') && save(draft)
  const clear = () => {
    setOtherOpen(false)
    setNoteOpen(false)
    save(EMPTY)
  }

  const answered = isAnswered(answer)
  const row = (on) => `flex ${closed ? '' : 'cursor-pointer'} items-start gap-2.5 rounded-md border px-3 py-2 text-[14.5px] ${on ? 'border-indigo-500 bg-indigo-50 text-slate-900' : 'border-slate-200 text-slate-700 hover:border-indigo-300'}`
  const kind = q.multi ? 'checkbox' : 'radio'
  const box = 'mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-[14.5px] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'

  return (
    <li id={q.id} className={`relative rounded-lg border bg-white p-4 ${answered || settled ? 'border-emerald-300' : 'border-slate-200'}`}>
      <fieldset disabled={closed}>
        <legend className="sr-only">{q.ask}</legend>
        <div className="mb-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
          <span className="font-semibold tabular-nums text-slate-700">Question {number} of {count}</span>
          <span>·</span>
          <a href={`#/${module.menu.key}/${module.key}`} className="font-semibold text-indigo-700 hover:underline">{module.name}</a>
          <span className="font-mono text-[11px] text-slate-500">{q.id}</span>
          <span role="status" className="ml-auto font-semibold text-emerald-700">
            {settled ? `Settled: rule ${q.rule}` : state.busy ? 'Saving…' : answered ? 'Answered ✓' : ''}
          </span>
        </div>
        <p aria-hidden className="text-[15.5px] font-semibold leading-snug text-slate-900">{q.ask}</p>
        {q.now && <p className="mt-1 text-[13.5px] text-slate-600"><span className="font-semibold">Today:</span> {q.now}</p>}
        <div className="mt-3 space-y-1.5">
          {q.options.map((option, i) => {
            const on = draft.choices.includes(option)
            return (
              <label key={option} className={row(on)}>
                <input type={kind} name={q.id} checked={on} onChange={() => pick(option)} className="mt-1 accent-indigo-600" />
                <span>{option}{q.suggested === i && <span className="ml-2 whitespace-nowrap rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-600">Suggested</span>}</span>
              </label>
            )
          })}
          <label className={row(otherOpen)}>
            <input type={kind} name={q.id} checked={otherOpen} onChange={pickOther} className="mt-1 accent-indigo-600" />
            <span>Other: write your own answer</span>
          </label>
          {otherOpen && (
            <textarea aria-label={`Your own answer to question ${number}`} rows={2} maxLength={2000} value={draft.other} placeholder="Write how it is done in your college"
              onChange={(e) => setDraft({ ...draft, other: e.target.value })} onBlur={() => saveText('other')} className={box} />
          )}
        </div>
        {noteOpen && (
          <label className="mt-2.5 block text-[13px] font-semibold text-slate-700">
            Note
            <textarea rows={2} maxLength={2000} value={draft.note} placeholder="An exception, an amount, a date …" onChange={(e) => setDraft({ ...draft, note: e.target.value })} onBlur={() => saveText('note')} className={`${box} font-normal`} />
          </label>
        )}
        {!closed && (
          <div className="mt-2.5 flex gap-4 text-[13px] font-semibold">
            {!noteOpen && <button type="button" onClick={() => setNoteOpen(true)} className="text-indigo-700 hover:underline">Add a note</button>}
            {(answered || answer?.note) && <button type="button" onClick={clear} className="text-slate-500 hover:underline">Clear answer</button>}
          </div>
        )}
        {state.problem && <p role="alert" className="mt-2 rounded bg-rose-50 px-3 py-2 text-[13.5px] text-rose-800">{state.problem}</p>}
      </fieldset>
    </li>
  )
}

const FIRST = 'first'

/** The questions for the client: pick an option or write an answer; each one is saved at once. */
export function Questionnaire({ answers, onSave, kept }) {
  const [part, setPart] = useState(FIRST)
  const [openOnly, setOpenOnly] = useState(false)
  // Under "Only unanswered" a question stays on screen after it is answered, until the list is chosen again.
  const [hidden, setHidden] = useState(() => new Set())

  const all = useMemo(() => QUESTIONS.map((q) => ({ q, menu: moduleOf(q.id).menu })), [])
  const parts = [
    { key: FIRST, name: 'Answer these first', items: all.filter((x) => x.q.first) },
    ...MENUS.map((menu) => ({ key: menu.key, name: menu.name, items: all.filter((x) => x.menu.key === menu.key) })),
  ].filter((p) => p.items.length > 0)

  if (kept === 'failed') return <p role="alert" className="rounded bg-rose-50 px-3 py-2 text-rose-800">The answers could not be loaded. Please check the connection and open the page again.</p>
  if (answers === null) return <p className="text-slate-500">Loading the answers…</p>
  const done = (x) => Boolean(x.q.rule) || isAnswered(answers[x.q.id])
  const total = all.filter(done).length
  const hideAnswered = () => setHidden(new Set(all.filter(done).map((x) => x.q.id)))
  const choosePart = (key) => {
    setPart(key)
    hideAnswered()
  }
  const at = parts.findIndex((p) => p.key === part)
  // Numbered inside the part, so the numbers stay the same when the answered ones are hidden.
  const shown = parts[at].items.map((x, i) => ({ ...x, number: i + 1 })).filter((x) => !openOnly || !hidden.has(x.q.id))
  const next = parts[at + 1]

  return (
    <div>
      <h1 className="mb-1 text-2xl font-bold text-slate-900">Questions for the college</h1>
      <p className="mb-4 text-[14.5px] text-slate-600">
        Please choose how it is done in your college. If no option fits, choose “Other” and write your answer. Each answer is saved as soon as you give it, so you can stop and continue at any time.
      </p>

      <div className="mb-4 rounded-lg border border-slate-200 bg-white p-4">
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 text-sm">
          <span><strong className="tabular-nums text-slate-900">{total} of {all.length}</strong> answered</span>
          <button type="button" onClick={() => downloadAnswers(answers)} disabled={Object.keys(answers).length === 0} className="font-semibold text-indigo-700 hover:underline disabled:text-slate-400 disabled:no-underline">Download the answers</button>
        </div>
        <div role="progressbar" aria-label="Questions answered" aria-valuemin={0} aria-valuemax={all.length} aria-valuenow={total} className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-emerald-500 transition-[width]" style={{ width: `${(total / all.length) * 100}%` }} />
        </div>
        {kept === 'reader' && (
          <p className="mt-3 rounded bg-amber-50 px-3 py-2 text-[13.5px] text-amber-900">You can read the questions and answers here. To answer, please open the page with the full link you were sent.</p>
        )}
        {kept === 'browser' && (
          <p className="mt-3 rounded bg-amber-50 px-3 py-2 text-[13.5px] text-amber-900">The answers are kept only in this browser. When you have finished, choose “Download the answers” and send us the file.</p>
        )}
      </div>

      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Parts">
        {parts.map((p) => {
          const n = p.items.filter(done).length
          const on = p.key === part
          return (
            <button key={p.key} type="button" aria-pressed={on} onClick={() => choosePart(p.key)}
              className={`rounded-full border px-3 py-1 text-[13px] font-semibold ${on ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-indigo-400'}`}>
              {p.name} <span className={`ml-1 font-normal tabular-nums ${on ? 'text-indigo-100' : 'text-slate-500'}`}>{n}/{p.items.length}</span>
            </button>
          )
        })}
      </div>
      <label className="mb-4 inline-flex items-center gap-2 text-[13.5px] text-slate-700">
        <input type="checkbox" checked={openOnly} onChange={(e) => { setOpenOnly(e.target.checked); hideAnswered() }} className="accent-indigo-600" />
        Show only unanswered questions
      </label>

      {shown.length === 0 && <p className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">Every question in this part is answered. Thank you.</p>}
      <ol className="space-y-3">
        {shown.map(({ q, number }) => <QuestionCard key={q.id} question={q} number={number} count={parts[at].items.length} answer={answers[q.id]} readOnly={kept === 'reader'} onSave={onSave} />)}
      </ol>
      {next && (
        <button type="button" onClick={(e) => { choosePart(next.key); e.currentTarget.closest('main')?.scrollTo(0, 0) }} className="mt-5 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
          Next: {next.name}
        </button>
      )}
    </div>
  )
}

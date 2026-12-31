import { useCallback, useEffect, useRef, useState } from 'react'

const KEY = 'ems-business-logic-answers'
const inBrowser = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}')
  } catch {
    return {}
  }
}

/**
 * The client's answers, by question code. They are saved in the project (questions/answers.json) through the server that
 * shows this page; when there is none, in this browser only (`kept` is then "browser"). Online, someone without the full
 * link may only read them ("reader"). When they cannot be loaded, `kept` is "failed" and nothing can be answered, so no answer is given to a page that would lose it.
 */
export function useAnswers() {
  const [answers, setAnswers] = useState(null)
  const [kept, setKept] = useState('project')
  const queue = useRef(Promise.resolve())

  useEffect(() => {
    let gone = false
    fetch('/api/answers')
      .then(async (r) => {
        const isServer = r.headers.get('content-type')?.includes('json')
        const all = isServer && r.ok ? await r.json() : null
        if (gone) return
        if (all) {
          if (r.headers.get('x-may-save') === 'no') setKept('reader')
          setAnswers(all)
        }
        else if (isServer) setKept('failed')
        else {
          setKept('browser')
          setAnswers(inBrowser())
        }
      })
      .catch(() => !gone && setKept('failed'))
    return () => {
      gone = true
    }
  }, [])

  /** Saves one answer; the promise fails with the reason when it could not be saved. One at a time, in order. */
  const save = useCallback(
    (id, answer) => {
      const run = async () => {
        let saved
        if (kept === 'browser') {
          const empty = answer.choices.length === 0 && !answer.other.trim() && !answer.note.trim()
          saved = empty ? null : { ...answer, answeredOn: new Date().toISOString().slice(0, 10) }
          const all = inBrowser()
          if (saved) all[id] = saved
          else delete all[id]
          localStorage.setItem(KEY, JSON.stringify(all))
        } else {
          const r = await fetch(`/api/answers/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(answer) }).catch(() => null)
          const body = await r?.json().catch(() => null)
          if (!r?.ok) throw new Error(body?.problem ?? 'Not saved: the page has lost its server. Please try again.')
          saved = body.answer
        }
        setAnswers((all) => {
          const next = { ...all }
          if (saved) next[id] = saved
          else delete next[id]
          return next
        })
      }
      const result = queue.current.then(run)
      queue.current = result.catch(() => {})
      return result
    },
    [kept],
  )

  return { answers, save, kept }
}

/** An answer counts once an option is chosen or an own answer is written; a note alone does not settle anything. */
export const isAnswered = (answer) => Boolean(answer && (answer.choices.length > 0 || answer.other))

/** Gives the answers to the reader as a file named answers.json. */
export function downloadAnswers(answers) {
  const url = URL.createObjectURL(new Blob([`${JSON.stringify(answers, null, 2)}\n`], { type: 'application/json' }))
  const link = Object.assign(document.createElement('a'), { href: url, download: 'answers.json' })
  link.click()
  URL.revokeObjectURL(url)
}

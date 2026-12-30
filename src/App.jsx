import { useEffect, useMemo, useState } from 'react'
import { Markdown } from './components/Markdown.jsx'
import { Questionnaire } from './components/Questionnaire.jsx'
import { QUESTIONS } from '../questions/questions.js'
import { isAnswered, useAnswers } from './lib/answers.js'
import { allModules, findings, FIXED, pathOf, readme } from './lib/logic.js'
import { MENUS } from './modules.js'

/** The page from the address: `#/<menu>/<module>`, or the overview when empty. */
function useRoute() {
  const read = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const onHash = () => setRoute(read())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return route
}

function Counts({ counts, missing }) {
  if (missing) return <span className="shrink-0 whitespace-nowrap rounded bg-rose-50 px-1.5 text-[11px] font-semibold text-rose-700">not written</span>
  return (
    <span className="flex shrink-0 gap-1 text-[11px] font-semibold tabular-nums">
      {counts.confirmed > 0 && <span className="rounded bg-emerald-100 px-1.5 text-emerald-800" title="Confirmed rules">{counts.confirmed}</span>}
      {counts.draft > 0 && <span className="rounded bg-amber-100 px-1.5 text-amber-800" title="Draft rules">{counts.draft}</span>}
      {counts.questions > 0 && <span className="rounded bg-sky-100 px-1.5 text-sky-800" title="Open questions for the owner">?{counts.questions}</span>}
    </span>
  )
}

function Sidebar({ modules, current, found, unanswered }) {
  const link = (href, active) => `flex items-center justify-between gap-2 rounded px-2 py-1 font-semibold ${active ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'}`
  return (
    <nav className="flex flex-col gap-4 p-3 text-[13.5px]">
      <div className="space-y-0.5">
        <a href="#/" className={link('#/', current === null)}>Overview</a>
        <a href="#/bugs" className={link('#/bugs', current === 'bugs')}>
          App bugs found
          {current !== 'bugs' && <span className="rounded bg-rose-100 px-1.5 text-[11px] text-rose-800 tabular-nums">{found.bugs.length}</span>}
        </a>
        <a href="#/questions" className={link('#/questions', current === 'questions')}>
          Questions for the college
          {current !== 'questions' && <span className="rounded bg-sky-100 px-1.5 text-[11px] text-sky-800 tabular-nums" title="Not answered yet">{unanswered}</span>}
        </a>
      </div>
      {MENUS.map((menu) => (
        <div key={menu.key}>
          <div className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">{menu.name}</div>
          <ul className="space-y-0.5">
            {modules.filter((m) => m.menu.key === menu.key).map((m) => {
              const active = current === `${menu.key}/${m.key}`
              return (
                <li key={m.key}>
                  <a href={`#/${menu.key}/${m.key}`} className={`flex items-center justify-between gap-2 rounded px-2 py-1 ${active ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'}`}>
                    <span className="truncate"><span className={`mr-1.5 font-mono text-[11px] ${active ? 'text-indigo-100' : 'text-slate-400'}`}>{m.code}</span>{m.name}</span>
                    {!active && <Counts counts={m.counts} missing={m.text === null} />}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}

function Overview({ modules, found, unanswered }) {
  const total = modules.reduce((t, m) => ({ draft: t.draft + m.counts.draft, confirmed: t.confirmed + m.counts.confirmed, questions: t.questions + m.counts.questions }), { draft: 0, confirmed: 0, questions: 0 })
  const missing = modules.filter((m) => m.text === null).length
  return (
    <div>
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {[
          ['Confirmed rules', total.confirmed, 'text-emerald-700', null],
          ['Draft rules', total.draft, 'text-amber-700', null],
          ['Questions to answer', unanswered, 'text-sky-700', '#/questions'],
          ['App bugs found', found.bugs.length, 'text-rose-700', '#/bugs'],
          ['Modules not written', missing, 'text-slate-700', null],
        ].map(([label, n, tone, href]) => {
          const body = (
            <>
              <div className={`text-2xl font-bold tabular-nums ${tone}`}>{n}</div>
              <div className="text-xs text-slate-500">{label}</div>
            </>
          )
          return href ? (
            <a key={label} href={href} className="rounded-lg border border-slate-200 bg-white p-3 hover:border-indigo-300">{body}</a>
          ) : (
            <div key={label} className="rounded-lg border border-slate-200 bg-white p-3">{body}</div>
          )
        })}
      </div>
      <Markdown text={readme()} />
    </div>
  )
}

function ModulePage({ module }) {
  if (module.text === null) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-slate-600">
        <h1 className="mb-2 text-xl font-bold text-slate-900">{module.name} ({module.code})</h1>
        No business logic written yet. Create <code className="rounded bg-slate-100 px-1 font-mono">{pathOf(module.menu.key, module.key).slice(1)}</code> following <code className="rounded bg-slate-100 px-1 font-mono">logic/README.md</code>.
      </div>
    )
  }
  return (
    <article>
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <span>{module.menu.name}</span>
        <span>·</span>
        <code className="rounded bg-slate-100 px-1 font-mono">{pathOf(module.menu.key, module.key).slice(1)}</code>
        <Counts counts={module.counts} missing={false} />
      </div>
      <Markdown text={module.text} />
    </article>
  )
}

/** Every app bug found, grouped by menu and module, each linking to its module. */
function BugsPage({ items, fixed }) {
  const groups = MENUS.map((menu) => ({ menu, items: items.filter((i) => i.module.menu.key === menu.key) })).filter((g) => g.items.length > 0)
  return (
    <div>
      <h1 className="mb-1 text-2xl font-bold text-slate-900">App bugs found</h1>
      <p className="mb-5 text-sm text-slate-500">
        {`${items.length} places where the EMS app breaks or misses a rule, from every module's "Known app gaps". Report them to the dev team.${fixed.length ? ` ${fixed.length} fixed by the devs, listed at the end.` : ''}`}
      </p>
      {groups.map(({ menu, items: list }) => (
        <section key={menu.key} className="mb-6">
          <h2 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">{menu.name}</h2>
          <ol className="space-y-2">
            {list.map(({ module: m, text }, i) => (
              <li key={`${m.key}-${i}`} className="rounded-lg border border-rose-200 bg-white p-3">
                <a href={`#/${m.menu.key}/${m.key}`} className="mb-1 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:underline">
                  <span className="font-mono text-slate-400">{m.code}</span>{m.name}
                </a>
                <div className="text-[13.5px]"><Markdown text={text} /></div>
              </li>
            ))}
          </ol>
        </section>
      ))}
      {fixed.length > 0 && (
        <section className="mb-6">
          <h2 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-emerald-700">Fixed by the devs ({fixed.length})</h2>
          <ol className="space-y-2">
            {fixed.map(({ module: m, text }, i) => (
              <li key={`fixed-${m.key}-${i}`} className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 text-slate-500">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="rounded bg-emerald-100 px-1.5 text-[11px] font-semibold text-emerald-800">Fixed {text.match(FIXED)[1]}</span>
                  <a href={`#/${m.menu.key}/${m.key}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:underline">
                    <span className="font-mono text-slate-400">{m.code}</span>{m.name}
                  </a>
                </div>
                <div className="text-[13.5px]"><Markdown text={text.replace(FIXED, '')} /></div>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  )
}

/** Modules whose text holds every search word, with the matching lines. */
function search(modules, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return modules
    .filter((m) => m.text !== null)
    .map((m) => {
      const lower = `${m.text} ${m.name} ${m.code}`.toLowerCase()
      if (!words.every((w) => lower.includes(w))) return null
      const lines = m.text.split('\n').filter((l) => words.some((w) => l.toLowerCase().includes(w)) && !l.startsWith('#')).slice(0, 4)
      return { module: m, lines }
    })
    .filter(Boolean)
}

function SearchResults({ results, query }) {
  if (results.length === 0) return <p className="text-slate-500">No rule mentions “{query}”.</p>
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-500">{results.length} module{results.length === 1 ? '' : 's'} mention “{query}”.</p>
      {results.map(({ module: m, lines }) => (
        <a key={`${m.menu.key}/${m.key}`} href={`#/${m.menu.key}/${m.key}`} className="block rounded-lg border border-slate-200 bg-white p-3 hover:border-indigo-300">
          <div className="mb-1 font-semibold text-slate-900"><span className="mr-1.5 font-mono text-xs text-slate-400">{m.code}</span>{m.name}<span className="ml-2 text-xs font-normal text-slate-500">{m.menu.name}</span></div>
          {lines.map((l, i) => <div key={i} className="text-[13px]"><Markdown text={l.replace(/^\s*[-*]\s+/, '')} highlight={query} /></div>)}
        </a>
      ))}
    </div>
  )
}

export default function App() {
  const route = useRoute()
  const [query, setQuery] = useState('')
  const { answers, save, kept } = useAnswers()
  const unanswered = QUESTIONS.filter((q) => !q.rule && !isAnswered(answers?.[q.id])).length
  const modules = useMemo(() => allModules(), [])
  const found = useMemo(() => findings(modules), [modules])
  const page = route.length === 1 && (route[0] === 'bugs' || route[0] === 'questions') ? route[0] : null
  const current = route.length === 2 ? `${route[0]}/${route[1]}` : page
  const module = modules.find((m) => `${m.menu.key}/${m.key}` === current)
  const results = useMemo(() => (query.trim() ? search(modules, query) : null), [modules, query])

  useEffect(() => {
    const titles = { bugs: 'App bugs found', questions: 'Questions for the college' }
    document.title = module ? `${module.code} ${module.name} · EMS business logic` : page ? `${titles[page]} · EMS business logic` : 'EMS business logic'
    window.scrollTo(0, 0)
  }, [module, page])

  return (
    <div className="flex h-screen flex-col bg-slate-50">
      <header className="flex items-center gap-4 border-b border-slate-200 bg-white px-4 py-2.5">
        <a href="#/" className="font-bold text-slate-900">EMS business logic <span className="font-normal text-slate-500">· the rules in plain words</span></a>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search every rule (e.g. arrear, dummy number, absent)"
          aria-label="Search every rule"
          className="ml-auto w-full max-w-md rounded-md border border-slate-300 px-3 py-1.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
      </header>
      <div className="flex min-h-0 flex-1">
        <aside className="w-80 shrink-0 overflow-y-auto border-r border-slate-200 bg-white">
          <Sidebar modules={modules} current={current} found={found} unanswered={unanswered} />
        </aside>
        <main className="min-w-0 flex-1 overflow-y-auto">
          <div className="mx-auto max-w-4xl px-8 py-6">
            {results ? (
              <SearchResults results={results} query={query} />
            ) : module ? (
              <ModulePage module={module} />
            ) : page === 'bugs' ? (
              <BugsPage items={found.bugs} fixed={found.fixed} />
            ) : page === 'questions' ? (
              <Questionnaire answers={answers} onSave={save} kept={kept} />
            ) : (
              <Overview modules={modules} found={found} unanswered={unanswered} />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

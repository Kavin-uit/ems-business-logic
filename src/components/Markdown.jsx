/**
 * A small renderer for the logic files: headings, paragraphs, lists, tables, code blocks, **bold**, `code`, and the
 * rule status tags [DRAFT] / [CONFIRMED date] shown as badges. No extra package: the files only use these.
 */

function Inline({ text, highlight }) {
  const parts = []
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[DRAFT\]|\[CONFIRMED[^\]]*\])/g
  let last = 0
  for (const match of text.matchAll(pattern)) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    const token = match[0]
    if (token.startsWith('**')) parts.push(<strong key={match.index} className="font-semibold text-slate-900">{token.slice(2, -2)}</strong>)
    else if (token.startsWith('`')) parts.push(<code key={match.index} className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.85em] text-slate-800">{token.slice(1, -1)}</code>)
    else if (token === '[DRAFT]') parts.push(<span key={match.index} className="mx-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-[11px] font-bold tracking-wide text-amber-800">DRAFT</span>)
    else parts.push(<span key={match.index} className="mx-0.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-bold tracking-wide text-emerald-800">{token.slice(1, -1)}</span>)
    last = match.index + token.length
  }
  if (last < text.length) parts.push(text.slice(last))
  if (!highlight) return parts
  // Highlight the search words in the plain-text pieces.
  const words = highlight.toLowerCase().split(/\s+/).filter(Boolean)
  if (words.length === 0) return parts
  const re = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
  return parts.map((p, i) =>
    typeof p === 'string'
      ? p.split(re).map((s, j) => (j % 2 === 1 ? <mark key={`${i}-${j}`} className="rounded bg-yellow-200 px-0.5">{s}</mark> : s))
      : p,
  )
}

const cellsOf = (line) => line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())

/** Splits the text into blocks: heading, paragraph, list, table, code. */
function blocksOf(text) {
  const lines = text.replace(/\r\n/g, '\n').split('\n')
  const blocks = []
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (line.trim() === '') continue
    if (line.startsWith('```')) {
      const body = []
      for (i++; i < lines.length && !lines[i].startsWith('```'); i++) body.push(lines[i])
      blocks.push({ type: 'code', text: body.join('\n') })
      continue
    }
    const heading = /^(#{1,4})\s+(.*)$/.exec(line)
    if (heading) {
      blocks.push({ type: 'heading', level: heading[1].length, text: heading[2] })
      continue
    }
    if (line.trim().startsWith('|')) {
      const rows = []
      for (; i < lines.length && lines[i].trim().startsWith('|'); i++) rows.push(lines[i])
      i--
      const body = rows.filter((r) => !/^\s*\|[\s:|-]+\|\s*$/.test(r))
      blocks.push({ type: 'table', head: cellsOf(body[0] ?? ''), rows: body.slice(1).map(cellsOf) })
      continue
    }
    if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      const items = []
      for (; i < lines.length && lines[i].trim() !== '' && !/^#{1,4}\s/.test(lines[i]); i++) {
        const item = /^(\s*)([-*]|\d+\.)\s+(.*)$/.exec(lines[i])
        if (item) items.push({ depth: Math.floor(item[1].length / 2), ordered: /\d/.test(item[2]), text: item[3] })
        else if (items.length > 0) items[items.length - 1].text += ` ${lines[i].trim()}`
      }
      i--
      blocks.push({ type: 'list', items })
      continue
    }
    const para = [line.trim()]
    for (i++; i < lines.length && lines[i].trim() !== '' && !/^(#{1,4}\s|\s*([-*]|\d+\.)\s|\s*\||```)/.test(lines[i]); i++) para.push(lines[i].trim())
    i--
    blocks.push({ type: 'paragraph', text: para.join(' ') })
  }
  return blocks
}

const HEADING = {
  1: 'mt-0 mb-2 text-2xl font-bold text-slate-900',
  2: 'mt-7 mb-2 border-b border-slate-200 pb-1 text-lg font-semibold text-slate-900',
  3: 'mt-5 mb-1.5 text-base font-semibold text-slate-900',
  4: 'mt-4 mb-1 text-sm font-semibold uppercase tracking-wide text-slate-600',
}

export function Markdown({ text, highlight = '' }) {
  return (
    <div className="text-[14.5px] leading-relaxed text-slate-700">
      {blocksOf(text).map((b, i) => {
        if (b.type === 'heading') {
          const Tag = `h${b.level}`
          const id = b.text.toLowerCase().replace(/[^a-z0-9]+/g, '-')
          return <Tag key={i} id={id} className={HEADING[b.level]}><Inline text={b.text} highlight={highlight} /></Tag>
        }
        if (b.type === 'code') return <pre key={i} className="my-3 overflow-x-auto rounded-md bg-slate-900 p-3 font-mono text-[12.5px] leading-snug text-slate-100">{b.text}</pre>
        if (b.type === 'table') {
          return (
            <div key={i} className="my-3 overflow-x-auto">
              <table className="w-full border-collapse text-[13.5px]">
                <thead><tr>{b.head.map((h, j) => <th key={j} className="border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-left font-semibold text-slate-800"><Inline text={h} /></th>)}</tr></thead>
                <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k} className="border border-slate-200 px-2.5 py-1.5 align-top"><Inline text={c} highlight={highlight} /></td>)}</tr>)}</tbody>
              </table>
            </div>
          )
        }
        if (b.type === 'list') {
          return (
            <ul key={i} className="my-2 space-y-1.5">
              {b.items.map((it, j) => (
                <li key={j} className="flex gap-2" style={{ marginLeft: `${it.depth * 1.25}rem` }}>
                  <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-slate-400" aria-hidden />
                  <span><Inline text={it.text} highlight={highlight} /></span>
                </li>
              ))}
            </ul>
          )
        }
        return <p key={i} className="my-2"><Inline text={b.text} highlight={highlight} /></p>
      })}
    </div>
  )
}

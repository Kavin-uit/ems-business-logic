import { MENUS } from '../modules.js'

/**
 * Every logic file, read as plain text at build time: `/logic/<menu>/<module>.md` -> its text.
 * Vite reloads the page when a file changes, so editing the text is all it takes.
 */
const FILES = import.meta.glob('/logic/**/*.md', { query: '?raw', import: 'default', eager: true })

export const pathOf = (menuKey, moduleKey) => `/logic/${menuKey}/${moduleKey}.md`

export const textOf = (menuKey, moduleKey) => FILES[pathOf(menuKey, moduleKey)] ?? null

export const readme = () => FILES['/logic/README.md'] ?? ''

/** Counts of rules by status in a file: [DRAFT] and [CONFIRMED ...]. */
export function ruleCounts(text) {
  if (!text) return { draft: 0, confirmed: 0, questions: 0 }
  const draft = (text.match(/\[DRAFT\]/g) ?? []).length
  const confirmed = (text.match(/\[CONFIRMED[^\]]*\]/g) ?? []).length
  const section = text.split(/^## Open questions for the owner\s*$/m)[1]?.split(/^## /m)[0] ?? ''
  const questions = (section.match(/^- (?!\(none)/gm) ?? []).length
  return { draft, confirmed, questions }
}

/** Every module with its text and counts, in menu order. */
export function allModules() {
  return MENUS.flatMap((menu) =>
    menu.modules.map((m) => {
      const text = textOf(menu.key, m.key)
      return { ...m, menu, text, counts: ruleCounts(text) }
    }),
  )
}

/**
 * The list items under one "## <heading>" of a file, each as one line of text (an item's indented continuation lines
 * are joined to it). Placeholders such as "(none recorded yet)" are left out.
 */
export function sectionItems(text, heading) {
  if (!text) return []
  const section = text.split(new RegExp(`^## ${heading}\\s*$`, 'm'))[1]?.split(/^## /m)[0] ?? ''
  const items = []
  for (const line of section.split('\n')) {
    if (/^- /.test(line)) items.push(line.slice(2).trim())
    else if (/^\s+\S/.test(line) && items.length > 0) items[items.length - 1] += ` ${line.trim()}`
  }
  return items.filter((i) => !/^\(none/i.test(i))
}

/** A Known app gaps entry the devs have fixed starts with "[FIXED yyyy-mm-dd]". */
export const FIXED = /^\[FIXED (\d{4}-\d{2}-\d{2})\]\s*/

/** Every known app gap (bug found, open or fixed) and every open question, with the module each belongs to, in menu order. */
export function findings(modules) {
  const of = (heading) => modules.flatMap((m) => sectionItems(m.text, heading).map((text) => ({ module: m, text })))
  const gaps = of('Known app gaps')
  const isFixed = (g) => FIXED.test(g.text)
  return { bugs: gaps.filter((g) => !isFixed(g)), fixed: gaps.filter(isFixed), questions: of('Open questions for the owner') }
}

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

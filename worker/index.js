import { checkAnswer, MAX_BODY } from '../questions/check.js'

/**
 * The online app (Cloudflare Worker): the built page, and the client's answers in a D1 database.
 * Everyone may read it. Only someone with the access key may save an answer: the full link carries the key once (/?key=...),
 * then a cookie remembers it.
 */
const COOKIE = 'ems_access'
const encoder = new TextEncoder()
const digest = (text) => crypto.subtle.digest('SHA-256', encoder.encode(text))
const hex = (buffer) => [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, '0')).join('')
/** Compares without telling, by the time it takes, how much of the text was right. */
const same = async (a, b) => crypto.subtle.timingSafeEqual(await digest(a), await digest(b))

const HEADERS = {
  'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
}
const reply = (status, body, headers = {}) => new Response(body, { status, headers: { ...HEADERS, 'Cache-Control': 'no-store', ...headers } })
const json = (status, body) => reply(status, JSON.stringify(body), { 'Content-Type': 'application/json' })

const WRONG_KEY = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Wrong link</title>
<body style="font:16px/1.5 system-ui,sans-serif;max-width:32rem;margin:15vh auto;padding:0 1rem;color:#0f172a"><h1 style="font-size:1.4rem">This link is not right</h1>
<p>Please open the full link you were sent, or <a href="/">read the pages without it</a>.</p></body></html>`

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    // Without the secret nobody can save; reading goes on.
    const pass = env.ACCESS_KEY ? hex(await digest(`cookie:${env.ACCESS_KEY}`)) : null

    const key = url.searchParams.get('key')
    if (key !== null && request.method === 'GET') {
      if (!pass || !(await same(key, env.ACCESS_KEY))) return reply(401, WRONG_KEY, { 'Content-Type': 'text/html' })
      // The key leaves the address bar; what follows "#" in the link is kept by the browser.
      return reply(302, null, { Location: '/', 'Set-Cookie': `${COOKIE}=${pass}; Path=/; Max-Age=15552000; HttpOnly; Secure; SameSite=Lax` })
    }
    const cookie = new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]*)`).exec(request.headers.get('Cookie') ?? '')?.[1] ?? ''
    const maySave = pass !== null && (await same(cookie, pass))
    if (url.pathname.startsWith('/api/')) {
      if (!maySave && request.method !== 'GET') return json(401, { problem: 'Not saved: please open the page again with the full link you were sent.' })
      try {
        const response = await answers(request, url, env.DB)
        // The page shows the answers without boxes to change them when this says no.
        response.headers.set('X-May-Save', maySave ? 'yes' : 'no')
        return response
      } catch (e) {
        console.error(e)
        return json(500, { problem: 'The answer could not be saved. Please try again.' })
      }
    }
    const page = await env.ASSETS.fetch(request)
    const response = new Response(page.body, page)
    for (const [name, value] of Object.entries(HEADERS)) response.headers.set(name, value)
    return response
  },
}

async function answers(request, url, db) {
  const id = /^\/api\/answers(?:\/([A-Z0-9-]+))?$/.exec(url.pathname)?.[1]
  if (request.method === 'GET' && url.pathname === '/api/answers') {
    const { results } = await db.prepare('SELECT id, choices, other, note, answered_on FROM answers').all()
    return json(200, Object.fromEntries(results.map((r) => [r.id, { choices: JSON.parse(r.choices), other: r.other, note: r.note, answeredOn: r.answered_on }])))
  }
  if (request.method !== 'PUT' || !id) return json(405, { problem: 'Not possible.' })
  // Only this page may save: another website open in the same browser cannot.
  const origin = request.headers.get('Origin')
  if ((origin && origin !== url.origin) || !/^application\/json/.test(request.headers.get('Content-Type') ?? '')) return json(403, { problem: 'Not allowed.' })
  const text = await request.text()
  if (text.length > MAX_BODY) return json(413, { problem: 'The answer is too long.' })
  let body
  try {
    body = JSON.parse(text)
  } catch {
    return json(400, { problem: 'The answer could not be read.' })
  }
  const { answer, problem } = checkAnswer(id, body)
  if (problem) return json(400, { problem })
  if (answer) {
    await db
      .prepare('INSERT OR REPLACE INTO answers (id, choices, other, note, answered_on) VALUES (?, ?, ?, ?, ?)')
      .bind(id, JSON.stringify(answer.choices), answer.other, answer.note, answer.answeredOn)
      .run()
  } else await db.prepare('DELETE FROM answers WHERE id = ?').bind(id).run()
  return json(200, { answer })
}

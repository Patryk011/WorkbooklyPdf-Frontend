// In-memory stand-in for the backend: pnpm mock. Every browser without the MOCK cookie gets its own fresh state.
import { randomUUID } from 'node:crypto'
import { createServer } from 'node:http'
import { basename } from 'node:path'

import { isAnswerCorrect } from './check.mjs'
import { allFields, createBook, createState, mockTotp, recoveryCodes } from './state.mjs'

const port = Number(process.env.MOCK_PORT ?? 8080)
const states = new Map()

class CProblem extends Error {
  constructor(status, code, extra) {
    super(code)
    this.body = { status, code, ...extra }
  }
}

const requireFound = (value) => {
  if (!value) {
    throw new CProblem(404, 'NOT_FOUND')
  }
  return value
}

const currentUser = (state) => {
  const user = state.users.find(({ id }) => id === state.userId)
  if (!user) {
    throw new CProblem(401, 'UNAUTHENTICATED')
  }
  return user
}

const isSetupRequired = (user) => user.role === 'ADMIN' && !user.totpEnabled

const activeUser = (state) => {
  const user = currentUser(state)
  if (isSetupRequired(user)) {
    throw new CProblem(403, 'FORBIDDEN')
  }
  return user
}

const requireAdmin = (state) => {
  if (activeUser(state).role !== 'ADMIN') {
    throw new CProblem(403, 'FORBIDDEN')
  }
}

const requireEditor = (state) => {
  if (activeUser(state).role === 'DEMO') {
    throw new CProblem(403, 'FORBIDDEN')
  }
}

const ownBook = (state, bookId) => {
  const user = activeUser(state)
  return requireFound(state.books.find(({ id, ownerId }) => id === bookId && ownerId === user.id))
}

const activeConfig = (book) => book.versions.at(-1).config
const allExercises = (config) => config.units.flatMap(({ exercises }) => exercises)
const isAnswered = (book) => (field) => Boolean(book.answers.get(field.id)?.value.trim())

const unitProgress = (book) =>
  activeConfig(book).units.map(({ exercises, number, title }) => {
    const fields = exercises.flatMap((exercise) => exercise.fields)
    return { number, title, answered: fields.filter(isAnswered(book)).length, total: fields.length }
  })

const bookSummary = (book) => {
  const config = activeConfig(book)
  return {
    id: book.id,
    title: config.book.title,
    edition: config.book.edition ?? null,
    demo: config.book.demo ?? false,
    units: unitProgress(book),
    exerciseCount: allExercises(config).length,
    lastPosition: book.position,
  }
}

const publicField = ({ box, caseSensitive, id, options, type }) => ({ box, caseSensitive, id, options, type })
const publicConfig = (config) => ({
  ...config,
  units: config.units.map((unit) => ({
    ...unit,
    exercises: unit.exercises.map((exercise) => ({
      ...exercise,
      fields: exercise.fields.map(publicField),
    })),
  })),
})

const configResponse = (book, { config, version }, toConfig = (value) => value) => ({
  version,
  config: toConfig(config),
  unitFiles: [...book.unitIds].map(([number, unitId]) => ({ number, unitId })),
  mediaFiles: [...book.mediaIds].map(([key, mediaId]) => ({ key, mediaId })),
})

const findExercise = (book, exerciseId) =>
  requireFound(allExercises(activeConfig(book)).find(({ id }) => id === exerciseId))

const signedLink = (state, file, validSeconds) => {
  const token = randomUUID()
  state.links.set(token, requireFound(file))
  return { url: `/api/files/${token}`, expiresAt: new Date(Date.now() + validSeconds * 1000).toISOString() }
}

const signIn = (state, user) => {
  Object.assign(user, { failures: 0, lastLoginAt: new Date().toISOString() })
  Object.assign(state, { pendingUserId: null, userId: user.id })
}

const registerFailure = (user, code) => {
  user.failures += 1
  if (user.failures >= 5) {
    Object.assign(user, { failures: 0, lockedUntil: new Date(Date.now() + 15 * 60_000).toISOString() })
  }
  throw new CProblem(401, code)
}

const requireUnlocked = (user) => {
  if (user.lockedUntil && new Date(user.lockedUntil) > new Date()) {
    throw new CProblem(423, 'ACCOUNT_LOCKED', { lockedUntil: user.lockedUntil })
  }
}

const publicUser = ({ id, lastLoginAt, lockedUntil, role, totpEnabled, username }) => ({
  id,
  username,
  role,
  totpEnabled,
  lastLoginAt,
  lockedUntil,
})

const qrCode = () => {
  const cells = Array.from({ length: 29 * 29 }, (_, index) => index).filter((index) => (index * 7919) % 5 < 2)
  const path = cells.map((index) => `M${index % 29} ${Math.floor(index / 29)}h1v1h-1z`).join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29 29"><path fill="#16202e" d="${path}"/></svg>`
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
}

const routes = {
  'POST /api/auth/login': ({ body, state }) => {
    const user = state.users.find(({ username }) => username === body.username)
    if (!user?.password) {
      throw new CProblem(401, 'INVALID_CREDENTIALS')
    }
    requireUnlocked(user)
    if (user.password !== body.password) {
      registerFailure(user, 'INVALID_CREDENTIALS')
    }
    if (user.totpEnabled) {
      state.pendingUserId = user.id
      return { totpRequired: true }
    }
    signIn(state, user)
    return { totpRequired: false }
  },
  'POST /api/auth/totp': ({ body, state }) => {
    const user = state.users.find(({ id }) => id === state.pendingUserId)
    if (!user) {
      throw new CProblem(401, 'UNAUTHENTICATED')
    }
    requireUnlocked(user)
    if (body.code !== mockTotp && !recoveryCodes.includes(body.code.toUpperCase())) {
      registerFailure(user, 'INVALID_CODE')
    }
    signIn(state, user)
  },
  'POST /api/auth/demo': ({ state }) =>
    signIn(
      state,
      state.users.find(({ role }) => role === 'DEMO'),
    ),
  'POST /api/auth/logout': ({ state }) => {
    Object.assign(state, { pendingUserId: null, userId: null })
  },
  'GET /api/me': ({ state }) => {
    const user = currentUser(state)
    const { id, role, totpEnabled, username } = user
    return { id, username, role, totpEnabled, totpSetupRequired: isSetupRequired(user) }
  },
  'POST /api/me/totp/setup': ({ state }) => {
    currentUser(state)
    return { secret: 'MOCKMOCKMOCKMOCKMOCKMOCK', qrCode: qrCode() }
  },
  'POST /api/me/totp/confirm': ({ body, state }) => {
    const user = currentUser(state)
    if (body.code !== mockTotp) {
      throw new CProblem(422, 'INVALID_CODE')
    }
    user.totpEnabled = true
    return { codes: recoveryCodes }
  },
  'GET /api/books': ({ state }) => {
    const user = activeUser(state)
    return state.books.filter(({ ownerId }) => ownerId === user.id).map(bookSummary)
  },
  'POST /api/books': async ({ form, state }) => {
    requireEditor(state)
    const config = JSON.parse(await form.get('config').text())
    const files = await Promise.all(
      form
        .getAll('files')
        .map(async (file) => [file.name, { name: file.name, data: Buffer.from(await file.arrayBuffer()) }]),
    )
    const book = createBook({ config, files: new Map(files), ownerId: state.userId })
    state.books.push(book)
    return bookSummary(book)
  },
  'DELETE /api/books/:id': ({ params: [bookId], state }) => {
    requireEditor(state)
    const book = ownBook(state, bookId)
    state.books = state.books.filter((other) => other !== book)
  },
  'GET /api/books/:id/export': ({ params: [bookId], state }) => {
    const book = ownBook(state, bookId)
    return {
      schemaVersion: 1,
      bookTitle: activeConfig(book).book.title,
      exportedAt: new Date().toISOString(),
      answers: [...book.answers].map(([fieldId, answer]) => ({ fieldId, ...answer })),
      checks: [...book.checks.values()].flat(),
    }
  },
  'POST /api/books/:id/import': ({ body, params: [bookId], state }) => {
    const book = ownBook(state, bookId)
    book.answers = new Map(body.answers.map(({ fieldId, isCorrect, value }) => [fieldId, { value, isCorrect }]))
    book.checks = Map.groupBy(body.checks, ({ exerciseId }) => exerciseId)
    book.currentChecks = new Map()
  },
  'GET /api/books/:id/config': ({ params: [bookId], state }) => {
    const book = ownBook(state, bookId)
    return configResponse(book, book.versions.at(-1), publicConfig)
  },
  'PUT /api/books/:id/config': ({ body, params: [bookId], state }) => {
    requireEditor(state)
    const book = ownBook(state, bookId)
    if (body.baseVersion !== book.versions.at(-1).version) {
      throw new CProblem(409, 'VERSION_CONFLICT')
    }
    const saved = { version: body.baseVersion + 1, createdAt: new Date().toISOString() }
    book.versions.push({ ...saved, config: body.config })
    return saved
  },
  'GET /api/books/:id/config/full': ({ params: [bookId], query, state }) => {
    requireEditor(state)
    const book = ownBook(state, bookId)
    const version = Number(query.get('version') ?? book.versions.at(-1).version)
    return configResponse(book, requireFound(book.versions.find((entry) => entry.version === version)))
  },
  'GET /api/books/:id/config/versions': ({ params: [bookId], state }) =>
    ownBook(state, bookId)
      .versions.map(({ createdAt, version }) => ({ version, createdAt }))
      .reverse(),
  'GET /api/books/:id/progress': ({ params: [bookId], state }) => unitProgress(ownBook(state, bookId)),
  'PUT /api/books/:id/position': ({ body, params: [bookId], state }) => {
    ownBook(state, bookId).position = body
  },
  'GET /api/units/:id/pdf': ({ params: [unitId], state }) => {
    const user = activeUser(state)
    const book = requireFound(
      state.books.find(({ ownerId, unitIds }) => ownerId === user.id && [...unitIds.values()].includes(unitId)),
    )
    const [number] = [...book.unitIds].find(([, id]) => id === unitId)
    const { file } = activeConfig(book).units.find((unit) => unit.number === number)
    return signedLink(state, book.files.get(basename(file)), 60)
  },
  'GET /api/media/:id': ({ params: [mediaId], state }) => {
    const user = activeUser(state)
    const book = requireFound(
      state.books.find(({ mediaIds, ownerId }) => ownerId === user.id && [...mediaIds.values()].includes(mediaId)),
    )
    const [key] = [...book.mediaIds].find(([, id]) => id === mediaId)
    const { file } = activeConfig(book).media.find(({ id }) => id === key)
    return signedLink(state, book.files.get(basename(file)), 2 * 60 * 60)
  },
  'GET /api/books/:id/answers': ({ params: [bookId], query, state }) => {
    const book = ownBook(state, bookId)
    const unit = requireFound(activeConfig(book).units.find(({ number }) => number === Number(query.get('unit'))))
    const fieldIds = unit.exercises.flatMap(({ fields }) => fields.map(({ id }) => id))
    return {
      answers: fieldIds
        .filter((fieldId) => book.answers.has(fieldId))
        .map((fieldId) => ({ fieldId, ...book.answers.get(fieldId) })),
      checks: unit.exercises.flatMap(({ id }) => book.currentChecks.get(id) ?? []),
    }
  },
  'PUT /api/books/:id/answers': ({ body, params: [bookId], state }) => {
    const book = ownBook(state, bookId)
    const fieldIds = new Set(allFields(activeConfig(book)).map(({ id }) => id))
    if (body.answers.some(({ fieldId }) => !fieldIds.has(fieldId))) {
      throw new CProblem(400, 'VALIDATION')
    }
    body.answers.forEach(({ fieldId, value }) => {
      if (book.answers.get(fieldId)?.value !== value) {
        book.answers.set(fieldId, { value, isCorrect: null })
        book.currentChecks.delete(fieldId.replace(/-q\d+$/, ''))
      }
    })
    return { savedAt: new Date().toISOString() }
  },
  'POST /api/books/:id/exercises/:id/check': ({ params: [bookId, exerciseId], state }) => {
    const book = ownBook(state, bookId)
    const fields = findExercise(book, exerciseId).fields.filter(({ type }) => type !== 'open')
    const results = fields.map((field) => {
      const value = book.answers.get(field.id)?.value ?? ''
      const isCorrect = isAnswerCorrect(field, value)
      book.answers.set(field.id, { value, isCorrect })
      return { fieldId: field.id, value, isCorrect }
    })
    const history = book.checks.get(exerciseId) ?? []
    const score = {
      exerciseId,
      score: results.filter(({ isCorrect }) => isCorrect).length,
      maxScore: fields.length,
      checkedAt: new Date().toISOString(),
    }
    const check = { ...score, previous: history.at(-1) ?? null, results }
    book.checks.set(exerciseId, [...history, score])
    book.currentChecks.set(exerciseId, check)
    return check
  },
  'GET /api/books/:id/exercises/:id/explanations': ({ params: [bookId, exerciseId], state }) => {
    const book = ownBook(state, bookId)
    const { fields } = findExercise(book, exerciseId)
    if (!book.checks.has(exerciseId)) {
      throw new CProblem(409, 'NOT_CHECKED')
    }
    return fields
      .filter(({ type }) => type !== 'open')
      .map(({ answers = [], explanation = null, id }) => ({ fieldId: id, answers, explanation }))
  },
  'GET /api/backups/latest': ({ state }) => {
    activeUser(state)
    const createdAt = new Date()
    createdAt.setHours(3, 0, 0, 0)
    return { createdAt: createdAt.toISOString() }
  },
  'GET /api/admin/users': ({ state }) => {
    requireAdmin(state)
    return state.users.map(publicUser)
  },
  'POST /api/admin/users': ({ body, state }) => {
    requireAdmin(state)
    if (state.users.some(({ username }) => username === body.username)) {
      throw new CProblem(409, 'USERNAME_TAKEN')
    }
    const user = { ...body, id: randomUUID(), totpEnabled: false, lastLoginAt: null, lockedUntil: null, failures: 0 }
    state.users.push(user)
    return publicUser(user)
  },
}

const matchers = Object.entries(routes).map(([route, handle]) => {
  const [method, path] = route.split(' ')
  return { method, pattern: new RegExp(`^${path.replaceAll(':id', '([^/]+)')}$`), handle }
})

const contentTypes = { mp3: 'audio/mpeg', mp4: 'video/mp4', pdf: 'application/pdf' }

const sendFile = (request, response, { data, name }) => {
  const [, from, to] = /^bytes=(\d+)-(\d*)$/.exec(request.headers.range ?? '') ?? []
  const start = Number(from ?? 0)
  const end = to ? Math.min(Number(to), data.length - 1) : data.length - 1
  response.writeHead(from ? 206 : 200, {
    'accept-ranges': 'bytes',
    'content-length': end - start + 1,
    'content-type': contentTypes[name.split('.').at(-1)] ?? 'application/octet-stream',
    ...(from && { 'content-range': `bytes ${start}-${end}/${data.length}` }),
  })
  response.end(data.subarray(start, end + 1))
}

const send = (response, status, body) => {
  response.writeHead(status, {
    'cache-control': 'no-store',
    'content-type': status < 400 ? 'application/json' : 'application/problem+json',
  })
  response.end(body === undefined ? undefined : JSON.stringify(body))
}

const readBody = async (request, url) => {
  const type = request.headers['content-type'] ?? ''
  if (type.startsWith('multipart/form-data')) {
    const parsed = new Request(url, {
      method: 'POST',
      headers: { 'content-type': type },
      body: request,
      duplex: 'half',
    })
    return { form: await parsed.formData() }
  }
  const text = (await Array.fromAsync(request)).join('')
  return { body: text ? JSON.parse(text) : undefined }
}

createServer(async (request, response) => {
  const url = new URL(request.url, `http://localhost:${port}`)
  const cookies = Object.fromEntries((request.headers.cookie ?? '').split('; ').map((cookie) => cookie.split('=')))
  const stateId = states.has(cookies.MOCK) ? cookies.MOCK : randomUUID()
  if (!states.has(stateId)) {
    states.set(stateId, createState())
  }
  const state = states.get(stateId)
  const csrfToken = cookies['XSRF-TOKEN'] ?? randomUUID()
  response.setHeader('set-cookie', [
    `MOCK=${stateId}; Path=/; HttpOnly; SameSite=Strict`,
    `XSRF-TOKEN=${csrfToken}; Path=/; SameSite=Strict`,
  ])

  try {
    const file = state.links.get(url.pathname.replace('/api/files/', ''))
    if (file) {
      sendFile(request, response, file)
      return
    }
    if (request.method !== 'GET' && request.headers['x-xsrf-token'] !== csrfToken) {
      throw new CProblem(403, 'FORBIDDEN')
    }
    const { handle, pattern } = requireFound(
      matchers.find(({ method, pattern: path }) => method === request.method && path.test(url.pathname)),
    )
    const params = pattern.exec(url.pathname).slice(1)
    const result = await handle({ ...(await readBody(request, url)), params, query: url.searchParams, state })
    send(response, result === undefined ? 204 : 200, result)
  } catch (error) {
    if (error instanceof CProblem) {
      send(response, error.body.status, error.body)
      return
    }
    console.error(error)
    send(response, 500, { status: 500 })
  }
}).listen(port, () => console.log(`Mock API on http://localhost:${port}`))

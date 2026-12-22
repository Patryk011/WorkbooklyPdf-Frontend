// In-memory stand-in for the backend: pnpm mock. Every browser without the MOCK cookie gets its own fresh state.
import { randomUUID } from 'node:crypto'
import { createServer } from 'node:http'

import { CProblem, handleRequest } from './api.mjs'
import { createState } from './state.mjs'

const port = Number(process.env.MOCK_PORT ?? 8080)
const states = new Map()

const contentTypes = { mp3: 'audio/mpeg', mp4: 'video/mp4', pdf: 'application/pdf' }

const sendFile = async (request, response, { data: source, name }) => {
  const data = Buffer.isBuffer(source) ? source : Buffer.from(await source.arrayBuffer())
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
      await sendFile(request, response, file)
      return
    }
    if (request.method !== 'GET' && request.headers['x-xsrf-token'] !== csrfToken) {
      throw new CProblem(403, 'FORBIDDEN')
    }
    const toUrl = (linked) => {
      const token = randomUUID()
      state.links.set(token, linked)
      return `/api/files/${token}`
    }
    const { method } = request
    const result = await handleRequest({ ...(await readBody(request, url)), method, state, toUrl, url })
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

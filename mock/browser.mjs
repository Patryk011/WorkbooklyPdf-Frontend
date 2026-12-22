import config from '../demo/everyday-english/config.json'
import { CProblem, handleRequest } from './api.mjs'
import { createBook, createUser } from './book.mjs'

const toPromise = (request) =>
  new Promise((resolve, reject) => {
    request.addEventListener('success', () => resolve(request.result))
    request.addEventListener('error', () => reject(request.error))
  })

const openStore = async (name, mode) => {
  const opening = indexedDB.open('workbookly-demo', 1)
  opening.addEventListener('upgradeneeded', () => {
    opening.result.createObjectStore('state')
    opening.result.createObjectStore('files')
  })
  return (await toPromise(opening)).transaction(name, mode).objectStore(name)
}

const createDemoState = () => {
  const user = createUser('demo', 'USER')
  const files = [...config.units, ...config.media].map(({ file }) => [
    file,
    { name: file, url: `${import.meta.env.BASE_URL}demo/everyday-english/${file}` },
  ])
  const book = createBook({ config, files: new Map(files), ownerId: user.id })
  return { userId: user.id, pendingUserId: null, users: [user], books: [book] }
}

const loadState = async () => {
  const saved = await openStore('state', 'readonly')
    .then((store) => toPromise(store.get('current')))
    .catch(() => undefined)
  return saved ?? createDemoState()
}

const storeFile = async (files, { data, name }) => {
  const key = crypto.randomUUID()
  const buffer = await data.arrayBuffer()
  const store = await openStore('files', 'readwrite')
  await toPromise(store.put(buffer, key))
  files.set(name, { key, name, type: data.type })
}

const deleteUnusedFiles = async (usedKeys) => {
  const store = await openStore('files', 'readwrite')
  const keys = await toPromise(store.getAllKeys())
  await Promise.all(keys.filter((key) => !usedKeys.has(key)).map((key) => toPromise(store.delete(key))))
}

const saveState = async (state, method) => {
  try {
    const stored = state.books.flatMap(({ files }) => [...files.values()].map((file) => ({ file, files })))
    await Promise.all(stored.filter(({ file }) => file.data).map(({ file, files }) => storeFile(files, file)))
    const store = await openStore('state', 'readwrite')
    await toPromise(store.put(state, 'current'))
    if (method === 'DELETE') {
      await deleteUnusedFiles(new Set(stored.map(({ file }) => file.key)))
    }
  } catch (error) {
    console.warn('The demo could not save its state', error)
  }
}

const loading = loadState()

const toUrl = async ({ data, key, type, url }) => {
  if (url) {
    return url
  }
  if (data) {
    return URL.createObjectURL(data)
  }
  const store = await openStore('files', 'readonly')
  return URL.createObjectURL(new Blob([await toPromise(store.get(key))], { type }))
}

const readBody = async (request) => {
  if (request.headers.get('content-type')?.startsWith('multipart/form-data')) {
    return { form: await request.formData() }
  }
  const text = await request.text()
  return { body: text ? JSON.parse(text) : undefined }
}

const respond = async (request, url) => {
  try {
    const { method } = request
    const state = await loading
    const result = await handleRequest({ ...(await readBody(request)), method, state, toUrl, url })
    if (method !== 'GET') {
      await saveState(state, method)
    }
    return result === undefined ? new Response(null, { status: 204 }) : Response.json(result)
  } catch (error) {
    if (error instanceof CProblem) {
      return Response.json(error.body, { status: error.body.status })
    }
    throw error
  }
}

const networkFetch = window.fetch.bind(window)
window.fetch = async (input, init) => {
  const url = new URL(input instanceof Request ? input.url : input, window.location.href)
  const isApi = url.origin === window.location.origin && url.pathname.startsWith('/api/')
  return isApi ? respond(new Request(input, init), url) : networkFetch(input, init)
}

window.XMLHttpRequest = class CDemoRequest extends EventTarget {
  headers = new Headers()
  onerror = null
  onloadend = null
  responseText = ''
  status = 0
  upload = new EventTarget()

  open(method, url) {
    Object.assign(this, { method, url })
  }

  setRequestHeader(name, value) {
    this.headers.set(name, value)
  }

  getAllResponseHeaders() {
    return ''
  }

  abort() {
    this.isAborted = true
  }

  async send(body) {
    try {
      const response = await window.fetch(this.url, { method: this.method, headers: this.headers, body })
      if (this.isAborted) {
        return
      }
      if (body instanceof FormData) {
        const loaded = body.getAll('files').reduce((sum, { size }) => sum + size, body.get('config').size)
        this.upload.dispatchEvent(new ProgressEvent('progress', { loaded }))
      }
      Object.assign(this, { status: response.status, responseText: await response.text() })
      this.onloadend?.()
    } catch {
      this.onerror?.()
    }
  }
}

// The API of the demo site (vite --mode demo): it runs in the page and keeps its state in IndexedDB.
// Everyone is signed in as "demo", and uploaded files never leave the browser.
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
  // A regular account: the DEMO role of the real app cannot add or edit books.
  const user = createUser('demo', 'USER')
  const files = [...config.units, ...config.media].map(({ file }) => [
    file,
    { name: file, url: `${import.meta.env.BASE_URL}demo/everyday-english/${file}` },
  ])
  const book = createBook({ config, files: new Map(files), ownerId: user.id })
  return { userId: user.id, pendingUserId: null, users: [user], books: [book] }
}

// Without IndexedDB the demo still works until the page is reloaded.
const loadState = async () => {
  const saved = await openStore('state', 'readonly')
    .then((store) => toPromise(store.get('current')))
    .catch(() => undefined)
  return saved ?? createDemoState()
}

// Files are stored once and apart from the state, which is saved after every answer.
// They are buffers, because private windows of Safari cannot store a File.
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

// shortcut: two open tabs overwrite each other's changes, fine for a demo.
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

// uploadBook is the only user of XMLHttpRequest.
window.XMLHttpRequest = class CDemoUpload extends EventTarget {
  upload = new EventTarget()
  status = 0
  responseText = ''

  open(method, url) {
    Object.assign(this, { method, url })
  }

  setRequestHeader() {}

  abort() {
    this.isAborted = true
    this.dispatchEvent(new Event('abort'))
  }

  async send(body) {
    try {
      const response = await window.fetch(this.url, { method: this.method, body })
      if (this.isAborted) {
        return
      }
      const loaded = body.getAll('files').reduce((sum, { size }) => sum + size, body.get('config').size)
      this.upload.dispatchEvent(new ProgressEvent('progress', { loaded }))
      Object.assign(this, { status: response.status, responseText: await response.text() })
      this.dispatchEvent(new Event('load'))
    } catch {
      this.dispatchEvent(new Event('error'))
    }
  }
}

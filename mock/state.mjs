import { randomUUID } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const demoFile = (name) => readFileSync(fileURLToPath(new URL(`../demo/everyday-english/${name}`, import.meta.url)))
const demoConfig = JSON.parse(demoFile('config.json'))
const demoFiles = new Map(
  [...demoConfig.units, ...demoConfig.media].map(({ file }) => [file, { name: file, data: demoFile(file) }]),
)

export const mockPassword = 'mock-password'
export const mockTotp = '123456'
export const recoveryCodes = [
  '7KQ2-M9XD',
  'P4VN-8RTC',
  'H6WJ-2BLF',
  'X3ZE-9QGM',
  'D8YS-5KUA',
  'R2CT-7NHP',
  'M5FB-4VXW',
  'J9LG-3ESD',
  'T7UA-6PZK',
  'B4HR-8YCQ',
]

const minutes = (count) => new Date(Date.now() + count * 60_000).toISOString()

const user = (username, role, rest) => ({
  id: randomUUID(),
  username,
  role,
  password: mockPassword,
  totpEnabled: false,
  lastLoginAt: null,
  lockedUntil: null,
  failures: 0,
  ...rest,
})

export const allFields = (config) => config.units.flatMap((unit) => unit.exercises.flatMap(({ fields }) => fields))

export const createBook = ({ config, files, ownerId, answers = new Map(), position = null }) => ({
  id: randomUUID(),
  ownerId,
  versions: [{ version: 1, createdAt: minutes(0), config }],
  unitIds: new Map(config.units.map(({ number }) => [number, randomUUID()])),
  mediaIds: new Map(config.media.map(({ id }) => [id, randomUUID()])),
  files,
  answers,
  checks: new Map(),
  currentChecks: new Map(),
  position,
})

const unitTitles = ['Home', 'Habits', 'Journeys', 'Work', 'Food', 'Money', 'Nature', 'Media']

const workbookConfig = (title) => ({
  schemaVersion: 1,
  book: { title, edition: '3rd edition' },
  media: [...demoConfig.media, { id: 'audio-3-07', type: 'audio', label: '3.07', file: 'audio-1-02.mp3' }],
  units: unitTitles.map((unitTitle, index) => {
    const number = index + 1
    const source = demoConfig.units[index % demoConfig.units.length]
    const pageFrom = number * 8
    const rename = (id) =>
      id.replace(/^u\d+-p(\d+)/, (_, page) => `u${number}-p${pageFrom + Number(page) - source.pageFrom}`)
    return {
      ...source,
      number,
      title: unitTitle,
      pageFrom,
      pageTo: pageFrom + 1,
      exercises: source.exercises.map((exercise) => ({
        ...exercise,
        id: rename(exercise.id),
        fields: exercise.fields.map((field) => ({
          ...field,
          id: rename(field.id),
          ...(['u3-p24-ex1-q6', 'u3-p24-ex2-q2', 'u3-p24-ex3-q3'].includes(rename(field.id)) && { needsReview: true }),
        })),
      })),
    }
  }),
})

const answersOf = (values) =>
  new Map(Object.entries(values).map(([fieldId, value]) => [fieldId, { value, isCorrect: null }]))

const unitAnswers = (config, count) =>
  Object.fromEntries(
    config.units
      .slice(0, count)
      .flatMap((unit) => unit.exercises.flatMap(({ fields }) => fields))
      .map((field) => [field.id, field.answers?.[0] ?? 'There is a big window and two comfortable armchairs.']),
  )

const createB1Book = (ownerId) => {
  const config = workbookConfig('English B1+ Workbook')
  const book = createBook({
    config,
    files: demoFiles,
    ownerId,
    position: { unitNumber: 3, page: 24 },
    answers: answersOf({
      ...unitAnswers(config, 2),
      'u3-p24-ex1-q1': 'had left',
      'u3-p24-ex1-q2': 'was cooking',
      'u3-p24-ex1-q3': 'has never seen',
      'u3-p24-ex1-q4': 'were waiting',
      'u3-p24-ex1-q5': "didn't know",
      'u3-p24-ex2-q1': 'b',
      'u3-p24-ex2-q2': 'b',
      'u3-p24-ex3-q1': 'c',
      'u4-p32-ex1-q1': 'live',
    }),
  })
  book.checks.set('u3-p24-ex1', [{ exerciseId: 'u3-p24-ex1', score: 2, maxScore: 6, checkedAt: minutes(-4 * 24 * 60) }])
  book.versions = [1, 2, 3, 4].map((version) => ({ version, createdAt: minutes((version - 5) * 24 * 60), config }))
  return book
}

const createB2Book = (ownerId) => {
  const config = workbookConfig('English B2 Workbook')
  return createBook({
    config,
    files: demoFiles,
    ownerId,
    position: { unitNumber: 1, page: 9 },
    answers: answersOf({ 'u1-p8-ex1-q1': 'live', 'u1-p8-ex1-q2': 'is sleeping', 'u1-p8-ex2-q1': 'b' }),
  })
}

const createDemoBook = (ownerId) => createBook({ config: demoConfig, files: demoFiles, ownerId })

export const createState = () => {
  const users = [
    user('admin', 'ADMIN', { totpEnabled: true, lastLoginAt: minutes(-60) }),
    user('ania', 'USER', { lastLoginAt: minutes(-3 * 24 * 60) }),
    user('tomek', 'USER', { totpEnabled: true, lockedUntil: minutes(15) }),
    user('new-admin', 'ADMIN'),
    user('demo', 'DEMO', { password: null, lastLoginAt: minutes(-200) }),
  ]
  const [admin, , , , demo] = users
  return {
    userId: null,
    pendingUserId: null,
    users,
    books: [createB1Book(admin.id), createB2Book(admin.id), createDemoBook(admin.id), createDemoBook(demo.id)],
    links: new Map(),
  }
}

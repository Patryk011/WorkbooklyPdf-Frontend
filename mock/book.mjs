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

export const minutes = (count) => new Date(Date.now() + count * 60_000).toISOString()

export const createUser = (username, role, rest) => ({
  id: crypto.randomUUID(),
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
  id: crypto.randomUUID(),
  ownerId,
  versions: [{ version: 1, createdAt: minutes(0), config }],
  unitIds: new Map(config.units.map(({ number }) => [number, crypto.randomUUID()])),
  mediaIds: new Map(config.media.map(({ id }) => [id, crypto.randomUUID()])),
  files,
  answers,
  checks: new Map(),
  currentChecks: new Map(),
  position,
})

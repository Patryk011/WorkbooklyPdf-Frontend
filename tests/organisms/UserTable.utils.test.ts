import { expect, test } from 'vitest'

import { isLocked } from '@/organisms/UserTable/UserTable.utils'

test('isLocked ignores a lock that has passed', () => {
  const now = Date.parse('2026-12-22T12:00:00Z')

  expect(isLocked('2026-12-22T12:10:00Z', now)).toBe(true)
  expect(isLocked('2026-12-22T11:50:00Z', now)).toBe(false)
  expect(isLocked(null, now)).toBe(false)
})

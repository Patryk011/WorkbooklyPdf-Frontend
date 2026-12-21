import { expect, test } from 'vitest'

import { validateUser } from '@/organisms/NewUserForm/NewUserForm.utils'
import { groupSecret } from '@/organisms/TotpSetupForm/TotpSetupForm.utils'
import { isLocked } from '@/organisms/UserTable/UserTable.utils'

test('validateUser reports each invalid field', () => {
  expect(validateUser({ password: 'long-enough-1', role: 'USER', username: 'ania' })).toEqual({})
  const errors = validateUser({ password: 'short', role: 'USER', username: 'żaneta' })

  expect(errors.password).toBeTruthy()
  expect(errors.username).toBeTruthy()
})

test('groupSecret splits the key into fours', () => {
  expect(groupSecret('ABCDEFGHIJ')).toBe('ABCD EFGH IJ')
})

test('isLocked ignores a lock that has passed', () => {
  const now = Date.parse('2026-12-22T12:00:00Z')

  expect(isLocked('2026-12-22T12:10:00Z', now)).toBe(true)
  expect(isLocked('2026-12-22T11:50:00Z', now)).toBe(false)
  expect(isLocked(null, now)).toBe(false)
})

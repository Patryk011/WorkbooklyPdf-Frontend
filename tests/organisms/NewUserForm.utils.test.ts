import { expect, test } from 'vitest'

import { validateUser } from '@/organisms/NewUserForm/NewUserForm.utils'

test('validateUser reports each invalid field', () => {
  expect(validateUser({ password: 'long-enough-1', role: 'USER', username: 'ania' })).toEqual({})
  const errors = validateUser({ password: 'short', role: 'USER', username: 'żaneta' })

  expect(errors.password).toBeTruthy()
  expect(errors.username).toBeTruthy()
})

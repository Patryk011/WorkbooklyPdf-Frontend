import { expect, test } from 'vitest'

import { isLocalPath } from '@/utils/isLocalPath/isLocalPath'

test('isLocalPath accepts only paths inside the app', () => {
  expect(isLocalPath('/books?page=2')).toBe(true)
  expect(isLocalPath('//evil.example')).toBe(false)
  expect(isLocalPath('/\\evil.example')).toBe(false)
  expect(isLocalPath('https://evil.example')).toBe(false)
})

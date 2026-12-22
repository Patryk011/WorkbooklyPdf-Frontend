import { expect, test } from 'vitest'

import { isUnauthenticated, shouldRetry } from '@/api/queryClient/queryClient.utils'
import { CApiError } from '@/api/request/request.utils'

test('shouldRetry gives up on client errors and after two retries', () => {
  expect(shouldRetry(0, new CApiError({ status: 404 }))).toBe(false)
  expect(shouldRetry(0, new CApiError({ status: 503 }))).toBe(true)
  expect(shouldRetry(1, new Error('offline'))).toBe(true)
  expect(shouldRetry(2, new Error('offline'))).toBe(false)
})

test('isUnauthenticated recognizes only the expired session', () => {
  expect(isUnauthenticated(new CApiError({ code: 'UNAUTHENTICATED', status: 401 }))).toBe(true)
  expect(isUnauthenticated(new CApiError({ code: 'INVALID_CREDENTIALS', status: 401 }))).toBe(false)
  expect(isUnauthenticated(new Error('offline'))).toBe(false)
})

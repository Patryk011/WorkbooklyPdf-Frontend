import { expect, test } from 'vitest'

import { isUnauthenticated, shouldRetry } from '@/api/queryClient/queryClient.utils'

import { createApiError } from './createApiError'

test('shouldRetry gives up on client errors and after two retries', () => {
  expect(shouldRetry(0, createApiError({ status: 404 }))).toBe(false)
  expect(shouldRetry(0, createApiError({ status: 503 }))).toBe(true)
  expect(shouldRetry(1, new Error('offline'))).toBe(true)
  expect(shouldRetry(2, new Error('offline'))).toBe(false)
})

test('isUnauthenticated recognizes only the expired session', () => {
  expect(isUnauthenticated(createApiError({ code: 'UNAUTHENTICATED', status: 401 }))).toBe(true)
  expect(isUnauthenticated(createApiError({ code: 'INVALID_CREDENTIALS', status: 401 }))).toBe(false)
  expect(isUnauthenticated(new Error('offline'))).toBe(false)
})

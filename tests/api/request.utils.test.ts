import { expect, test } from 'vitest'

import { readCookie, toApiError } from '@/api/request/request.utils'

test('readCookie finds a cookie by its full name', () => {
  expect(readCookie('OLD-XSRF-TOKEN=a; XSRF-TOKEN=b=c', 'XSRF-TOKEN')).toBe('b=c')
  expect(readCookie('', 'XSRF-TOKEN')).toBeUndefined()
})

test('toApiError keeps the problem and survives a body that is not JSON', () => {
  expect(toApiError(401, '{"status":401,"code":"INVALID_CREDENTIALS"}').problem.code).toBe('INVALID_CREDENTIALS')
  expect(toApiError(502, '<html>').problem).toEqual({ status: 502 })
})

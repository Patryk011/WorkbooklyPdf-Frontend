import { AxiosError } from 'axios'
import { expect, test } from 'vitest'

import { getApiProblem } from '@/api/axiosInstance/axiosInstance'

import { createApiError } from './createApiError'

test('getApiProblem reads the problem only from an answer of the server', () => {
  expect(getApiProblem(createApiError({ code: 'INVALID_CREDENTIALS', status: 401 }))?.code).toBe('INVALID_CREDENTIALS')
  expect(getApiProblem(new AxiosError('Network Error'))).toBeNull()
  expect(getApiProblem(new Error('other'))).toBeNull()
})

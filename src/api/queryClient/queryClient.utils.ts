import { CApiError } from '@/api/request/request.utils'

export const meQueryKey = ['me']

export const isUnauthenticated = (error: unknown) =>
  error instanceof CApiError && error.problem.code === 'UNAUTHENTICATED'

export const shouldRetry = (failureCount: number, error: unknown) =>
  failureCount < 2 && !(error instanceof CApiError && error.problem.status < 500)

import { getApiProblem } from '@/api/axiosInstance/axiosInstance'

export const meQueryKey = ['me']

export const isUnauthenticated = (error: unknown) => getApiProblem(error)?.code === 'UNAUTHENTICATED'

export const shouldRetry = (failureCount: number, error: unknown) =>
  failureCount < 2 && (getApiProblem(error)?.status ?? 500) >= 500

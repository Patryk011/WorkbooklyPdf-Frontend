import axios, { isAxiosError } from 'axios'

import type { TApiProblem } from '@/api/api.types'

export const axiosInstance = axios.create({
  baseURL: '/api',
  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',
})

export const getApiProblem = (error: unknown): null | TApiProblem => {
  if (!isAxiosError<TApiProblem>(error) || !error.response) {
    return null
  }
  return { ...error.response.data, status: error.response.status }
}

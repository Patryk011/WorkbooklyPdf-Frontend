import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import { AxiosError, AxiosHeaders } from 'axios'

import type { TApiProblem } from '@/api/api.types'

export const createApiError = (data: TApiProblem) => {
  const config: InternalAxiosRequestConfig = { headers: new AxiosHeaders() }
  const response: AxiosResponse<TApiProblem> = { config, data, headers: {}, status: data.status, statusText: '' }
  return new AxiosError('Request failed', AxiosError.ERR_BAD_RESPONSE, config, null, response)
}

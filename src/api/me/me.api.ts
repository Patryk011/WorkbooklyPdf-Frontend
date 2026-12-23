import { axiosInstance, getApiProblem } from '@/api/axiosInstance/axiosInstance'

import type { TConfirmTotpParams, TConfirmTotpResponse, TGetMeResponse, TSetupTotpResponse } from './me.api.types'

export const getMe = () =>
  axiosInstance
    .get<TGetMeResponse>('/me')
    .then((response) => response.data)
    .catch((error: unknown) => {
      if (getApiProblem(error)?.status === 401) {
        return null
      }
      throw error
    })

export const setupTotp = () =>
  axiosInstance.post<TSetupTotpResponse>('/me/totp/setup').then((response) => response.data)

export const confirmTotp = (params: TConfirmTotpParams) =>
  axiosInstance.post<TConfirmTotpResponse>('/me/totp/confirm', params).then((response) => response.data)

import { axiosInstance } from '@/api/axiosInstance/axiosInstance'

import type { TLoginParams, TLoginResponse, TVerifyTotpParams } from './auth.api.types'

export const login = (params: TLoginParams) =>
  axiosInstance.post<TLoginResponse>('/auth/login', params).then((response) => response.data)

export const loginDemo = () => axiosInstance.post('/auth/demo').then(() => undefined)

export const verifyTotp = (params: TVerifyTotpParams) => axiosInstance.post('/auth/totp', params).then(() => undefined)

export const logout = () => axiosInstance.post('/auth/logout').then(() => undefined)

import { axiosInstance } from '@/api/axiosInstance/axiosInstance'

import type { TCreateUserParams, TCreateUserResponse, TGetUsersResponse } from './users.api.types'

export const getUsers = () => axiosInstance.get<TGetUsersResponse>('/admin/users').then((response) => response.data)

export const createUser = (params: TCreateUserParams) =>
  axiosInstance.post<TCreateUserResponse>('/admin/users', params).then((response) => response.data)

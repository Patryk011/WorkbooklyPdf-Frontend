import type { paths } from '@/api/schema'

export type TGetUsersResponse = paths['/api/admin/users']['get']['responses']['200']['content']['application/json']

export type TCreateUserParams = paths['/api/admin/users']['post']['requestBody']['content']['application/json']

export type TCreateUserResponse = paths['/api/admin/users']['post']['responses']['201']['content']['application/json']

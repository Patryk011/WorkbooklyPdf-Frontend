import type { paths } from '@/api/schema'

export type TLoginParams = paths['/api/auth/login']['post']['requestBody']['content']['application/json']

export type TLoginResponse = paths['/api/auth/login']['post']['responses']['200']['content']['application/json']

export type TVerifyTotpParams = paths['/api/auth/totp']['post']['requestBody']['content']['application/json']

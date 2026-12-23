import type { paths } from '@/api/schema'

export type TGetMeResponse = paths['/api/me']['get']['responses']['200']['content']['application/json']

export type TSetupTotpResponse = paths['/api/me/totp/setup']['post']['responses']['200']['content']['application/json']

export type TConfirmTotpParams = paths['/api/me/totp/confirm']['post']['requestBody']['content']['application/json']

export type TConfirmTotpResponse =
  paths['/api/me/totp/confirm']['post']['responses']['200']['content']['application/json']

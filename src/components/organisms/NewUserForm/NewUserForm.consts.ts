import type { CreateUserRequest } from '@/api/generated/types.gen'

export const emptyUser: CreateUserRequest = { password: '', role: 'USER', username: '' }

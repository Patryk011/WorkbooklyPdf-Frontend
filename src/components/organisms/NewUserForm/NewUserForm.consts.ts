import type { CreateUserRequest } from '@/api/generated/model'

export const emptyUser: CreateUserRequest = { password: '', role: 'USER', username: '' }

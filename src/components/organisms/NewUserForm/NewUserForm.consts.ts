import { z } from 'zod'

import type { TCreateUserParams } from '@/api/users/users.api.types'

export const emptyUser: TCreateUserParams = { password: '', role: 'USER', username: '' }
export const selectableRoles = ['USER', 'ADMIN'] as const

export const newUserSchema: z.ZodType<TCreateUserParams> = z.object({
  password: z.string().min(12).max(256),
  role: z.enum(['ADMIN', 'USER', 'DEMO']),
  username: z
    .string()
    .min(3)
    .max(64)
    .regex(/^[A-Za-z0-9._-]+$/),
})

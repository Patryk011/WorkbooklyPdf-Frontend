import type { CreateUserRequest } from '@/api/generated/types.gen'
import { zCreateUserRequest } from '@/api/generated/zod.gen'

import { newUserFormMessages as messages } from './NewUserForm.messages'

export const validateUser = (user: CreateUserRequest) => {
  const invalidNames = new Set(zCreateUserRequest.safeParse(user).error?.issues.map(({ path }) => path[0]))
  return {
    password: invalidNames.has('password') ? messages.passwordError : undefined,
    username: invalidNames.has('username') ? messages.usernameError : undefined,
  }
}

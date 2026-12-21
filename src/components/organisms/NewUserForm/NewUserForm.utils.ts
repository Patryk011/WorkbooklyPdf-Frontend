import type { CreateUserRequest } from '@/api/generated/model'
import { CreateUserBody } from '@/api/generated/schemas.zod'

import { newUserFormMessages as messages } from './NewUserForm.messages'

export const validateUser = (user: CreateUserRequest) => {
  const invalidNames = new Set(CreateUserBody.safeParse(user).error?.issues.map(({ path }) => path[0]))
  return {
    password: invalidNames.has('password') ? messages.passwordError : undefined,
    username: invalidNames.has('username') ? messages.usernameError : undefined,
  }
}

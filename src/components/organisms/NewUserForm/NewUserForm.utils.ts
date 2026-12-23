import type { TCreateUserParams } from '@/api/users/users.api.types'

import { newUserSchema } from './NewUserForm.consts'
import { newUserFormMessages as messages } from './NewUserForm.messages'

export const validateUser = (user: TCreateUserParams) => {
  const invalidNames = new Set(newUserSchema.safeParse(user).error?.issues.map(({ path }) => path[0]))
  return {
    password: invalidNames.has('password') ? messages.passwordError : undefined,
    username: invalidNames.has('username') ? messages.usernameError : undefined,
  }
}

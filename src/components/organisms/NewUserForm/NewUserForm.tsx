import { useState } from 'react'

import { formatMessage } from '@/utils/formatMessage/formatMessage'

import type { CreateUserRequestRole } from '@/api/generated/model'
import { CApiError } from '@/api/request/request.utils'
import { toErrorMessage } from '@/api/toErrorMessage/toErrorMessage'

import { useCreateUser } from '@/hooks/api/admin/useCreateUser/useCreateUser'

import { Button } from '@/atoms/Button/Button'
import { Typography } from '@/atoms/Typography/Typography'

import { Notice } from '@/molecules/Notice/Notice'
import { SelectField } from '@/molecules/SelectField/SelectField'
import { TextField } from '@/molecules/TextField/TextField'

import { roleNames } from '@/organisms/UserTable/UserTable.messages'

import { emptyUser } from './NewUserForm.consts'
import { newUserFormMessages as messages } from './NewUserForm.messages'
import { validateUser } from './NewUserForm.utils'

import styles from './NewUserForm.module.scss'

export const NewUserForm = () => {
  const createUser = useCreateUser()
  const [user, setUser] = useState(emptyUser)
  const [errors, setErrors] = useState<Partial<ReturnType<typeof validateUser>>>({})

  const isUsernameTaken = createUser.error instanceof CApiError && createUser.error.problem.code === 'USERNAME_TAKEN'
  const serverError = createUser.isError ? toErrorMessage(createUser.error) : undefined

  const change = (changes: Partial<typeof user>) => {
    setUser({ ...user, ...changes })
    setErrors({})
    createUser.reset()
  }

  return (
    <form
      aria-labelledby="new-user-title"
      className={styles.newUserForm}
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        const newUser = { ...user, username: user.username.trim() }
        const newErrors = validateUser(newUser)
        setErrors(newErrors)
        if (!newErrors.username && !newErrors.password) {
          createUser.mutate(newUser, { onSuccess: () => setUser(emptyUser) })
        }
      }}
    >
      <Typography as="h2" id="new-user-title" variant="heading2">
        {messages.title}
      </Typography>
      <TextField
        autoCapitalize="none"
        autoComplete="off"
        error={errors.username ?? (isUsernameTaken ? serverError : undefined)}
        id="new-user-username"
        label={messages.username}
        required
        value={user.username}
        onChange={(event) => change({ username: event.target.value })}
      />
      <TextField
        autoComplete="new-password"
        error={errors.password}
        id="new-user-password"
        label={messages.password}
        required
        type="password"
        value={user.password}
        onChange={(event) => change({ password: event.target.value })}
      />
      <SelectField
        id="new-user-role"
        label={messages.role}
        options={(['USER', 'ADMIN'] as const).map((value) => ({ label: roleNames[value], value }))}
        value={user.role}
        onChange={(event) => change({ role: event.target.value as CreateUserRequestRole })}
      />
      {serverError && !isUsernameTaken && <Notice tone="error">{serverError}</Notice>}
      <Button disabled={createUser.isPending} isFullWidth type="submit">
        {messages.submit}
      </Button>
      {createUser.isSuccess && (
        <Typography as="p" color="success" role="status">
          {formatMessage(messages.created, { username: createUser.data.username })}
        </Typography>
      )}
    </form>
  )
}

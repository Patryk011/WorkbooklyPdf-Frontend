import { useState } from 'react'

import { toErrorMessage } from '@/api/toErrorMessage/toErrorMessage'

import { useLogin } from '@/hooks/api/auth/useLogin/useLogin'

import { Button } from '@/atoms/Button/Button'

import { TextField } from '@/molecules/TextField/TextField'

import { loginFormMessages } from './LoginForm.messages'
import type { ILoginFormProps } from './LoginForm.types'

import styles from './LoginForm.module.scss'

export const LoginForm = ({ id, onPasswordAccepted }: ILoginFormProps) => {
  const login = useLogin()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  return (
    <form
      className={styles.form}
      id={id}
      onSubmit={(event) => {
        event.preventDefault()
        login.mutate(
          { password, username: username.trim() },
          { onSuccess: ({ totpRequired }) => onPasswordAccepted(totpRequired) },
        )
      }}
    >
      <TextField
        autoCapitalize="none"
        autoComplete="username"
        autoFocus
        id={`${id}-username`}
        label={loginFormMessages.username}
        required
        value={username}
        onChange={(event) => setUsername(event.target.value)}
      />
      <TextField
        autoComplete="current-password"
        error={login.isError ? toErrorMessage(login.error) : undefined}
        id={`${id}-password`}
        label={loginFormMessages.password}
        required
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <Button disabled={login.isPending} isFullWidth type="submit">
        {loginFormMessages.submit}
      </Button>
    </form>
  )
}

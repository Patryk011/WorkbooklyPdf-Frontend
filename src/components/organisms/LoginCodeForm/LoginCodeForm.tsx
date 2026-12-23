import { useState } from 'react'

import { toErrorMessage } from '@/api/toErrorMessage/toErrorMessage'

import { useVerifyTotp } from '@/hooks/api/auth/useVerifyTotp/useVerifyTotp'

import { Button } from '@/atoms/Button/Button'
import { Typography } from '@/atoms/Typography/Typography'

import { CodeInput } from '@/molecules/CodeInput/CodeInput'
import { TextField } from '@/molecules/TextField/TextField'

import { loginCodeFormMessages as messages } from './LoginCodeForm.messages'
import type { ILoginCodeFormProps } from './LoginCodeForm.types'

import styles from './LoginCodeForm.module.scss'

export const LoginCodeForm = ({ id, onBack, onSignedIn }: ILoginCodeFormProps) => {
  const verifyTotp = useVerifyTotp()
  const [code, setCode] = useState('')
  const [isRecovery, setIsRecovery] = useState(false)

  const error = verifyTotp.isError ? toErrorMessage(verifyTotp.error) : undefined

  const changeCode = (nextCode: string) => {
    setCode(nextCode)
    verifyTotp.reset()
  }

  return (
    <form
      className={styles.form}
      id={id}
      onSubmit={(event) => {
        event.preventDefault()
        verifyTotp.mutate({ code: code.trim() }, { onSuccess: onSignedIn })
      }}
    >
      <Typography as="h1" variant="heading1">
        {isRecovery ? messages.recoveryTitle : messages.title}
      </Typography>
      <Typography as="p" color="muted">
        {isRecovery ? messages.recoveryHint : messages.hint}
      </Typography>
      {isRecovery ? (
        <TextField
          key="recovery"
          autoCapitalize="characters"
          autoComplete="off"
          autoFocus
          error={error}
          id={`${id}-recovery-code`}
          label={messages.recoveryCode}
          minLength={6}
          required
          value={code}
          onChange={(event) => changeCode(event.target.value)}
        />
      ) : (
        <CodeInput error={error} id={`${id}-code`} label={messages.code} value={code} onChange={changeCode} />
      )}
      <Button disabled={verifyTotp.isPending} isFullWidth type="submit">
        {messages.submit}
      </Button>
      <div className={styles.actions}>
        <Button
          variant="quiet"
          onClick={() => {
            changeCode('')
            setIsRecovery(!isRecovery)
          }}
        >
          {isRecovery ? messages.switchToApp : messages.switchToRecovery}
        </Button>
        <Button variant="quiet" onClick={onBack}>
          {messages.back}
        </Button>
      </div>
    </form>
  )
}

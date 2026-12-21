import { useState } from 'react'

import { toErrorMessage } from '@/api/toErrorMessage/toErrorMessage'

import { useLoginDemo } from '@/hooks/api/auth/useLoginDemo/useLoginDemo'

import { Button } from '@/atoms/Button/Button'
import { Typography } from '@/atoms/Typography/Typography'

import { LoginCodeForm } from '@/organisms/LoginCodeForm/LoginCodeForm'
import { LoginForm } from '@/organisms/LoginForm/LoginForm'

import { CenteredLayout } from '@/templates/CenteredLayout/CenteredLayout'

import { loginPageMessages } from './LoginPage.messages'
import type { ILoginPageProps } from './LoginPage.types'

import styles from './LoginPage.module.scss'

export const LoginPage = ({ onSignedIn }: ILoginPageProps) => {
  const loginDemo = useLoginDemo()
  const [isCodeStep, setIsCodeStep] = useState(false)

  if (isCodeStep) {
    return (
      <CenteredLayout>
        <LoginCodeForm id="login-code" onBack={() => setIsCodeStep(false)} onSignedIn={onSignedIn} />
      </CenteredLayout>
    )
  }

  return (
    <CenteredLayout>
      <Typography as="h1" variant="heading1">
        {loginPageMessages.title}
      </Typography>
      <LoginForm
        id="login"
        onPasswordAccepted={(isTotpRequired) => {
          if (isTotpRequired) {
            setIsCodeStep(true)
            return
          }
          onSignedIn()
        }}
      />
      <div className={styles.demo}>
        <Typography as="p" color="muted">
          {loginPageMessages.demoHint}
        </Typography>
        <Button
          disabled={loginDemo.isPending}
          isFullWidth
          variant="secondary"
          onClick={() => loginDemo.mutate(undefined, { onSuccess: onSignedIn })}
        >
          {loginPageMessages.demo}
        </Button>
        {loginDemo.isError && (
          <Typography as="p" color="error" role="alert" variant="small">
            {toErrorMessage(loginDemo.error)}
          </Typography>
        )}
      </div>
    </CenteredLayout>
  )
}

import { useState } from 'react'

import { useNavigate } from '@tanstack/react-router'

import { useMe } from '@/hooks/api/me/useMe/useMe'

import { Typography } from '@/atoms/Typography/Typography'

import { RecoveryCodes } from '@/organisms/RecoveryCodes/RecoveryCodes'
import { TotpSetupForm } from '@/organisms/TotpSetupForm/TotpSetupForm'

import { totpPageMessages as messages } from './TotpPage.messages'

import styles from './TotpPage.module.scss'

export const TotpPage = () => {
  const navigate = useNavigate()
  const { data: me } = useMe()
  const [recoveryCodes, setRecoveryCodes] = useState<Array<string> | null>(null)

  if (recoveryCodes) {
    return (
      <div className={styles.totpPage}>
        <RecoveryCodes codes={recoveryCodes} onDone={() => void navigate({ to: '/books' })} />
      </div>
    )
  }
  return (
    <div className={styles.totpPage}>
      {me?.totpEnabled ? (
        <>
          <Typography as="h1" variant="heading1">
            {messages.enabledTitle}
          </Typography>
          <Typography as="p" color="muted">
            {messages.enabled}
          </Typography>
        </>
      ) : (
        <TotpSetupForm onEnabled={setRecoveryCodes} />
      )}
    </div>
  )
}

import { useState } from 'react'

import { toErrorMessage } from '@/api/toErrorMessage/toErrorMessage'

import { useConfirmTotp } from '@/hooks/api/me/useConfirmTotp/useConfirmTotp'
import { useTotpSetup } from '@/hooks/api/me/useTotpSetup/useTotpSetup'

import { Button } from '@/atoms/Button/Button'
import { Typography } from '@/atoms/Typography/Typography'

import { CodeInput } from '@/molecules/CodeInput/CodeInput'
import { CopyableCode } from '@/molecules/CopyableCode/CopyableCode'
import { Notice } from '@/molecules/Notice/Notice'

import { totpSetupFormMessages as messages } from './TotpSetupForm.messages'
import type { ITotpSetupFormProps } from './TotpSetupForm.types'
import { groupSecret } from './TotpSetupForm.utils'

import styles from './TotpSetupForm.module.scss'

export const TotpSetupForm = ({ onEnabled }: ITotpSetupFormProps) => {
  const setup = useTotpSetup()
  const confirm = useConfirmTotp()
  const [code, setCode] = useState('')

  return (
    <>
      <div className={styles.heading}>
        <Typography as="h1" variant="heading1">
          {messages.title}
        </Typography>
        <Typography as="p" color="muted">
          {messages.description}
        </Typography>
      </div>
      {setup.isError ? (
        <>
          <Notice tone="error">{toErrorMessage(setup.error)}</Notice>
          <Button className={styles.submit} variant="secondary" onClick={() => void setup.refetch()}>
            {messages.retry}
          </Button>
        </>
      ) : (
        <div className={styles.setup}>
          <div className={styles.qrCode}>
            {setup.data && <img alt={messages.qrCode} height={200} src={setup.data.qrCode} width={200} />}
          </div>
          <form
            className={styles.form}
            onSubmit={(event) => {
              event.preventDefault()
              confirm.mutate({ code }, { onError: () => setCode(''), onSuccess: ({ codes }) => onEnabled(codes) })
            }}
          >
            <div className={styles.key}>
              <Typography as="h2" variant="heading3">
                {messages.scan}
              </Typography>
              <Typography as="p" color="muted">
                {messages.key}
              </Typography>
              {setup.data && (
                <CopyableCode
                  code={groupSecret(setup.data.secret)}
                  copyText={setup.data.secret}
                  messages={{ copy: messages.copyKey }}
                />
              )}
            </div>
            <CodeInput
              error={confirm.isError ? toErrorMessage(confirm.error) : undefined}
              id="totp-code"
              isLabelVisible
              label={messages.code}
              value={code}
              onChange={setCode}
            />
            <Button className={styles.submit} disabled={!setup.data || confirm.isPending} type="submit">
              {messages.submit}
            </Button>
          </form>
        </div>
      )}
    </>
  )
}

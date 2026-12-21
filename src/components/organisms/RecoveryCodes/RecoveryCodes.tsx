import { useState } from 'react'

import { downloadFile } from '@/utils/downloadFile/downloadFile'

import { useCopy } from '@/hooks/useCopy/useCopy'

import { Button } from '@/atoms/Button/Button'
import { Checkbox } from '@/atoms/Checkbox/Checkbox'
import { Typography } from '@/atoms/Typography/Typography'

import { recoveryCodesMessages as messages } from './RecoveryCodes.messages'
import type { IRecoveryCodesProps } from './RecoveryCodes.types'

import styles from './RecoveryCodes.module.scss'

export const RecoveryCodes = ({ codes, onDone }: IRecoveryCodesProps) => {
  const text = codes.join('\n')
  const { copy, isCopied } = useCopy(text)
  const [isSaved, setIsSaved] = useState(false)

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
      <ul className={styles.codes}>
        {codes.map((code) => (
          <Typography key={code} as="li" variant="monospace">
            {code}
          </Typography>
        ))}
      </ul>
      <div className={styles.actions}>
        <Button
          icon="download"
          variant="secondary"
          onClick={() => downloadFile(messages.fileName, `${text}\n`, 'text/plain')}
        >
          {messages.download}
        </Button>
        <Button icon={isCopied ? 'check' : 'copy'} variant="secondary" onClick={() => void copy()}>
          {isCopied ? messages.copied : messages.copy}
        </Button>
      </div>
      <Checkbox
        checked={isSaved}
        id="recovery-codes-saved"
        label={messages.confirmation}
        onChange={(event) => setIsSaved(event.target.checked)}
      />
      <Button className={styles.done} disabled={!isSaved} onClick={onDone}>
        {messages.done}
      </Button>
    </>
  )
}

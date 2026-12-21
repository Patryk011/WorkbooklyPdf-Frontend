import { joinClassNames } from '@/utils/joinClassNames/joinClassNames'
import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { useCopy } from '@/hooks/useCopy/useCopy'

import { IconButton } from '@/atoms/IconButton/IconButton'
import { Typography } from '@/atoms/Typography/Typography'

import { copyableCodeMessages } from './CopyableCode.messages'
import type { ICopyableCodeProps } from './CopyableCode.types'

import styles from './CopyableCode.module.scss'

export const CopyableCode = ({ className, code, copyText = code, isFramed = false, messages }: ICopyableCodeProps) => {
  const { copy, isCopied } = useCopy(copyText)
  const resolvedMessages = { ...copyableCodeMessages, ...messages }

  return (
    <div {...toDataAttributes({ framed: isFramed })} className={joinClassNames(styles.copyableCode, className)}>
      <Typography as="code" className={styles.code} variant="monospace">
        {code}
      </Typography>
      <IconButton
        icon={isCopied ? 'check' : 'copy'}
        label={isCopied ? resolvedMessages.copied : resolvedMessages.copy}
        onClick={() => void copy()}
      />
    </div>
  )
}

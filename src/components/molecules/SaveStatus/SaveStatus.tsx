import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { formatTime } from '@/utils/formatTime/formatTime'

import { Icon } from '@/atoms/Icon/Icon'
import { Typography } from '@/atoms/Typography/Typography'

import { saveStatusMessages } from './SaveStatus.messages'
import type { ISaveStatusProps } from './SaveStatus.types'

import styles from './SaveStatus.module.scss'

export const SaveStatus = ({ messages, status }: ISaveStatusProps) => {
  const resolvedMessages = { ...saveStatusMessages, ...messages }

  return (
    <div className={styles.saveStatus} role="status">
      {status.kind === 'saved' && <Icon className={styles.saved} name="check" size={16} />}
      {status.kind === 'error' && <Icon className={styles.error} name="warn" size={16} />}
      {status.kind !== 'idle' && (
        <Typography color={status.kind === 'error' ? 'error' : 'muted'} variant="small">
          {status.kind === 'saved'
            ? formatMessage(resolvedMessages.saved, { time: formatTime(status.savedAt) })
            : resolvedMessages[status.kind]}
        </Typography>
      )}
    </div>
  )
}

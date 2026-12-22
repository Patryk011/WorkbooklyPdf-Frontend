import { roleNames } from '@/locales/roleNames/roleNames.messages'

import { formatDateTime } from '@/utils/formatDateTime/formatDateTime'
import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { formatTime } from '@/utils/formatTime/formatTime'

import { Tag } from '@/atoms/Tag/Tag'
import { Typography } from '@/atoms/Typography/Typography'

import { userTableMessages as messages } from './UserTable.messages'
import type { IUserTableProps } from './UserTable.types'
import { isLocked } from './UserTable.utils'

import styles from './UserTable.module.scss'

export const UserTable = ({ users }: IUserTableProps) => (
  <div className={styles.userTable}>
    <table className={styles.table}>
      <thead>
        <tr>
          {[messages.username, messages.role, messages.totp, messages.lastLogin].map((name) => (
            <Typography key={name} as="th" color="muted" scope="col" variant="smallStrong">
              {name}
            </Typography>
          ))}
        </tr>
      </thead>
      <tbody>
        {users.map(({ id, lastLoginAt, lockedUntil, role, totpEnabled, username }) => (
          <tr key={id}>
            <Typography as="th" scope="row" variant="bodyMedium">
              {username}
            </Typography>
            <Typography as="td">{roleNames[role]}</Typography>
            <Typography as="td" color="muted">
              {role === 'DEMO' ? (
                messages.totpNotAvailable
              ) : (
                <Tag tone={totpEnabled ? 'good' : 'neutral'}>{totpEnabled ? messages.totpOn : messages.totpOff}</Tag>
              )}
            </Typography>
            <Typography as="td" color={lastLoginAt ? 'default' : 'muted'}>
              {isLocked(lockedUntil) ? (
                <Tag tone="bad">{formatMessage(messages.locked, { time: formatTime(lockedUntil) })}</Tag>
              ) : (
                (lastLoginAt && formatDateTime(lastLoginAt)) || messages.neverLoggedIn
              )}
            </Typography>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { Typography } from '@/atoms/Typography/Typography'

import { unitProgressMessages } from './UnitProgress.messages'
import type { IUnitProgressProps } from './UnitProgress.types'

import styles from './UnitProgress.module.scss'

export const UnitProgress = ({ messages, units }: IUnitProgressProps) => {
  const resolvedMessages = { ...unitProgressMessages, ...messages }

  return (
    <ul aria-label={resolvedMessages.label} className={styles.unitProgress}>
      {units.map(({ answered, number, total }) => (
        <li key={number} className={styles.unit}>
          <div className={styles.track}>
            <div
              {...toDataAttributes({ complete: total > 0 && answered === total })}
              className={styles.fill}
              style={{ height: total ? `${(answered / total) * 100}%` : 0 }}
            />
          </div>
          <Typography aria-hidden color="muted" variant="small">
            {number}
          </Typography>
          <span className={styles.description}>
            {formatMessage(resolvedMessages.unit, { answered, number, total })}
          </span>
        </li>
      ))}
    </ul>
  )
}

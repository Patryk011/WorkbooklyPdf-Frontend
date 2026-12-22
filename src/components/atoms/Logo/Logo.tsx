import { Typography } from '@/atoms/Typography/Typography'

import { logoMessages } from './Logo.messages'
import type { ILogoProps } from './Logo.types'

import styles from './Logo.module.scss'

export const Logo = ({ messages }: ILogoProps) => {
  const resolvedMessages = { ...logoMessages, ...messages }

  return (
    <span className={styles.logo}>
      <span className={styles.mark} />
      <Typography className={styles.name} variant="heading3">
        {resolvedMessages.name}
      </Typography>
    </span>
  )
}

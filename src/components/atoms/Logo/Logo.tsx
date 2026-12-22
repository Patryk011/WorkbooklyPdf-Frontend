import { Typography } from '@/atoms/Typography/Typography'

import { logoMessages } from './Logo.messages'

import styles from './Logo.module.scss'

export const Logo = () => (
  <span className={styles.logo}>
    <span className={styles.mark} />
    <Typography className={styles.name} variant="heading3">
      {logoMessages.name}
    </Typography>
  </span>
)

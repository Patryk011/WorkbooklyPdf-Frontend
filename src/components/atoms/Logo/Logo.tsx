import { Typography } from '@/atoms/Typography/Typography'

import styles from './Logo.module.scss'

export const Logo = () => (
  <span className={styles.logo}>
    <span className={styles.mark} />
    <Typography variant="heading3">Ćwiczenia</Typography>
  </span>
)

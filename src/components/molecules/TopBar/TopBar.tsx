import type { ITopBarProps } from './TopBar.types'

import styles from './TopBar.module.scss'

export const TopBar = ({ center, left, right }: ITopBarProps) => (
  <header className={styles.topBar}>
    <div className={styles.side}>{left}</div>
    <div className={styles.center}>{center}</div>
    <div className={styles.side}>{right}</div>
  </header>
)

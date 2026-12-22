import { Logo } from '@/atoms/Logo/Logo'

import type { ICenteredLayoutProps } from './CenteredLayout.types'

import styles from './CenteredLayout.module.scss'

export const CenteredLayout = ({ children }: ICenteredLayoutProps) => (
  <div className={styles.layout}>
    <header className={styles.header}>
      <Logo />
    </header>
    <main className={styles.main}>
      <div className={styles.content}>{children}</div>
    </main>
  </div>
)

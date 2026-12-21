import { Logo } from '@/atoms/Logo/Logo'

import { TopBar } from '@/molecules/TopBar/TopBar'

import type { ICenteredLayoutProps } from './CenteredLayout.types'

import styles from './CenteredLayout.module.scss'

export const CenteredLayout = ({ children }: ICenteredLayoutProps) => (
  <div className={styles.layout}>
    <TopBar left={<Logo />} />
    <main className={styles.main}>
      <div className={styles.content}>{children}</div>
    </main>
  </div>
)

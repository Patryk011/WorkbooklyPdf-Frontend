import type { IAppLayoutProps } from './AppLayout.types'

import styles from './AppLayout.module.scss'

export const AppLayout = ({ children, header }: IAppLayoutProps) => (
  <div className={styles.layout}>
    {header}
    <main className={styles.main}>{children}</main>
  </div>
)

import type { IWorkspaceLayoutProps } from './WorkspaceLayout.types'

import styles from './WorkspaceLayout.module.scss'

export const WorkspaceLayout = ({ children, header, inspector, sidebar }: IWorkspaceLayoutProps) => (
  <div className={styles.layout}>
    {header}
    <div className={styles.workspace}>
      <div className={styles.sidebar}>{sidebar}</div>
      <main className={styles.main}>{children}</main>
      {inspector && <aside className={styles.inspector}>{inspector}</aside>}
    </div>
  </div>
)

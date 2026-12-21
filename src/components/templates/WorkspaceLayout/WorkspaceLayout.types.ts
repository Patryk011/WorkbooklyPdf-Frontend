import type { ReactNode } from 'react'

export interface IWorkspaceLayoutProps {
  children: ReactNode
  header: ReactNode
  sidebar: ReactNode
  inspector?: ReactNode
}

import type { ReactNode } from 'react'

export interface IPdfDeskProps {
  children: ReactNode
  isError: boolean
  onRetry: () => void
}

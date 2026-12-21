import type { ReactNode } from 'react'

export interface IDialogProps {
  children: ReactNode
  id: string
  title: string
  width?: number
  onClose: () => void
}

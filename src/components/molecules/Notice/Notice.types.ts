import type { HTMLAttributes } from 'react'

export interface INoticeProps extends HTMLAttributes<HTMLDivElement> {
  tone: 'error' | 'warning'
}

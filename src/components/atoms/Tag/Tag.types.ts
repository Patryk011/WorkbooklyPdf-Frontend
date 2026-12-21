import type { HTMLAttributes } from 'react'

export interface ITagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'bad' | 'good' | 'info' | 'neutral' | 'warn'
}

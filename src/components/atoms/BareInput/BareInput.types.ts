import type { InputHTMLAttributes } from 'react'

export interface IBareInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color'> {
  'aria-label': string
  id: string
}

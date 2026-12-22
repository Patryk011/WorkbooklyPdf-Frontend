import type { TextareaHTMLAttributes } from 'react'

export interface ITextAreaFieldProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'color'> {
  id: string
  label: string
}

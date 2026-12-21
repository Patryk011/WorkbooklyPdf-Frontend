import type { InputHTMLAttributes, Ref } from 'react'

export interface ITextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color'> {
  id: string
  label: string
  error?: string
  ref?: Ref<HTMLInputElement>
}

import type { SelectHTMLAttributes } from 'react'

export interface ISelectOption {
  label: string
  value: string
}

export interface ISelectFieldProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'color'> {
  id: string
  label: string
  options: ReadonlyArray<ISelectOption>
}

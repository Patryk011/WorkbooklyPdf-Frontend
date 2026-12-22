import type { InputHTMLAttributes } from 'react'

export interface IDropZoneProps extends Pick<
  InputHTMLAttributes<HTMLInputElement>,
  'accept' | 'className' | 'disabled' | 'multiple'
> {
  hint: string
  id: string
  label: string
  onFiles: (files: Array<File>) => void
}

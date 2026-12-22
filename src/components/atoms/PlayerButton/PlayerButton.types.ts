import type { ButtonHTMLAttributes } from 'react'

export interface IPlayerButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> {
  label: string
  isActive?: boolean
}

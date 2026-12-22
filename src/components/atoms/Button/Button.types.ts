import type { ButtonHTMLAttributes, Ref } from 'react'

import type { TIconName } from '@/atoms/Icon/Icon.types'

export type TButtonVariant = 'danger' | 'primary' | 'quiet' | 'secondary'

export interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: TIconName
  isFullWidth?: boolean
  ref?: Ref<HTMLButtonElement>
  variant?: TButtonVariant
}

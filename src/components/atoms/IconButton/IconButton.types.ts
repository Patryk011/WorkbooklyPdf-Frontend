import type { ButtonHTMLAttributes, Ref } from 'react'

import type { TIconName } from '@/atoms/Icon/Icon.types'

export interface IIconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label' | 'children'> {
  icon: TIconName
  label: string
  ref?: Ref<HTMLButtonElement>
}

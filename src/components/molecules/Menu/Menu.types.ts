import type { ReactNode } from 'react'

import type { IButtonProps } from '@/atoms/Button/Button.types'
import type { TIconName } from '@/atoms/Icon/Icon.types'

export interface IMenuItem {
  label: string
  icon?: TIconName
  isDanger?: boolean
  onSelect: () => void
}

export interface IMenuTriggerProps extends Pick<IButtonProps, 'aria-controls' | 'aria-expanded' | 'onClick' | 'ref'> {}

export interface IMenuProps {
  id: string
  items: ReadonlyArray<IMenuItem>
  className?: string
  renderTrigger: (props: IMenuTriggerProps) => ReactNode
}

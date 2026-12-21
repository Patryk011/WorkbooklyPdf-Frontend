import type { ElementType, HTMLAttributes } from 'react'

import type { TTypographyVariant } from '@/theme/theme.types'

export type TTextColor = 'accent' | 'default' | 'error' | 'inherit' | 'muted' | 'success' | 'surface' | 'warning'

export interface ITypographyProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  color?: TTextColor
  htmlFor?: string
  scope?: string
  variant?: TTypographyVariant
}

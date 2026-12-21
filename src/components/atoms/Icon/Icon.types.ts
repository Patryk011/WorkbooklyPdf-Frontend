import type { HTMLAttributes } from 'react'

import type { icons } from './Icon.consts'

export type TIconName = keyof typeof icons

export interface IIconProps extends HTMLAttributes<HTMLSpanElement> {
  name: TIconName
  size?: 14 | 16 | 18 | 20 | 24
}

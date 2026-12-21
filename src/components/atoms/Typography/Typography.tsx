import { joinClassNames } from '@/utils/joinClassNames/joinClassNames'
import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import type { ITypographyProps } from './Typography.types'

import styles from './Typography.module.scss'

export const Typography = ({
  as: Component = 'span',
  className,
  color = 'default',
  variant = 'body',
  ...props
}: ITypographyProps) => (
  <Component
    {...props}
    {...toDataAttributes({ color, variant })}
    className={joinClassNames(styles.typography, className)}
  />
)

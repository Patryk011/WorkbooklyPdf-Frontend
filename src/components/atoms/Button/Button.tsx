import { joinClassNames } from '@/utils/joinClassNames/joinClassNames'
import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { Icon } from '@/atoms/Icon/Icon'
import { Typography } from '@/atoms/Typography/Typography'

import type { IButtonProps } from './Button.types'

import styles from './Button.module.scss'

export const Button = ({
  children,
  className,
  icon,
  isFullWidth = false,
  type = 'button',
  variant = 'primary',
  ...props
}: IButtonProps) => (
  <button
    {...props}
    {...toDataAttributes({ 'full-width': isFullWidth, icon: !!icon, variant })}
    className={joinClassNames(styles.button, className)}
    type={type}
  >
    {icon && <Icon name={icon} />}
    <Typography color="inherit" variant="bodyMedium">
      {children}
    </Typography>
  </button>
)

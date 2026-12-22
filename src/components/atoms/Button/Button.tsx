import { Icon } from '@/atoms/Icon/Icon'
import { Typography } from '@/atoms/Typography/Typography'

import { buttonVariants } from './Button.consts'
import type { IButtonProps } from './Button.types'

export const Button = ({
  children,
  className,
  icon,
  isFullWidth = false,
  type = 'button',
  variant = 'primary',
  ...props
}: IButtonProps) => (
  <button {...props} className={buttonVariants({ className, hasIcon: !!icon, isFullWidth, variant })} type={type}>
    {icon && <Icon name={icon} />}
    <Typography color="inherit" variant="bodyMedium">
      {children}
    </Typography>
  </button>
)

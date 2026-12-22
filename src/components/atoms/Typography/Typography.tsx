import { typographyVariants } from './Typography.consts'
import type { ITypographyProps } from './Typography.types'

export const Typography = ({
  as: Component = 'span',
  className,
  color = 'default',
  variant = 'body',
  ...props
}: ITypographyProps) => <Component {...props} className={typographyVariants({ className, color, variant })} />

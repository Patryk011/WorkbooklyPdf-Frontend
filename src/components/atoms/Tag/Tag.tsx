import { Typography } from '@/atoms/Typography/Typography'

import { tagVariants } from './Tag.consts'
import type { ITagProps } from './Tag.types'

export const Tag = ({ children, className, tone = 'neutral', ...props }: ITagProps) => (
  <span {...props} className={tagVariants({ className, tone })}>
    <Typography color="inherit" variant="smallStrong">
      {children}
    </Typography>
  </span>
)

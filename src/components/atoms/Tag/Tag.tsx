import { joinClassNames } from '@/utils/joinClassNames/joinClassNames'
import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { Typography } from '@/atoms/Typography/Typography'

import type { ITagProps } from './Tag.types'

import styles from './Tag.module.scss'

export const Tag = ({ children, className, tone = 'neutral', ...props }: ITagProps) => (
  <span {...props} {...toDataAttributes({ tone })} className={joinClassNames(styles.tag, className)}>
    <Typography color="inherit" variant="smallStrong">
      {children}
    </Typography>
  </span>
)

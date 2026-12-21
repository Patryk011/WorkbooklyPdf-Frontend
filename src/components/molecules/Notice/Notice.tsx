import { joinClassNames } from '@/utils/joinClassNames/joinClassNames'
import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { Icon } from '@/atoms/Icon/Icon'
import { Typography } from '@/atoms/Typography/Typography'

import type { INoticeProps } from './Notice.types'

import styles from './Notice.module.scss'

export const Notice = ({ children, className, tone, ...props }: INoticeProps) => (
  <div
    role={tone === 'error' ? 'alert' : 'status'}
    {...props}
    {...toDataAttributes({ tone })}
    className={joinClassNames(styles.notice, className)}
  >
    <Icon className={styles.icon} name="warn" />
    <Typography color="inherit">{children}</Typography>
  </div>
)

import { Icon } from '@/atoms/Icon/Icon'
import { Typography } from '@/atoms/Typography/Typography'

import { noticeVariants } from './Notice.consts'
import type { INoticeProps } from './Notice.types'

import styles from './Notice.module.scss'

export const Notice = ({ children, className, tone, ...props }: INoticeProps) => (
  <div role={tone === 'error' ? 'alert' : 'status'} {...props} className={noticeVariants({ className, tone })}>
    <Icon className={styles.icon} name="warn" />
    <Typography color="inherit">{children}</Typography>
  </div>
)

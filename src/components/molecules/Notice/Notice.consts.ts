import { cva } from 'class-variance-authority'

import styles from './Notice.module.scss'

export const noticeVariants = cva(styles.notice, {
  variants: {
    tone: {
      error: styles.error,
      warning: styles.warning,
    },
  },
})

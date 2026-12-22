import { cva } from 'class-variance-authority'

import styles from './Tag.module.scss'

export const tagVariants = cva(styles.tag, {
  variants: {
    tone: {
      bad: styles.bad,
      good: styles.good,
      info: styles.info,
      neutral: styles.neutral,
      warn: styles.warn,
    },
  },
})

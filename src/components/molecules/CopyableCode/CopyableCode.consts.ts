import { cva } from 'class-variance-authority'

import styles from './CopyableCode.module.scss'

export const copyableCodeVariants = cva(styles.copyableCode, {
  variants: {
    isFramed: {
      true: styles.framed,
    },
  },
})

import { cva } from 'class-variance-authority'

import styles from './BookCover.module.scss'

export const bookCoverVariants = cva(styles.bookCover, {
  variants: {
    tone: {
      accent: styles.accent,
      dark: styles.dark,
      soft: styles.soft,
    },
  },
})

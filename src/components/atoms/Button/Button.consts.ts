import { cva } from 'class-variance-authority'

import styles from './Button.module.scss'

export const buttonVariants = cva(styles.button, {
  variants: {
    hasIcon: {
      true: styles.withIcon,
    },
    isFullWidth: {
      true: styles.fullWidth,
    },
    variant: {
      danger: styles.danger,
      primary: styles.primary,
      quiet: styles.quiet,
      secondary: styles.secondary,
    },
  },
})

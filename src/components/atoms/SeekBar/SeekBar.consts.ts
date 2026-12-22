import { cva } from 'class-variance-authority'

import styles from './SeekBar.module.scss'

export const seekBarVariants = cva(styles.seekBar, {
  variants: {
    tone: {
      accent: styles.accent,
      dark: styles.dark,
    },
  },
})

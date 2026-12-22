import { cva } from 'class-variance-authority'

import styles from './Typography.module.scss'

export const typographyVariants = cva(styles.typography, {
  variants: {
    color: {
      accent: styles.accent,
      default: styles.default,
      error: styles.error,
      inherit: styles.inherit,
      muted: styles.muted,
      success: styles.success,
      surface: styles.surface,
      warning: styles.warning,
    },
    variant: {
      body: styles.body,
      bodyMedium: styles.bodyMedium,
      codeDigit: styles.codeDigit,
      heading1: styles.heading1,
      heading2: styles.heading2,
      heading3: styles.heading3,
      monospace: styles.monospace,
      pdfText: styles.pdfText,
      pdfTextBold: styles.pdfTextBold,
      score: styles.score,
      small: styles.small,
      smallStrong: styles.smallStrong,
    },
  },
})

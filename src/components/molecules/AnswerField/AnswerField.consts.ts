import { cva } from 'class-variance-authority'

import styles from './AnswerField.module.scss'

export const maxAnswerLength = 10_000

export const answerFieldVariants = cva(styles.answerField, {
  variants: {
    isMultiline: {
      true: styles.multiline,
    },
    result: {
      correct: styles.correct,
      wrong: styles.wrong,
    },
    tone: {
      review: styles.review,
      selected: styles.selected,
    },
  },
})

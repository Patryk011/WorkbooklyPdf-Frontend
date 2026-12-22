import { cva } from 'class-variance-authority'

import styles from './ChoiceField.module.scss'

export const optionVariants = cva(styles.option, {
  variants: {
    isChosen: {
      true: styles.chosen,
    },
    isReadOnly: {
      true: styles.readOnly,
    },
    isTinted: {
      true: styles.tinted,
    },
    result: {
      correct: styles.correct,
      wrong: styles.wrong,
    },
  },
})

import { useState } from 'react'

import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { Button } from '@/atoms/Button/Button'
import { Typography } from '@/atoms/Typography/Typography'

import { Explanation } from '@/molecules/Explanation/Explanation'

import { exerciseMistakeMessages as messages } from './ExerciseMistake.messages'
import type { IExerciseMistakeProps } from './ExerciseMistake.types'
import { toAnswerText } from './ExerciseMistake.utils'

import styles from './ExerciseMistake.module.scss'

export const ExerciseMistake = ({ explanation, field, number, value }: IExerciseMistakeProps) => {
  const [isRevealed, setIsRevealed] = useState(false)
  const isAnswerVisible = isRevealed && explanation

  return (
    <li {...toDataAttributes({ revealed: !!isAnswerVisible })} className={styles.exerciseMistake}>
      <Typography className={styles.number} color="muted" variant="smallStrong">
        {number}
      </Typography>
      <div className={styles.text}>
        <Typography className={styles.answer} color="error">
          {value.trim() ? toAnswerText(field, value) : messages.empty}
        </Typography>
        {isAnswerVisible && (
          <>
            <Typography className={styles.answer} color="success" role="status" variant="bodyMedium">
              {explanation.answers.map((answer) => toAnswerText(field, answer)).join(' / ')}
            </Typography>
            {explanation.explanation && <Explanation id={`${field.id}-explanation`} text={explanation.explanation} />}
          </>
        )}
      </div>
      {!isAnswerVisible && (
        <Button disabled={!explanation} variant="quiet" onClick={() => setIsRevealed(true)}>
          {messages.show}
        </Button>
      )}
    </li>
  )
}

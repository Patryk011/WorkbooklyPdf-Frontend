import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { summarizeExercise } from '@/utils/summarizeExercise/summarizeExercise'

import { toErrorMessage } from '@/api/toErrorMessage/toErrorMessage'

import { useCheckExercise } from '@/hooks/api/exercises/useCheckExercise/useCheckExercise'
import { useExplanations } from '@/hooks/api/exercises/useExplanations/useExplanations'

import { Button } from '@/atoms/Button/Button'
import { Typography } from '@/atoms/Typography/Typography'

import { Explanation } from '@/molecules/Explanation/Explanation'
import { Notice } from '@/molecules/Notice/Notice'

import { ExerciseMedia } from '@/organisms/ExerciseMedia/ExerciseMedia'

import { exerciseCardMessages as messages } from './ExerciseCard.messages'
import type { IExerciseCardProps } from './ExerciseCard.types'
import { toCardStatus, toPreviousScore } from './ExerciseCard.utils'
import { ExerciseMistake } from './ExerciseMistake/ExerciseMistake'

import styles from './ExerciseCard.module.scss'

export const ExerciseCard = ({
  answers,
  bookId,
  check,
  exercise,
  isActive,
  media,
  mediaFiles,
  onRetry,
  saveChanges,
  top,
  unitNumber,
}: IExerciseCardProps) => {
  const checkExercise = useCheckExercise(bookId, unitNumber, saveChanges)
  const mistakes = check?.results.filter(({ isCorrect }) => isCorrect === false) ?? []
  const explanations = useExplanations(bookId, exercise.id, mistakes.length > 0)

  const { isOpen } = summarizeExercise(exercise, answers)
  const title = formatMessage(messages.title, { label: exercise.label })
  const headingId = `${exercise.id}-title`

  return (
    <section aria-labelledby={headingId} className={styles.exerciseCard} id={exercise.id} style={{ top }}>
      {check ? (
        <div className={styles.score} role="status">
          <Typography variant="score">
            {formatMessage(messages.score, { maxScore: check.maxScore, score: check.score })}
          </Typography>
          <div className={styles.scoreText}>
            <Typography as="h2" id={headingId} variant="heading3">
              {title}
            </Typography>
            <Typography color="muted" variant="small">
              {toPreviousScore(check.previous)}
            </Typography>
          </div>
        </div>
      ) : (
        <div className={styles.header}>
          <Typography as="h2" id={headingId} variant="heading3">
            {title}
          </Typography>
          <Typography color="muted" variant="small">
            {toCardStatus(exercise, answers)}
          </Typography>
        </div>
      )}

      {exercise.mediaIds?.map((key) => {
        const item = media.find(({ id }) => id === key)
        const file = mediaFiles.find((mediaFile) => mediaFile.key === key)
        return item && file && <ExerciseMedia key={key} media={item} mediaId={file.mediaId} />
      })}

      {mistakes.length > 0 && (
        <ul>
          {exercise.fields.map((field, index) => {
            const mistake = mistakes.find(({ fieldId }) => fieldId === field.id)
            return (
              mistake && (
                <ExerciseMistake
                  key={field.id}
                  explanation={explanations.data?.find(({ fieldId }) => fieldId === field.id)}
                  field={field}
                  number={index + 1}
                  value={mistake.value}
                />
              )
            )
          })}
        </ul>
      )}
      {explanations.isError && <Notice tone="error">{toErrorMessage(explanations.error)}</Notice>}

      {isOpen && (
        <Typography as="p" color="muted">
          {messages.openHint}
        </Typography>
      )}
      {exercise.explanation && (isOpen || check) && (
        <Explanation id={`${exercise.id}-explanation`} text={exercise.explanation} />
      )}
      {checkExercise.isError && <Notice tone="error">{toErrorMessage(checkExercise.error)}</Notice>}
      {!isOpen && !check && (
        <Button
          disabled={checkExercise.isPending}
          isFullWidth
          variant={isActive ? 'primary' : 'secondary'}
          onClick={() => checkExercise.mutate(exercise.id)}
        >
          {messages.check}
        </Button>
      )}
      {mistakes.length > 0 && (
        <Button isFullWidth variant="secondary" onClick={onRetry}>
          {messages.retry}
        </Button>
      )}
    </section>
  )
}

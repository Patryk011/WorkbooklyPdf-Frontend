import { formatDay } from '@/utils/formatDate/formatDate'
import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { isChoiceField } from '@/utils/isChoiceField/isChoiceField'
import { pluralize } from '@/utils/pluralize/pluralize'
import { summarizeExercise } from '@/utils/summarizeExercise/summarizeExercise'

import type { Answer, CheckScore, ConfigExercise } from '@/api/generated/types.gen'

import { exerciseCardMessages as messages, wordForms } from './ExerciseCard.messages'

export const toCardStatus = (exercise: ConfigExercise, answers: ReadonlyMap<string, Answer>) => {
  const { answered, isOpen, total, wordCount } = summarizeExercise(exercise, answers)
  if (isOpen) {
    return pluralize(wordCount, wordForms)
  }
  return formatMessage(exercise.fields.every(isChoiceField) ? messages.chosen : messages.typed, { answered, total })
}

export const toPreviousScore = (previous: CheckScore | null) =>
  previous
    ? formatMessage(messages.previousScore, {
        day: formatDay(previous.checkedAt),
        maxScore: previous.maxScore,
        score: previous.score,
      })
    : messages.firstAttempt

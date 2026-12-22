import { formatDay } from '@/utils/formatDay/formatDay'
import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { isChoiceField } from '@/utils/isChoiceField/isChoiceField'
import { pluralize } from '@/utils/pluralize/pluralize'
import { summarizeExercise } from '@/utils/summarizeExercise/summarizeExercise'

import type { TApiAnswer, TApiCheckScore, TApiConfigExercise } from '@/api/api.types'

import { exerciseCardMessages as messages, wordForms } from './ExerciseCard.messages'

export const toCardStatus = (exercise: TApiConfigExercise, answers: ReadonlyMap<string, TApiAnswer>) => {
  const { answered, isOpen, total, wordCount } = summarizeExercise(exercise, answers)
  if (isOpen) {
    return pluralize(wordCount, wordForms)
  }
  return formatMessage(exercise.fields.every(isChoiceField) ? messages.chosen : messages.typed, { answered, total })
}

export const toPreviousScore = (previous: null | TApiCheckScore) =>
  previous
    ? formatMessage(messages.previousScore, {
        day: formatDay(previous.checkedAt),
        maxScore: previous.maxScore,
        score: previous.score,
      })
    : messages.firstAttempt

import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { pluralize } from '@/utils/pluralize/pluralize'
import { summarizeExercise } from '@/utils/summarizeExercise/summarizeExercise'

import type {
  TApiAnswer,
  TApiBookConfig,
  TApiConfigExercise,
  TApiConfigUnit,
  TApiExerciseCheck,
  TApiUnitProgress,
} from '@/api/api.types'

import { unitSidebarMessages as messages, wordForms } from './UnitSidebar.messages'

export const toPercent = (progress: Pick<TApiUnitProgress, 'answered' | 'total'> | undefined) =>
  progress ? `${progress.total ? Math.round((progress.answered / progress.total) * 100) : 0}%` : ''

export const summarizeUnit = ({ exercises }: TApiConfigUnit, answers: ReadonlyMap<string, TApiAnswer>) => {
  const summaries = exercises.map((exercise) => summarizeExercise(exercise, answers))
  return {
    answered: summaries.reduce((sum, { answered }) => sum + answered, 0),
    total: summaries.reduce((sum, { total }) => sum + total, 0),
  }
}

export const toExerciseName = ({ label, mediaIds = [] }: TApiConfigExercise, media: TApiBookConfig['media']) => {
  const type = media.find(({ id }) => mediaIds.includes(id))?.type
  return formatMessage(messages[type ?? 'exercise'], { label })
}

export const toExerciseStatus = (
  exercise: TApiConfigExercise,
  answers: ReadonlyMap<string, TApiAnswer>,
  check: TApiExerciseCheck | undefined,
) => {
  if (check) {
    return formatMessage(messages.score, { maxScore: check.maxScore, score: check.score })
  }
  const { answered, isOpen, total, wordCount } = summarizeExercise(exercise, answers)
  if (isOpen) {
    return wordCount ? pluralize(wordCount, wordForms) : messages.empty
  }
  return formatMessage(messages.answered, { answered, total })
}

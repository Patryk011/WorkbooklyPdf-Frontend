import { useQueryClient } from '@tanstack/react-query'

import type { TApiUnitAnswers } from '@/api/api.types'

import { useUnitAnswers } from '@/hooks/api/exercises/useUnitAnswers/useUnitAnswers'
import { unitAnswersQuery } from '@/hooks/api/exercises/useUnitAnswers/useUnitAnswers.consts'
import { changeAnswer, resetCheck } from '@/hooks/api/exercises/useUnitAnswers/useUnitAnswers.utils'
import { useAutosave } from '@/hooks/useAutosave/useAutosave'

export const useUnitExercises = (bookId: string, unitNumber: number) => {
  const queryClient = useQueryClient()
  const { data } = useUnitAnswers(bookId, unitNumber)
  const autosave = useAutosave(bookId, unitNumber)

  const update = (change: (current: TApiUnitAnswers) => TApiUnitAnswers) =>
    queryClient.setQueryData(unitAnswersQuery(bookId, unitNumber).queryKey, (current) => current && change(current))

  return {
    answers: new Map(data.answers.map((answer) => [answer.fieldId, answer])),
    changeAnswer: (exerciseId: string, fieldId: string, value: string) => {
      update((current) => changeAnswer(current, exerciseId, fieldId, value))
      autosave.queueAnswer(fieldId, value)
    },
    checks: new Map(data.checks.map((check) => [check.exerciseId, check])),
    retryExercise: (exerciseId: string) => update((current) => resetCheck(current, exerciseId)),
    saveChanges: autosave.flush,
    saveStatus: autosave.status,
  }
}

import type { TApiExerciseCheck, TApiUnitAnswers } from '@/api/api.types'

const withoutCheck = (checks: TApiUnitAnswers['checks'], exerciseId: string) =>
  checks.filter((check) => check.exerciseId !== exerciseId)

export const resetCheck = (current: TApiUnitAnswers, exerciseId: string): TApiUnitAnswers => ({
  ...current,
  checks: withoutCheck(current.checks, exerciseId),
})

export const changeAnswer = (
  current: TApiUnitAnswers,
  exerciseId: string,
  fieldId: string,
  value: string,
): TApiUnitAnswers => ({
  answers: [...current.answers.filter((answer) => answer.fieldId !== fieldId), { fieldId, isCorrect: null, value }],
  checks: withoutCheck(current.checks, exerciseId),
})

export const applyCheck = (current: TApiUnitAnswers, check: TApiExerciseCheck): TApiUnitAnswers => {
  const checkedIds = new Set(check.results.map(({ fieldId }) => fieldId))
  return {
    answers: [...current.answers.filter(({ fieldId }) => !checkedIds.has(fieldId)), ...check.results],
    checks: [...withoutCheck(current.checks, check.exerciseId), check],
  }
}

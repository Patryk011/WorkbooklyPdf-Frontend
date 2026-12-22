import type { ExerciseCheck, UnitAnswers } from '@/api/generated/types.gen'

const withoutCheck = (checks: UnitAnswers['checks'], exerciseId: string) =>
  checks.filter((check) => check.exerciseId !== exerciseId)

export const resetCheck = (current: UnitAnswers, exerciseId: string): UnitAnswers => ({
  ...current,
  checks: withoutCheck(current.checks, exerciseId),
})

export const changeAnswer = (
  current: UnitAnswers,
  exerciseId: string,
  fieldId: string,
  value: string,
): UnitAnswers => ({
  answers: [...current.answers.filter((answer) => answer.fieldId !== fieldId), { fieldId, isCorrect: null, value }],
  checks: withoutCheck(current.checks, exerciseId),
})

export const applyCheck = (current: UnitAnswers, check: ExerciseCheck): UnitAnswers => {
  const checkedIds = new Set(check.results.map(({ fieldId }) => fieldId))
  return {
    answers: [...current.answers.filter(({ fieldId }) => !checkedIds.has(fieldId)), ...check.results],
    checks: [...withoutCheck(current.checks, check.exerciseId), check],
  }
}

import type { TApiExerciseCheck } from '@/api/api.types'

export const toResult = (check: TApiExerciseCheck | undefined, fieldId: string) => {
  const isCorrect = check?.results.find((result) => result.fieldId === fieldId)?.isCorrect
  if (isCorrect === true) {
    return 'correct'
  }
  return isCorrect === false ? 'wrong' : undefined
}

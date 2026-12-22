import type { ExerciseCheck } from '@/api/generated/types.gen'

export const toResult = (check: ExerciseCheck | undefined, fieldId: string) => {
  const isCorrect = check?.results.find((result) => result.fieldId === fieldId)?.isCorrect
  if (isCorrect === true) {
    return 'correct'
  }
  return isCorrect === false ? 'wrong' : undefined
}

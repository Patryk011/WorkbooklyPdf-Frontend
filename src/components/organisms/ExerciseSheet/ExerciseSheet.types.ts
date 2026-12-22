import type { TApiAnswer, TApiConfigExercise, TApiExerciseCheck } from '@/api/api.types'

export interface IExerciseSheetProps {
  answers: ReadonlyMap<string, TApiAnswer>
  checks: ReadonlyMap<string, TApiExerciseCheck>
  exercises: ReadonlyArray<TApiConfigExercise>
  onActivate: (exerciseId: string) => void
  onAnswer: (exerciseId: string, fieldId: string, value: string) => void
}

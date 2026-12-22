import type { Answer, ConfigExercise, ExerciseCheck } from '@/api/generated/types.gen'

export interface IExerciseSheetProps {
  answers: ReadonlyMap<string, Answer>
  checks: ReadonlyMap<string, ExerciseCheck>
  exercises: ReadonlyArray<ConfigExercise>
  onActivate: (exerciseId: string) => void
  onAnswer: (exerciseId: string, fieldId: string, value: string) => void
}

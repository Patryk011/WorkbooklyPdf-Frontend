import type { Answer, BookConfig, ConfigUnit, ExerciseCheck } from '@/api/generated/types.gen'

export interface IUnitSidebarProps {
  activeExerciseId: string | undefined
  answers: ReadonlyMap<string, Answer>
  bookId: string
  checks: ReadonlyMap<string, ExerciseCheck>
  config: BookConfig
  unit: ConfigUnit
}

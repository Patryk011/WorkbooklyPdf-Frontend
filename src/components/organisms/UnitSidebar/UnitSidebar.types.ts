import type { TApiAnswer, TApiBookConfig, TApiConfigUnit, TApiExerciseCheck } from '@/api/api.types'

export interface IUnitSidebarProps {
  activeExerciseId: string | undefined
  answers: ReadonlyMap<string, TApiAnswer>
  bookId: string
  checks: ReadonlyMap<string, TApiExerciseCheck>
  config: TApiBookConfig
  unit: TApiConfigUnit
}

import type { TApiBookConfig, TApiConfigExercise, TApiConfigField } from '@/api/api.types'

export interface IListedExercise {
  exercise: TApiConfigExercise
  fields: ReadonlyArray<TApiConfigField>
  page: number
  unitNumber: number
}

export interface IFieldListProps {
  bookId: string
  config: TApiBookConfig
  exercises: ReadonlyArray<TApiConfigExercise>
  page: number
  selectedId: string
  onAssignMedia: (exerciseId: string, mediaId: string) => void
}

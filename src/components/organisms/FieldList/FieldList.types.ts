import type { BookConfig, ConfigExercise, ConfigField } from '@/api/generated/types.gen'

export interface IListedExercise {
  exercise: ConfigExercise
  fields: ReadonlyArray<ConfigField>
  page: number
  unitNumber: number
}

export interface IFieldListProps {
  bookId: string
  config: BookConfig
  exercises: ReadonlyArray<ConfigExercise>
  page: number
  selectedId: string
  onAssignMedia: (exerciseId: string, mediaId: string) => void
}

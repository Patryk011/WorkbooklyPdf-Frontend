import type { TApiAnswer, TApiConfigExercise, TApiExerciseCheck, TGetBookConfigResponse } from '@/api/api.types'

export interface IExerciseCardProps {
  answers: ReadonlyMap<string, TApiAnswer>
  bookId: string
  check: TApiExerciseCheck | undefined
  exercise: TApiConfigExercise
  isActive: boolean
  media: TGetBookConfigResponse['config']['media']
  mediaFiles: TGetBookConfigResponse['mediaFiles']
  top: number
  unitNumber: number
  onRetry: () => void
  saveChanges: () => Promise<void>
}

import type { Answer, BookConfigResponse, ConfigExercise, ExerciseCheck } from '@/api/generated/types.gen'

export interface IExerciseCardProps {
  answers: ReadonlyMap<string, Answer>
  bookId: string
  check: ExerciseCheck | undefined
  exercise: ConfigExercise
  isActive: boolean
  media: BookConfigResponse['config']['media']
  mediaFiles: BookConfigResponse['mediaFiles']
  top: number
  unitNumber: number
  onRetry: () => void
  saveChanges: () => Promise<void>
}

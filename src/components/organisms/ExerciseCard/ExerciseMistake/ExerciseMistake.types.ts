import type { TApiConfigField, TApiFieldExplanation } from '@/api/api.types'

export interface IExerciseMistakeProps {
  explanation: TApiFieldExplanation | undefined
  field: TApiConfigField
  number: number
  value: string
}

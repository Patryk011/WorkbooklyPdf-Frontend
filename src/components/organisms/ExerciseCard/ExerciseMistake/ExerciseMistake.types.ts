import type { ConfigField, FieldExplanation } from '@/api/generated/model'

export interface IExerciseMistakeProps {
  explanation: FieldExplanation | undefined
  field: ConfigField
  number: number
  value: string
}

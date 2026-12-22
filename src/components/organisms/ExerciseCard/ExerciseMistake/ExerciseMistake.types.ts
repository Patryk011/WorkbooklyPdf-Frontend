import type { ConfigField, FieldExplanation } from '@/api/generated/types.gen'

export interface IExerciseMistakeProps {
  explanation: FieldExplanation | undefined
  field: ConfigField
  number: number
  value: string
}

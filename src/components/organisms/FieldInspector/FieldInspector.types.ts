import type { BookConfig, ConfigExercise, ConfigField } from '@/api/generated/types.gen'

export interface IFieldInspectorProps {
  config: BookConfig
  exercise: ConfigExercise
  field: ConfigField
  onChange: (config: BookConfig) => void
}

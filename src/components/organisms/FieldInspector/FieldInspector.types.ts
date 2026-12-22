import type { TApiBookConfig, TApiConfigExercise, TApiConfigField } from '@/api/api.types'

export interface IFieldInspectorProps {
  config: TApiBookConfig
  exercise: TApiConfigExercise
  field: TApiConfigField
  onChange: (config: TApiBookConfig) => void
}

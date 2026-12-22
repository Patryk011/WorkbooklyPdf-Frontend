import { updateExercise } from '@/utils/updateExercise/updateExercise'

import type { TApiBookConfig, TApiConfigField } from '@/api/api.types'

export const updateField = (
  config: TApiBookConfig,
  exerciseId: string,
  fieldId: string,
  change: (field: TApiConfigField) => TApiConfigField,
) =>
  updateExercise(config, exerciseId, (exercise) => ({
    ...exercise,
    fields: exercise.fields.map((field) => (field.id === fieldId ? change(field) : field)),
  }))

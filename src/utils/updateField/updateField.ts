import { updateExercise } from '@/utils/updateExercise/updateExercise'

import type { BookConfig, ConfigField } from '@/api/generated/types.gen'

export const updateField = (
  config: BookConfig,
  exerciseId: string,
  fieldId: string,
  change: (field: ConfigField) => ConfigField,
) =>
  updateExercise(config, exerciseId, (exercise) => ({
    ...exercise,
    fields: exercise.fields.map((field) => (field.id === fieldId ? change(field) : field)),
  }))

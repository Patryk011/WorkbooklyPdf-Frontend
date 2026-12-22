import { isChoiceField } from '@/utils/isChoiceField/isChoiceField'
import { updateExercise } from '@/utils/updateExercise/updateExercise'

import type { BookConfig, ConfigField, FieldType } from '@/api/generated/types.gen'

export const removeField = (config: BookConfig, exerciseId: string, fieldId: string) =>
  updateExercise(config, exerciseId, (exercise) => ({
    ...exercise,
    fields: exercise.fields.filter(({ id }) => id !== fieldId),
  }))

export const changeFieldType = ({ options, ...field }: ConfigField, type: FieldType): ConfigField => {
  const wasChoice = isChoiceField({ ...field, options })
  if (type === 'choice') {
    const choice = { ...field, options: options ?? ['a', 'b', 'c'].map((value) => ({ value })), type }
    return wasChoice ? choice : { ...choice, answers: [] }
  }
  if (type === 'alternative' && options) {
    return { ...field, options, type }
  }
  return wasChoice || type === 'open' ? { ...field, answers: [], type } : { ...field, type }
}

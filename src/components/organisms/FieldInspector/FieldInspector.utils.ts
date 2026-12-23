import { isChoiceField } from '@/utils/isChoiceField/isChoiceField'
import { updateExercise } from '@/utils/updateExercise/updateExercise'

import type { TApiBookConfig, TApiConfigField, TApiFieldType } from '@/api/api.types'

export const removeField = (config: TApiBookConfig, exerciseId: string, fieldId: string) =>
  updateExercise(config, exerciseId, (exercise) => ({
    ...exercise,
    fields: exercise.fields.filter(({ id }) => id !== fieldId),
  }))

export const changeFieldType = ({ options, ...field }: TApiConfigField, type: TApiFieldType): TApiConfigField => {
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

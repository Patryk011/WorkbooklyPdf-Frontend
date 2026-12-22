import { countWords } from '@/utils/countWords/countWords'

import type { Answer, ConfigExercise } from '@/api/generated/types.gen'

export const summarizeExercise = ({ fields }: ConfigExercise, answers: ReadonlyMap<string, Answer>) => {
  const values = fields.map(({ id }) => answers.get(id)?.value.trim() ?? '').filter(Boolean)
  return {
    answered: values.length,
    isOpen: fields.length > 0 && fields.every(({ type }) => type === 'open'),
    total: fields.length,
    wordCount: values.reduce((sum, value) => sum + countWords(value), 0),
  }
}

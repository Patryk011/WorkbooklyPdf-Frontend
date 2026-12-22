import type { ConfigExercise, ConfigField } from '@/api/generated/types.gen'

export const isToReview = (exercise: ConfigExercise, field: ConfigField) =>
  !!field.needsReview ||
  !!field.explanationNeedsReview ||
  // Open fields are explained by the text of their exercise.
  (field.type === 'open' && !!exercise.explanationNeedsReview)

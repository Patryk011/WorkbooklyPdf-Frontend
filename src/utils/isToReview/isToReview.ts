import type { ConfigExercise, ConfigField } from '@/api/generated/types.gen'

export const isToReview = (exercise: ConfigExercise, field: ConfigField) =>
  !!field.needsReview || !!field.explanationNeedsReview || (field.type === 'open' && !!exercise.explanationNeedsReview)

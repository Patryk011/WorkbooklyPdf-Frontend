import type { TApiConfigExercise, TApiConfigField } from '@/api/api.types'

export const isToReview = (exercise: TApiConfigExercise, field: TApiConfigField) =>
  !!field.needsReview || !!field.explanationNeedsReview || (field.type === 'open' && !!exercise.explanationNeedsReview)

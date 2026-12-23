import { expect, test } from 'vitest'

import { isToReview } from '@/utils/isToReview/isToReview'

import type { TApiConfigExercise, TApiConfigField } from '@/api/api.types'

const box = { h: 0.1, w: 0.2, x: 0.1, y: 0.2 }
const field: TApiConfigField = { box, id: 'q1', type: 'text' }
const exercise: TApiConfigExercise = { fields: [field], id: 'ex1', instruction: '', label: '1', page: 1 }

test('isToReview takes the explanation of the exercise into account only for open fields', () => {
  const unsure = { ...exercise, explanationNeedsReview: true }

  expect(isToReview(exercise, field)).toBe(false)
  expect(isToReview(exercise, { ...field, needsReview: true })).toBe(true)
  expect(isToReview(exercise, { ...field, explanationNeedsReview: true })).toBe(true)
  expect(isToReview(unsure, field)).toBe(false)
  expect(isToReview(unsure, { ...field, type: 'open' })).toBe(true)
})

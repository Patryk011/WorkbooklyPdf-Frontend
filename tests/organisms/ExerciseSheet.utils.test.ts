import { expect, test } from 'vitest'

import { toResult } from '@/organisms/ExerciseSheet/ExerciseSheet.utils'

test('toResult is empty for fields that were not graded', () => {
  const results = [
    { fieldId: 'q1', isCorrect: true, value: 'a' },
    { fieldId: 'q2', isCorrect: false, value: 'b' },
    { fieldId: 'q3', isCorrect: null, value: 'c' },
  ]
  const check = { checkedAt: '', exerciseId: 'ex1', maxScore: 2, previous: null, results, score: 1 }

  expect(['q1', 'q2', 'q3', 'q4'].map((fieldId) => toResult(check, fieldId))).toEqual([
    'correct',
    'wrong',
    undefined,
    undefined,
  ])
  expect(toResult(undefined, 'q1')).toBeUndefined()
})

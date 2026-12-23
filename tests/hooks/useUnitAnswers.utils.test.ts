import { expect, test } from 'vitest'

import type { TApiExerciseCheck, TApiUnitAnswers } from '@/api/api.types'

import { applyCheck, changeAnswer, resetCheck } from '@/hooks/api/exercises/useUnitAnswers/useUnitAnswers.utils'

const check = (exerciseId: string, fieldId: string): TApiExerciseCheck => ({
  checkedAt: '2026-12-22T10:00:00Z',
  exerciseId,
  maxScore: 1,
  previous: null,
  results: [{ fieldId, isCorrect: true, value: 'a' }],
  score: 1,
})
const current: TApiUnitAnswers = {
  answers: [
    { fieldId: 'e1-q1', isCorrect: true, value: 'a' },
    { fieldId: 'e2-q1', isCorrect: true, value: 'a' },
  ],
  checks: [check('e1', 'e1-q1'), check('e2', 'e2-q1')],
}

test('changeAnswer replaces the answer and drops only its exercise check', () => {
  const next = changeAnswer(current, 'e1', 'e1-q1', 'b')

  expect(next.answers).toContainEqual({ fieldId: 'e1-q1', isCorrect: null, value: 'b' })
  expect(next.answers).toHaveLength(2)
  expect(next.checks.map(({ exerciseId }) => exerciseId)).toEqual(['e2'])
})

test('resetCheck keeps the answers', () => {
  expect(resetCheck(current, 'e2')).toEqual({ answers: current.answers, checks: [current.checks[0]] })
})

test('applyCheck stores the results and replaces the older check', () => {
  const newer = { ...check('e1', 'e1-q1'), results: [{ fieldId: 'e1-q1', isCorrect: false, value: 'c' }], score: 0 }
  const next = applyCheck(current, newer)

  expect(next.checks).toEqual([current.checks[1], newer])
  expect(next.answers).toContainEqual({ fieldId: 'e1-q1', isCorrect: false, value: 'c' })
  expect(next.answers).toHaveLength(2)
})

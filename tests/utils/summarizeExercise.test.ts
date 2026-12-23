import { expect, test } from 'vitest'

import { summarizeExercise } from '@/utils/summarizeExercise/summarizeExercise'

import type { TApiConfigExercise, TApiConfigField } from '@/api/api.types'

const box = { h: 0.1, w: 0.2, x: 0.1, y: 0.2 }
const field = (id: string, type: TApiConfigField['type'] = 'text'): TApiConfigField => ({ box, id, type })
const exercise = (...fields: Array<TApiConfigField>): TApiConfigExercise => ({
  fields,
  id: 'ex1',
  instruction: '',
  label: '1',
  page: 1,
})
const answers = (values: Record<string, string>) =>
  new Map(Object.entries(values).map(([fieldId, value]) => [fieldId, { fieldId, isCorrect: null, value }]))

test('summarizeExercise skips blank answers and counts words', () => {
  const summary = summarizeExercise(
    exercise(field('q1'), field('q2'), field('q3')),
    answers({ q1: 'is painting', q2: ' ' }),
  )

  expect(summary).toEqual({ answered: 1, isOpen: false, total: 3, wordCount: 2 })
})

test('summarizeExercise is open only when every field is', () => {
  expect(summarizeExercise(exercise(field('q1', 'open')), answers({})).isOpen).toBe(true)
  expect(summarizeExercise(exercise(field('q1', 'open'), field('q2')), answers({})).isOpen).toBe(false)
  expect(summarizeExercise(exercise(), answers({})).isOpen).toBe(false)
})

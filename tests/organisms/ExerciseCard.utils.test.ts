import { expect, test } from 'vitest'

import type { TApiConfigExercise, TApiConfigField } from '@/api/api.types'

import { exerciseCardMessages as messages } from '@/organisms/ExerciseCard/ExerciseCard.messages'
import { toCardStatus, toPreviousScore } from '@/organisms/ExerciseCard/ExerciseCard.utils'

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
const fill = (message: string, answered: number, total: number) =>
  message.replace('{answered}', String(answered)).replace('{total}', String(total))

test('toCardStatus tells chosen answers from typed ones', () => {
  const choice = { ...field('q1', 'choice'), options: [{ value: 'a' }] }

  expect(toCardStatus(exercise(choice), answers({ q1: 'a' }))).toBe(fill(messages.chosen, 1, 1))
  expect(toCardStatus(exercise(field('q1')), answers({}))).toBe(fill(messages.typed, 0, 1))
  expect(toCardStatus(exercise(field('q1', 'open')), answers({ q1: 'two words' }))).toContain('2')
})

test('toPreviousScore names the first attempt', () => {
  expect(toPreviousScore(null)).toBe(messages.firstAttempt)
  expect(toPreviousScore({ checkedAt: '2026-12-22T12:00:00Z', exerciseId: 'ex1', maxScore: 4, score: 3 })).toMatch(
    /3.*4/,
  )
})

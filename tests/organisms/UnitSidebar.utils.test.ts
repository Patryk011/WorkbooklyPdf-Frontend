import { expect, test } from 'vitest'

import type { TApiConfigExercise, TApiConfigField } from '@/api/api.types'

import { unitSidebarMessages as messages } from '@/organisms/UnitSidebar/UnitSidebar.messages'
import { summarizeUnit, toExerciseName, toExerciseStatus, toPercent } from '@/organisms/UnitSidebar/UnitSidebar.utils'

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

test('toPercent handles units without fields', () => {
  expect(toPercent({ answered: 8, total: 18 })).toBe('44%')
  expect(toPercent({ answered: 0, total: 0 })).toBe('0%')
  expect(toPercent(undefined)).toBe('')
})

test('summarizeUnit adds up its exercises', () => {
  const exercises = [exercise(field('q1'), field('q2')), exercise(field('q3'))]
  const unit = { exercises, file: 'unit-1.pdf', number: 1, pageFrom: 1, pageTo: 1, title: 'Home' }

  expect(summarizeUnit(unit, answers({ q1: 'one', q3: 'two' }))).toEqual({ answered: 2, total: 3 })
})

test('toExerciseName depends on the recording of the exercise', () => {
  const media = [{ file: '1.mp4', id: 'v1', label: '1', type: 'video' as const }]

  expect(toExerciseName({ ...exercise(), mediaIds: ['v1'] }, media)).toBe(messages.video.replace('{label}', '1'))
  expect(toExerciseName(exercise(), media)).toBe(messages.exercise.replace('{label}', '1'))
})

test('toExerciseStatus shows the score, the answers or the words', () => {
  const check = { checkedAt: '', exerciseId: 'ex1', maxScore: 4, previous: null, results: [], score: 3 }

  expect(toExerciseStatus(exercise(field('q1')), answers({}), check)).toMatch(/3.*4/)
  expect(toExerciseStatus(exercise(field('q1'), field('q2')), answers({ q1: 'one' }), undefined)).toMatch(/1.*2/)
  expect(toExerciseStatus(exercise(field('q1', 'open')), answers({}), undefined)).toBe(messages.empty)
  expect(toExerciseStatus(exercise(field('q1', 'open')), answers({ q1: 'two words' }), undefined)).toContain('2')
})

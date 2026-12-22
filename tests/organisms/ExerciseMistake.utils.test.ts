import { expect, test } from 'vitest'

import { toAnswerText } from '@/organisms/ExerciseCard/ExerciseMistake/ExerciseMistake.utils'

const box = { h: 0.1, w: 0.2, x: 0.1, y: 0.2 }

test('toAnswerText adds the text of the chosen option', () => {
  const field = { box, id: 'q1', options: [{ text: 'at home', value: 'a' }, { value: 'b' }], type: 'choice' as const }

  expect(toAnswerText(field, 'a')).toBe('a  at home')
  expect(toAnswerText(field, 'b')).toBe('b')
  expect(toAnswerText({ box, id: 'q2', type: 'text' }, 'went')).toBe('went')
})

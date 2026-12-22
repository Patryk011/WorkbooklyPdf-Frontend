import { expect, test } from 'vitest'

import { isChoiceField } from '@/utils/isChoiceField/isChoiceField'

const box = { h: 0.1, w: 0.2, x: 0.1, y: 0.2 }

test('isChoiceField needs options to click', () => {
  const options = [{ value: 'a' }]

  expect(isChoiceField({ box, id: 'q1', options, type: 'choice' })).toBe(true)
  expect(isChoiceField({ box, id: 'q1', options, type: 'alternative' })).toBe(true)
  expect(isChoiceField({ box, id: 'q1', type: 'alternative' })).toBe(false)
  expect(isChoiceField({ box, id: 'q1', options, type: 'text' })).toBe(false)
})

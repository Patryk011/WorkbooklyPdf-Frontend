import { expect, test } from 'vitest'

import { summarizeAnswers, toCoverLabel } from '@/organisms/BookRow/BookRow.utils'

test('toCoverLabel shows the level or the first letter', () => {
  expect(toCoverLabel('English B1+ Workbook')).toBe('B1+')
  expect(toCoverLabel('grammar in use')).toBe('G')
})

test('summarizeAnswers adds up all units', () => {
  const units = [
    { answered: 2, number: 1, title: 'Home', total: 5 },
    { answered: 1, number: 2, title: 'Work', total: 4 },
  ]

  expect(summarizeAnswers(units)).toEqual({ answered: 3, total: 9 })
})

import { expect, test } from 'vitest'

import { formatFraction, parseFraction } from '@/molecules/CompactField/CompactField.utils'

test('formatFraction and parseFraction use a decimal comma', () => {
  expect(formatFraction(0.25)).toBe('0,250')
  expect(['0,25', ' 0.5 ', '1'].map(parseFraction)).toEqual([0.25, 0.5, 1])
})

test('parseFraction rejects values outside the page', () => {
  expect(['', '1,1', '-0,1', 'abc'].map(parseFraction)).toEqual([null, null, null, null])
})

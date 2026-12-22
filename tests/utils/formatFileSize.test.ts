import { expect, test } from 'vitest'

import { formatFileSize } from '@/utils/formatFileSize/formatFileSize'

test('formatFileSize picks the unit and keeps one decimal of small values', () => {
  const sizes = [1500, 250_000, 2_340_000].map((size) => formatFileSize(size).replace(/\s/, ' '))

  expect(sizes).toEqual(['1,5 kB', '250 kB', '2,3 MB'])
})

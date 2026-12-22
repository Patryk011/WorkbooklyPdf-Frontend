import { expect, test } from 'vitest'

import { toDefaultZoom } from '@/utils/toDefaultZoom/toDefaultZoom'

test('toDefaultZoom enlarges the page only on wide windows', () => {
  expect([1280, 1423, 1424].map(toDefaultZoom)).toEqual([100, 100, 125])
})

import { expect, test } from 'vitest'

import { toPageSize } from '@/utils/toPageSize/toPageSize'

test('toPageSize scales an A4 page until the real one is loaded', () => {
  expect(toPageSize(null, 200)).toEqual({ height: 1684, width: 1190 })
})

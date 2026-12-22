import { expect, test } from 'vitest'

import { stackOffsets } from '@/hooks/useStackedOffsets/useStackedOffsets.utils'

test('stackOffsets keeps wanted tops and pushes overlapping cards down', () => {
  expect(stackOffsets([100, 300, 900], [100, 100, 100], 16)).toEqual([100, 300, 900])
  expect(stackOffsets([100, 300, 350], [250, 100, 100], 16)).toEqual([100, 366, 482])
  expect(stackOffsets([100, 300], [], 16)).toEqual([100, 300])
})

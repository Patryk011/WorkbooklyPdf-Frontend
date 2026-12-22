import { expect, test } from 'vitest'

import { toBoxStyle } from '@/utils/toBoxStyle/toBoxStyle'

test('toBoxStyle turns fractions of the page into percent', () => {
  expect(toBoxStyle({ h: 0.25, w: 0.5, x: 0, y: 1 })).toEqual({ height: '25%', left: '0%', top: '100%', width: '50%' })
})

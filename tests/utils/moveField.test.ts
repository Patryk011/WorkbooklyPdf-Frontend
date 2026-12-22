import { expect, test } from 'vitest'

import { moveField } from '@/utils/moveField/moveField'

import type { ConfigField } from '@/api/generated/types.gen'

const box = { h: 0.1, w: 0.2, x: 0.1, y: 0.2 }
const field: ConfigField = {
  box,
  id: 'q1',
  options: [{ box: { h: 0.1, w: 0.1, x: 0.2, y: 0.2 }, value: 'b' }, { value: 'c' }],
  type: 'choice',
}

test('moveField moves and scales the option boxes with the field', () => {
  const moved = moveField(field, { h: 0.1, w: 0.4, x: 0.5, y: 0.6 })

  expect(moved.options?.[0]?.box?.x).toBeCloseTo(0.7)
  expect(moved.options?.[0]?.box?.w).toBeCloseTo(0.2)
  expect(moved.options?.[0]?.box?.y).toBeCloseTo(0.6)
  expect(moved.options?.[1]).toEqual({ value: 'c' })
})

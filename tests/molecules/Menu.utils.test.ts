import { expect, test } from 'vitest'

import { nextMenuIndex } from '@/molecules/Menu/Menu.utils'

test('arrow keys wrap around the menu', () => {
  expect(nextMenuIndex('ArrowDown', 2, 3)).toBe(0)
  expect(nextMenuIndex('ArrowUp', 0, 3)).toBe(2)
})

test('Home and End jump to the edges, other keys do nothing', () => {
  expect(nextMenuIndex('Home', 1, 3)).toBe(0)
  expect(nextMenuIndex('End', 1, 3)).toBe(2)
  expect(nextMenuIndex('a', 1, 3)).toBeNull()
})

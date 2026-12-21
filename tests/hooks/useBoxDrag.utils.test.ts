import { expect, test } from 'vitest'

import { minBoxSize } from '@/hooks/useBoxDrag/useBoxDrag.consts'
import { dragBox, toBoxBetween } from '@/hooks/useBoxDrag/useBoxDrag.utils'

const box = { h: 0.25, w: 0.25, x: 0.5, y: 0.5 }

test('dragBox keeps a moved box on the page', () => {
  expect(dragBox(box, 'move', { x: -0.25, y: 0.125 })).toEqual({ ...box, x: 0.25, y: 0.625 })
  expect(dragBox(box, 'move', { x: 1, y: -1 })).toEqual({ ...box, x: 0.75, y: 0 })
})

test('dragBox resizes from a corner and keeps the opposite one', () => {
  expect(dragBox(box, 'topLeft', { x: -0.25, y: 0.125 })).toEqual({ h: 0.125, w: 0.5, x: 0.25, y: 0.625 })
  expect(dragBox(box, 'bottomRight', { x: 0.125, y: 0.125 })).toEqual({ h: 0.375, w: 0.375, x: 0.5, y: 0.5 })
})

test('dragBox never makes a box too small to grab', () => {
  expect(dragBox(box, 'bottomRight', { x: -0.25, y: -0.25 })).toMatchObject({ h: minBoxSize, w: minBoxSize })
})

test('toBoxBetween works in every direction and stays on the page', () => {
  expect(toBoxBetween({ x: 0.5, y: 0.5 }, { x: 0.25, y: -1 })).toEqual({ h: 0.5, w: 0.25, x: 0.25, y: 0 })
})

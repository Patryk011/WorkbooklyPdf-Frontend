import { expect, test } from 'vitest'

import { findNeighbours } from '@/utils/findNeighbours/findNeighbours'

import type { ConfigUnit } from '@/api/generated/types.gen'

const unit = (number: number, pageFrom: number, pageTo: number): ConfigUnit => ({
  exercises: [],
  file: `unit-${number}.pdf`,
  number,
  pageFrom,
  pageTo,
  title: `Unit ${number}`,
})
const units = [unit(1, 4, 5), unit(2, 8, 8)]

test('findNeighbours moves between units and skips pages outside them', () => {
  expect(findNeighbours(units, 1, 5)).toEqual({
    next: { page: 8, unitNumber: 2 },
    previous: { page: 4, unitNumber: 1 },
  })
  expect(findNeighbours(units, 1, 4).previous).toBeUndefined()
  expect(findNeighbours(units, 2, 8).next).toBeUndefined()
})

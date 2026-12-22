import { expect, test } from 'vitest'

import type { ConfigUnit } from '@/api/generated/types.gen'

import { toOptionBox } from '@/molecules/ChoiceField/ChoiceField.utils'

import { findNeighbours } from '@/organisms/UnitHeader/UnitHeader.utils'
import { toPercent } from '@/organisms/UnitSidebar/UnitSidebar.utils'

import { toPageInUnit } from '@/pages/UnitPage/UnitPage.utils'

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

test('toPageInUnit falls back to the first page for a page outside the unit', () => {
  expect([undefined, 3, 4, 5, 6].map((page) => toPageInUnit(unit(1, 4, 5), page))).toEqual([1, 1, 1, 2, 1])
})

test('toPercent handles units without fields', () => {
  expect(toPercent({ answered: 8, total: 18 })).toBe('44%')
  expect(toPercent({ answered: 0, total: 0 })).toBe('0%')
})

test('toOptionBox splits the field box when options have no box', () => {
  const box = { h: 0.1, w: 0.4, x: 0.2, y: 0.5 }
  const ownBox = { h: 0.1, w: 0.1, x: 0, y: 0 }

  expect(toOptionBox(box, [{ value: 'a' }, { value: 'b' }], 1)).toEqual({ ...box, w: 0.2, x: 0.4 })
  expect(toOptionBox(box, [{ box: ownBox, value: 'a' }], 0)).toEqual(ownBox)
})

import { expect, test } from 'vitest'

import { toPageInUnit } from '@/utils/toPageInUnit/toPageInUnit'

import type { ConfigUnit } from '@/api/generated/types.gen'

const unit: ConfigUnit = { exercises: [], file: 'unit-1.pdf', number: 1, pageFrom: 4, pageTo: 5, title: 'Unit 1' }

test('toPageInUnit falls back to the first page for a page outside the unit', () => {
  expect([undefined, 3, 4, 5, 6].map((page) => toPageInUnit(unit, page))).toEqual([1, 1, 1, 2, 1])
})

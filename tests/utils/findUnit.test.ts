import { expect, test } from 'vitest'

import { findUnit } from '@/utils/findUnit/findUnit'

import type { BookConfig } from '@/api/generated/types.gen'

const config: BookConfig = {
  book: { title: 'Book' },
  media: [],
  schemaVersion: 1,
  units: [{ exercises: [], file: 'unit-1.pdf', number: 1, pageFrom: 4, pageTo: 5, title: 'Unit 1' }],
}

test('findUnit joins the unit with its file and rejects an unknown one', () => {
  expect(findUnit(config, [{ number: 1, unitId: 'file-1' }], 1)).toEqual({ unit: config.units[0], unitId: 'file-1' })
  expect(() => findUnit(config, [], 1)).toThrow()
  expect(() => findUnit(config, [{ number: 2, unitId: 'file-2' }], 2)).toThrow()
})

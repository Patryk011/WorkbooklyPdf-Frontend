import { expect, test } from 'vitest'

import { pluralize } from '@/utils/pluralize/pluralize'

const forms = { few: 'pola', many: 'pól', one: 'pole' }

test('pluralize follows Polish plural rules', () => {
  expect([1, 2, 5, 12, 22, 0].map((count) => pluralize(count, forms))).toEqual([
    '1 pole',
    '2 pola',
    '5 pól',
    '12 pól',
    '22 pola',
    '0 pól',
  ])
})

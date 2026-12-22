import { expect, test } from 'vitest'

import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

test('toDataAttributes leaves out what is off', () => {
  expect(toDataAttributes({ active: true, open: false, side: undefined, tone: 'dark' })).toEqual({
    'data-active': '',
    'data-tone': 'dark',
  })
})

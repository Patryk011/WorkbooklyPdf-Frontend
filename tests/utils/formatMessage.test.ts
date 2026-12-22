import { expect, test } from 'vitest'

import { formatMessage } from '@/utils/formatMessage/formatMessage'

test('formatMessage fills in values and keeps unknown placeholders', () => {
  expect(formatMessage('{count} z {total}', { count: 0 })).toBe('0 z {total}')
})

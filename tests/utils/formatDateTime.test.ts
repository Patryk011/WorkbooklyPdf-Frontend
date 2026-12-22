import { expect, test } from 'vitest'

import { formatDateTime } from '@/utils/formatDateTime/formatDateTime'

test('formatDateTime joins the day with the time', () => {
  const now = new Date(2026, 11, 21, 15, 0)

  expect(formatDateTime(new Date(2026, 11, 21, 14, 20).toISOString(), now)).toBe('dziś, 14:20')
})

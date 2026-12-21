import { expect, test } from 'vitest'

import { formatDateTime, formatDay } from '@/utils/formatDate/formatDate'

const now = new Date(2026, 11, 21, 15, 0)

test('formatDay names today and leaves out the current year', () => {
  expect(formatDateTime(new Date(2026, 11, 21, 14, 20).toISOString(), now)).toBe('dziś, 14:20')
  expect(formatDay(new Date(2026, 11, 18).toISOString(), now)).toBe('18 grudnia')
  expect(formatDay(new Date(2025, 11, 18).toISOString(), now)).toBe('18 grudnia 2025')
})
